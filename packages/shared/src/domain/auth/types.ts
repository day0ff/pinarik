import {DeviceInfoType} from "lib/types";

export type WithDeviceInfoType<T> = T & {
    deviceInfo: DeviceInfoType
}

export type AuthTokensType = {
    accessToken: string,
    refreshToken: string
};

export type AuthRefreshToken = Pick<AuthTokensType, 'refreshToken'>;

export type AuthRefreshRequestContract = WithDeviceInfoType<AuthRefreshToken>;

export type AuthRefreshResponseContract = AuthTokensType;

export type CredentialsType = {
    email: string;
    password: string;
}

export type AuthRegistrationRequestContract = WithDeviceInfoType<CredentialsType>;

export type AuthRegistrationResponseContract = AuthTokensType;

export type AuthLoginRequestContract = WithDeviceInfoType<CredentialsType>;

export type AuthLoginResponseContract = AuthTokensType;

export type AuthLogoutRequestContract = WithDeviceInfoType<Pick<AuthTokensType, 'refreshToken'>>;

export type AuthLogoutResponseContract = {
    success: true;
};