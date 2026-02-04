import { Asset } from "expo-asset";
import { File, Directory, Paths } from "expo-file-system";
import { Platform } from "react-native";

import payslipPDFMock from "../../assets/payslips/payslip.pdf";
import payslipJPGMock from "../../assets/payslips/sample.jpg";

const ANDROID_DOWNLOAD_FOLDER = "Download";

const decodeBase64ToBytes = (input: string): Uint8Array => {
    const normalized = input.replace(/\s/g, "");

    const bufferCtor = (
        globalThis as typeof globalThis & {
            Buffer?: { from(data: string, encoding: string): Uint8Array };
        }
    ).Buffer;

    if (bufferCtor) {
        return bufferCtor.from(normalized, "base64");
    }

    return Uint8Array.from(atob(normalized), (c) => c.charCodeAt(0));
};

const writeBase64ToFile = (file: File, base64: string): string => {
    file.create({ overwrite: true });
    file.write(decodeBase64ToBytes(base64));
    return file.uri;
};

export const getFileExtension = (filename: string): string =>
    filename.split(".").pop()?.toLowerCase() ?? "";

export const getFileTypeLabel = (filename: string): string => {
    const ext = getFileExtension(filename);
    const labels: Record<string, string> = {
        pdf: "PDF",
        png: "PNG",
        jpg: "JPG",
        jpeg: "JPG",
    };
    return labels[ext] ?? (ext ? ext.toUpperCase() : "UNKNOWN");
};

const payslipAssets: Record<string, number> = {
    pdf: payslipPDFMock,
    jpg: payslipJPGMock,
    jpeg: payslipJPGMock,
    png: payslipJPGMock,
};

const loadPayslipAssetUri = async (filename: string): Promise<string> => {
    const ext = getFileExtension(filename);
    const assetModule = payslipAssets[ext];

    if (!assetModule) {
        throw new Error(`Unsupported file type: ${ext}`);
    }

    const asset = Asset.fromModule(assetModule);
    await asset.downloadAsync();
    return asset.localUri || asset.uri;
};

const readPayslipBase64 = async (filename: string): Promise<string> => {
    const assetUri = await loadPayslipAssetUri(filename);
    return new File(assetUri).base64();
};

const saveToDocuments = async (
    filename: string,
    base64: string,
): Promise<string> => {
    const documentDirectory = Paths.document;

    if (!documentDirectory?.uri) {
        throw new Error("Document directory unavailable");
    }

    return writeBase64ToFile(new File(documentDirectory.uri, filename), base64);
};

const saveToDownloadsAndroid = async (
    filename: string,
    base64: string,
): Promise<string> => {
    const downloadsDirectory = await Directory.pickDirectoryAsync(
        `content://com.android.externalstorage.documents/tree/primary:${ANDROID_DOWNLOAD_FOLDER}/document/primary:${ANDROID_DOWNLOAD_FOLDER}`,
    );

    if (!downloadsDirectory.uri.includes(ANDROID_DOWNLOAD_FOLDER)) {
        throw new Error(`Please select the ${ANDROID_DOWNLOAD_FOLDER} folder`);
    }

    return writeBase64ToFile(new File(downloadsDirectory.uri, filename), base64);
};

export const downloadPayslip = async (
    filename: string,
): Promise<{ success: boolean; message: string; uri: string }> => {
    try {
        const base64 = await readPayslipBase64(filename);
        const destUri =
            Platform.OS === "android"
                ? await saveToDownloadsAndroid(filename, base64)
                : await saveToDocuments(filename, base64);

        return { success: true, message: `Saved to ${destUri}`, uri: destUri };
    } catch (error) {
        return {
            success: false,
            message: `Download failed: ${error instanceof Error ? error.message : "Unknown error"}`,
            uri: "",
        };
    }
};
