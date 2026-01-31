import { FlatList, Text, View } from "react-native";
import { usePayslips } from "../hooks/usePayslips";
import { formatDateToLocalFormat } from "../utils/date";

export default function Index() {
    const payslips = usePayslips();

    return (
        <FlatList
            data={payslips}
            renderItem={({ item: payslip }) => {
                const fromDate = formatDateToLocalFormat(payslip.fromDate);
                const toDate = formatDateToLocalFormat(payslip.toDate);

                return (
                    <View>
                        <Text>
                            {fromDate}-{toDate}
                        </Text>
                    </View>
                );
            }}
            keyExtractor={({ id }) => id}
        />
    );
}
