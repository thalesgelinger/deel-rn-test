import { usePayslipById } from "@/src/hooks/usePayslipById";
import { formatDateToLocalFormat } from "@/src/utils/date";
import { useLocalSearchParams } from "expo-router";
import { Button, Text, View } from "react-native";

type PayslipDetailsParams = {
	payslipId: string;
};

export default function Details() {
	const params = useLocalSearchParams<PayslipDetailsParams>();

	const payslip = usePayslipById(params.payslipId);

	return (
		<View
			style={{
				flex: 1,
				justifyContent: "center",
				alignItems: "center",
			}}
		>
			<Text>PayslipId: {payslip.id}</Text>
			<Text>From: {formatDateToLocalFormat(payslip.fromDate)}</Text>
			<Text>To: {formatDateToLocalFormat(payslip.toDate)}</Text>
			<Button title="Download" />
		</View>
	);
}
