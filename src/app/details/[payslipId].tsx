import { useLocalSearchParams } from "expo-router";
import { Alert, Button, Text, View } from "react-native";
import { usePayslipById } from "@/src/hooks/usePayslipById";
import { downloadPayslip, getFileTypeLabel } from "@/src/utils/assets";
import { formatDateToLocalFormat } from "@/src/utils/date";
import { textStyles, viewStyles } from "@/src/theme/styles";

type PayslipDetailsParams = {
	payslipId: string;
};

export default function Details() {
	const params = useLocalSearchParams<PayslipDetailsParams>();
	const payslip = usePayslipById(params.payslipId);

	const handleDownload = async () => {
		const result = await downloadPayslip(payslip.file);
		if (result.success) {
			Alert.alert("Saved", result.message);
			return;
		}

		Alert.alert("Error", result.message);
	};

	return (
		<View style={viewStyles.container}>
			<Text style={textStyles.body}>PayslipId: {payslip.id}</Text>
			<Text style={textStyles.body}>
				From: {formatDateToLocalFormat(payslip.fromDate)}
			</Text>
			<Text style={textStyles.body}>
				To: {formatDateToLocalFormat(payslip.toDate)}
			</Text>
			<Text style={textStyles.body}>
				File type: {getFileTypeLabel(payslip.file)}
			</Text>
			<Button title="Download Payslip" onPress={handleDownload} />
		</View>
	);
}
