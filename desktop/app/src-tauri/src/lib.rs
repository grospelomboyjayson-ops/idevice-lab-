use serde::Serialize;
use std::process::Command;

#[derive(Serialize)]
struct ConnectedDevice {
    product_type: String,
    product_version: String,
    build_version: String,
}

fn read_idevice_value(udid: &str, key: &str) -> Result<String, String> {
    let output = Command::new("ideviceinfo")
        .args(["-u", udid, "-k", key])
        .output()
        .map_err(|_| "libimobiledevice tools not found. Install ideviceinfo and idevice_id, then restart iDevice Lab.".to_string())?;
    if !output.status.success() {
        return Err("The iPhone did not authorize the information request. Unlock it and approve Trust This Computer.".to_string());
    }
    let value = String::from_utf8_lossy(&output.stdout).trim().to_string();
    if value.is_empty() {
        return Err("The connected device did not return the requested information.".to_string());
    }
    Ok(value)
}

#[tauri::command]
fn detect_usb_devices() -> Result<Vec<ConnectedDevice>, String> {
    let output = Command::new("idevice_id")
        .arg("-l")
        .output()
        .map_err(|_| "libimobiledevice tools not found. Install idevice_id and ideviceinfo, then restart iDevice Lab.".to_string())?;
    if !output.status.success() {
        return Err("Could not query USB devices. Check the Apple device driver/service and USB connection.".to_string());
    }
    let ids = String::from_utf8_lossy(&output.stdout);
    let mut devices = Vec::new();
    for udid in ids.lines().map(str::trim).filter(|id| !id.is_empty()) {
        let product_type = read_idevice_value(udid, "ProductType")?;
        let product_version = read_idevice_value(udid, "ProductVersion")?;
        let build_version = read_idevice_value(udid, "BuildVersion")?;
        devices.push(ConnectedDevice { product_type, product_version, build_version });
    }
    Ok(devices)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![detect_usb_devices])
        .run(tauri::generate_context!())
        .expect("error while running iDevice Lab");
}
