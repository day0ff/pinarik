import "@emotion/react";
import { ThemeType, DeviceType } from "./context/Theme/types.ts";

declare module "@emotion/react" {
    // Наследуемся напрямую от структуры вашего JSON-типа
    export interface Theme extends ThemeType {
        device: DeviceType;
    }
}