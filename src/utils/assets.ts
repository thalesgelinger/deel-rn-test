import { Asset } from "expo-asset";
import { File, Paths } from "expo-file-system";

import payslipPDFMock from "../../assets/payslips/payslip.pdf";
import payslipJPGMock from "../../assets/payslips/sample.jpg";

const getFileExtension = (filename: string): string =>
	filename.split(".").pop()?.toLowerCase() ?? "";

export const getPayslipAsset = (filename: string): number => {
	const ext = getFileExtension(filename);

	if (ext === "pdf") {
		return payslipPDFMock;
	}

	const imageTypes = ["jpg", "jpeg", "png"];

	if (imageTypes.includes(ext)) {
		return payslipJPGMock;
	}

	throw new Error(`Unsupported file type: ${ext}`);
};

export const downloadPayslip = async (
	filename: string,
): Promise<{ success: boolean; message: string; uri: string }> => {
	try {
		const assetModule = getPayslipAsset(filename);
		const asset = Asset.fromModule(assetModule);
		await asset.downloadAsync();

		const uri = asset.localUri || asset.uri;
		const destFile = new File(Paths.cache, filename);

		const arrayBuffer = await new File(uri).arrayBuffer();
		destFile.write(new Uint8Array(arrayBuffer));

		return {
			success: true,
			message: `Saved to ${destFile.uri}`,
			uri: destFile.uri,
		};
	} catch (error) {
		return {
			success: false,
			message: `Download failed: ${error instanceof Error ? error.message : "Unknown error"}`,
			uri: "",
		};
	}
};
