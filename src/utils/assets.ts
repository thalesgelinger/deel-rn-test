import { Asset } from "expo-asset";
import { Directory, File, Paths } from "expo-file-system";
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

export const getFileExtension = (filename: string): string =>
	filename.split(".").pop()?.toLowerCase() ?? "";

const buildUniqueFilename = (filename: string, attempt: number): string => {
	if (attempt === 0) {
		return filename;
	}

	const ext = getFileExtension(filename);
	const base = ext ? filename.slice(0, -(ext.length + 1)) : filename;
	const suffix = ` (${attempt})`;

	return ext ? `${base}${suffix}.${ext}` : `${base}${suffix}`;
};

const isNameConflict = (error: unknown): boolean => {
	if (!(error instanceof Error)) {
		return false;
	}

	const message = error.message.toLowerCase();
	return (
		message.includes("folder with the same name already exists") ||
		message.includes("already exists")
	);
};

const writeBase64ToFile = (
	directoryUri: string,
	filename: string,
	base64: string,
): string => {
	for (let attempt = 0; attempt < 20; attempt += 1) {
		const candidateName = buildUniqueFilename(filename, attempt);
		const file = new File(directoryUri, candidateName);

		try {
			file.create({ overwrite: true });
			file.write(decodeBase64ToBytes(base64));
			return file.uri;
		} catch (error) {
			if (isNameConflict(error)) {
				continue;
			}

			throw error;
		}
	}

	throw new Error("Unable to pick a non-conflicting filename");
};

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

const getMimeType = (filename: string): string => {
	const ext = getFileExtension(filename);
	const mimeTypes: Record<string, string> = {
		pdf: "application/pdf",
		png: "image/png",
		jpg: "image/jpeg",
		jpeg: "image/jpeg",
	};

	return mimeTypes[ext] ?? "application/octet-stream";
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

	return writeBase64ToFile(documentDirectory.uri, filename, base64);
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

	const mimeType = getMimeType(filename);
	const targetDirectory = new Directory(
		downloadsDirectory.uri,
		"Deel Payslips",
	);
	targetDirectory.create({ intermediates: true, idempotent: true });

	for (let attempt = 0; attempt < 20; attempt += 1) {
		const candidateName = buildUniqueFilename(filename, attempt);

		try {
			const file = targetDirectory.createFile(candidateName, mimeType);
			file.write(decodeBase64ToBytes(base64));
			return file.uri;
		} catch (error) {
			if (isNameConflict(error)) {
				continue;
			}

			throw error;
		}
	}

	throw new Error("Unable to pick a non-conflicting filename");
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
