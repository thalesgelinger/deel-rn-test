import * as Localization from "expo-localization";

export const formatDateToLocalFormat = (date: Date) => {
    const locale = Localization.getLocales()[0].languageTag;

    return new Intl.DateTimeFormat(locale, {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        timeZone: "UTC",
    }).format(date);
};
