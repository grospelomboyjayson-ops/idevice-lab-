use std::{fs, path::PathBuf};

fn decode_base64(input: &str) -> Vec<u8> {
    const TABLE: &[u8] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    let mut output = Vec::new();
    let mut buffer: u32 = 0;
    let mut bits = 0u32;

    for byte in input.bytes() {
        if byte == b'=' || byte.is_ascii_whitespace() {
            continue;
        }
        let value = TABLE.iter().position(|candidate| *candidate == byte)
            .expect("invalid character in embedded icon base64") as u32;
        buffer = (buffer << 6) | value;
        bits += 6;
        if bits >= 8 {
            bits -= 8;
            output.push(((buffer >> bits) & 0xff) as u8);
            buffer &= (1 << bits) - 1;
        }
    }
    output
}

fn main() {
    let manifest_dir = PathBuf::from(std::env::var("CARGO_MANIFEST_DIR")
        .expect("CARGO_MANIFEST_DIR is not set"));
    let icon_dir = manifest_dir.join("icons");
    fs::create_dir_all(&icon_dir).expect("failed to create Tauri icons directory");

    println!("cargo:rerun-if-changed=icons/icon.png.base64");
    println!("cargo:rerun-if-changed=icons/icon.ico.base64");

    // Decode committed, validated image sources instead of constructing a fragile PNG by hand.
    let png = decode_base64(include_str!("icons/icon.png.base64"));
    let ico = decode_base64(include_str!("icons/icon.ico.base64"));

    assert!(png.starts_with(b"\x89PNG\r\n\x1a\n"), "embedded PNG icon is invalid");
    assert!(ico.starts_with(&[0, 0, 1, 0]), "embedded Windows ICO icon is invalid");

    fs::write(icon_dir.join("icon.png"), &png).expect("failed to write PNG icon");
    fs::write(icon_dir.join("icon.ico"), &ico).expect("failed to write Windows ICO icon");

    // ICNS container with a 256x256 PNG (ic08) image chunk for macOS.
    let chunk_size = (png.len() as u32) + 8;
    let total_size = chunk_size + 8;
    let mut icns = Vec::with_capacity(total_size as usize);
    icns.extend_from_slice(b"icns");
    icns.extend_from_slice(&total_size.to_be_bytes());
    icns.extend_from_slice(b"ic08");
    icns.extend_from_slice(&chunk_size.to_be_bytes());
    icns.extend_from_slice(&png);
    fs::write(icon_dir.join("icon.icns"), icns).expect("failed to write macOS ICNS icon");

    tauri_build::build()
}
