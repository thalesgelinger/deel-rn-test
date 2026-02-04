import { useLocalSearchParams } from "expo-router";
import { Alert, Button, Text, View } from "react-native";
import { usePayslipById } from "@/src/hooks/usePayslipById";
import { downloadPayslip, getFileTypeLabel } from "@/src/utils/assets";
import { formatDateToLocalFormat } from "@/src/utils/date";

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
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                gap: 8,
            }}
        >
            <Text>PayslipId: {payslip.id}</Text>
            <Text>From: {formatDateToLocalFormat(payslip.fromDate)}</Text>
            <Text>To: {formatDateToLocalFormat(payslip.toDate)}</Text>
            <Text>File type: {getFileTypeLabel(payslip.file)}</Text>
            <Button title="Download Payslip" onPress={handleDownload} />
        </View>
    );
}
