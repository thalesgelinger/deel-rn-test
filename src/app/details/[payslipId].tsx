import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

type PayslipDetailsParams = {
    payslipId: string;
};

export default function Details() {
    const params = useLocalSearchParams<PayslipDetailsParams>();
    const payslipId = params.payslipId;

    return (
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <Text>PayslipId: {payslipId}</Text>
        </View>
    );
}
