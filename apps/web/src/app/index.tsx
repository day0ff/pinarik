import i18n from "localization/i18n.config.ts";
import {BrowserRouter, Routes, Route} from "react-router";
import {ThemeProvider} from "theme";
import "styles";

import {BASE_URL} from "app/constants.ts";

import Home from "pages/Home";

i18n.t("");

function Index() {
    return (
        <ThemeProvider>
            <BrowserRouter basename={BASE_URL}>
                <Routes>
                    <Route index element={<Home/>}/>
                </Routes>
            </BrowserRouter>
        </ThemeProvider>
    )
}

export default Index
