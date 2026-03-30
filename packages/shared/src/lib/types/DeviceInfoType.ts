export type DeviceInfoType = {
    ipAddress: string;
    os: string;
    platform: string;
    browser: string;
}

export type WithDeviceInfoType<T> = T & {
    deviceInfo: DeviceInfoType
}