import i18n from "localization/i18n.config";
import {BrowserRouter, Routes, Route} from "react-router";
import ThemeProvider from "context/Theme/provider";

import "./reset.css";
import "./normalize.css";
import "./index.css";

import {BASE_URL} from "constants.ts";
import Home from "pages/Home";

import {AppContainerStyled} from "./styles";

i18n.t("");

function Index() {
    return (
        <ThemeProvider>
            <AppContainerStyled>
                <BrowserRouter basename={BASE_URL}>
                    <Routes>
                        <Route index element={<Home/>}/>
                    </Routes>
                </BrowserRouter>
            </AppContainerStyled>
        </ThemeProvider>
    )
}

export default Index
