import { Link } from "expo-router";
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
                    <Link href={`/details/${payslip.id}`}>
                        <View>
                            <Text>
                                {fromDate}-{toDate}
                            </Text>
                        </View>
                    </Link>
                );
            }}
            keyExtractor={({ id }) => id}
        />
    );
}
