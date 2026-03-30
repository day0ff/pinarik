import {DeviceInfoType} from "lib/types";

export type WithDeviceInfoType<T> = T & {
    deviceInfo: DeviceInfoType
}

export type AuthTokensType = {
    accessToken: string,
    refreshToken: string
};

export type AuthRefreshTokenRequestContract = WithDeviceInfoType<{
    refreshToken: string
}>;

export type AuthRefreshTokenResponseContract = AuthTokensType;

export type CredentialsType = {
    email: string;
    password: string;
}

export type AuthRegisterRequestContract = WithDeviceInfoType<CredentialsType>;

export type AuthRegisterResponseContract = AuthTokensType;

export type AuthLoginRequestContract = WithDeviceInfoType<CredentialsType>;

export type AuthLoginResponseContract = AuthTokensType;

export type AuthLogoutRequestContract = WithDeviceInfoType<Pick<AuthTokensType, 'refreshToken'>>;

export type AuthLogoutResponseContract = {
    success: true;
};