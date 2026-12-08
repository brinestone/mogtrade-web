const DEVICE_ID_KEY = 'mogtrade-device-id';

export function getDeviceId(): string {
  if (typeof window === 'undefined') {
    return crypto.randomUUID();
  }

  let deviceId = localStorage.getItem(DEVICE_ID_KEY);
  if (!deviceId) {
    deviceId = crypto.randomUUID();
    localStorage.setItem(DEVICE_ID_KEY, deviceId);
  }
  return deviceId;
}