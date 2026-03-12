import {useCallback, useMemo, useState} from 'react';
import {ThemeProvider} from '@emotion/react';

import {light, dark} from "./colorScheme";
import {ThemeContext} from "./context.ts";

import type {FC, PropsWithChildren} from "react";
import type {ThemeType} from "./types.ts";
import {useDevice} from "./useDevice.ts";

const getTheme = () => {
    const isDarkTheme = window.matchMedia("(prefers-color-scheme: dark)").matches;

    return (isDarkTheme ? dark : light) as ThemeType
};

const ThemeProviderComponent: FC<PropsWithChildren> = ({children}) => {
    const device = useDevice();

    const [theme, setTheme] = useState<ThemeType>(getTheme());

    const toggleTheme = useCallback(() => {
        setTheme(previousTheme => (previousTheme?.colorScheme === 'dark' ? light : dark) as ThemeType);
    }, []);

    const themeWithDevice = useMemo(() => ({...theme, device}), [theme, device]);

    const value = useMemo(() => ({
        theme: themeWithDevice,
        toggleTheme
    }), [themeWithDevice, toggleTheme]);

    return (
        <ThemeContext.Provider value={value}>
            {/* @ts-ignore */}
            <ThemeProvider theme={themeWithDevice}>
                {children}
            </ThemeProvider>
        </ThemeContext.Provider>
    )
}

export default ThemeProviderComponent;