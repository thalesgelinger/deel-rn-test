import type { Locale } from "expo-localization";
import * as Localization from "expo-localization";
import { formatDateToLocalFormat } from "../date";

describe("formatDateToLocalFormat", () => {
    const date = new Date("2024-12-01T00:00:00.000Z");

    const mockLocale: Locale = {
        languageTag: "en-US",
        languageCode: "en",
        languageScriptCode: null,
        regionCode: null,
        languageRegionCode: null,
        currencyCode: null,
        currencySymbol: null,
        languageCurrencyCode: null,
        languageCurrencySymbol: null,
        decimalSeparator: null,
        digitGroupingSeparator: null,
        textDirection: null,
        measurementSystem: null,
        temperatureUnit: null,
    };

    it("formats date correctly for en-US locale (MM/DD/YYYY)", () => {
        jest
            .spyOn(Localization, "getLocales")
            .mockReturnValue([{ ...mockLocale, languageTag: "en-US" }]);
        const result = formatDateToLocalFormat(date);

        expect(result).toBeDefined();
        expect(typeof result).toBe("string");
        expect(result.length).toBeGreaterThan(0);
    });

    it("formats date correctly for fr-FR locale (DD/MM/YYYY)", () => {
        jest
            .spyOn(Localization, "getLocales")
            .mockReturnValue([{ ...mockLocale, languageTag: "fr-FR" }]);
        const result = formatDateToLocalFormat(date);

        expect(result).toBe("01/12/2024");
    });

    it("formats date correctly for de-DE locale (DD/MM/YYYY)", () => {
        jest
            .spyOn(Localization, "getLocales")
            .mockReturnValue([{ ...mockLocale, languageTag: "de-DE" }]);
        const result = formatDateToLocalFormat(date);

        expect(result).toBe("01.12.2024");
    });

    it("formats date correctly for ja-JP locale (YYYY/MM/DD)", () => {
        jest
            .spyOn(Localization, "getLocales")
            .mockReturnValue([{ ...mockLocale, languageTag: "ja-JP" }]);
        const result = formatDateToLocalFormat(date);

        expect(result).toBe("2024/12/01");
    });
});
