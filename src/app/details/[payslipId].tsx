import { useLocalSearchParams } from "expo-router";
import { Alert, Button, Linking, Text, View } from "react-native";
import { usePayslipById } from "@/src/hooks/usePayslipById";
import { downloadPayslip } from "@/src/utils/assets";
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
            await Linking.openURL(result.uri);
        } else {
            Alert.alert("Error", result.message);
        }
    };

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
            <Button title="Download" onPress={handleDownload} />
        </View>
    );
}
