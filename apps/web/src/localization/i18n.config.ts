import i18n from "i18next";
import {initReactI18next} from "react-i18next";

import {en, ru} from "localization/translations";

const resources = {
    en: {
        translation: en,
    },
    ru: {
        translation: ru,
    },
};

export const LANGUAGES = Object.keys(resources) as Array<keyof typeof resources>;

i18n.use(initReactI18next).init({
    resources,
    lng: navigator.language,
    fallbackLng: 'en',
    interpolation: {
        escapeValue: false,
    },
    compatibilityJSON: 'v4',
});

export default i18n;