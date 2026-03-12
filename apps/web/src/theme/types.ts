import {useDevice} from "./useDevice.ts";
import dark from "./colorScheme/dark.json";

export type DeviceType = ReturnType<typeof useDevice>;

export type ColorSchemeType = "light" | "dark" | null | undefined;

type DarkThemeType = typeof dark;

export type ThemeType = DarkThemeType & {
    colorScheme: ColorSchemeType;
    device?: DeviceType;
}
