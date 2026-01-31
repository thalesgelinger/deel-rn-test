import { usePayslipById } from "@/src/hooks/usePayslipById";
import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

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
        </View>
    );
}
