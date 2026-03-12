import type {FC} from "react";
import i18n from "i18next";
import {useTranslation} from "react-i18next";
import ReactIcon from "assets/svg/react.svg";
import {LANGUAGES} from "localization/i18n.config.ts";

import {HomePageStyled} from "./styles.ts";
import type {HomePropsType} from "./types.ts";

const HomePage: FC<HomePropsType> = ({className}) => {
    const {t} = useTranslation();

    const handleChangeLanguage = async () => {
        const index = LANGUAGES.findIndex(lang => i18n.language.includes(lang));
        const nextIndex = (index + 1) % LANGUAGES.length;

        i18n.changeLanguage(LANGUAGES[nextIndex])
    }

    return (
        <HomePageStyled className={className} onClick={handleChangeLanguage}>
            <h1>{t`page.home.title`} <ReactIcon /></h1>
        </HomePageStyled>
    );
}

export default HomePage;