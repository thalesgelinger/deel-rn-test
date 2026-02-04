import { Link } from "expo-router";
import { useReducer, useState } from "react";
import {
    FlatList,
    Pressable,
    Text,
    TextInput,
    View,
    TouchableOpacity,
} from "react-native";
import { usePayslips } from "../hooks/usePayslips";
import type { Payslip } from "../types/payslip";
import { formatDateToLocalFormat } from "../utils/date";

type SortTypes = "newest" | "oldest";

const sortFunctions: Record<SortTypes, (a: Payslip, b: Payslip) => number> = {
    newest: (a, b) => (a.toDate < b.toDate ? 1 : -1),
    oldest: (a, b) => (a.toDate > b.toDate ? 1 : -1),
};

export default function Index() {
    const allPayslips = usePayslips();
    const [searchText, setSearchText] = useState("");
    const [sortBy, toggleSortBy] = useReducer(
        (s: SortTypes) => (s === "newest" ? "oldest" : "newest"),
        "newest",
    );

    const normalizedSearch = searchText.trim().toLowerCase();

    const dateMatchesSearch = (date: Date) => {
        const day = String(date.getDate());
        const month = String(date.getMonth() + 1);
        const year = String(date.getFullYear());
        const dayPadded = day.padStart(2, "0");
        const monthPadded = month.padStart(2, "0");

        return [day, month, year, dayPadded, monthPadded].some((part) =>
            part.includes(normalizedSearch),
        );
    };

    const filteredPayslips = allPayslips.filter((payslip) => {
        if (!normalizedSearch) {
            return true;
        }

        return (
            payslip.file.toLowerCase().includes(normalizedSearch) ||
            payslip.id.toLowerCase().includes(normalizedSearch) ||
            dateMatchesSearch(payslip.fromDate) ||
            dateMatchesSearch(payslip.toDate)
        );
    });

    const sortedPayslips = [...filteredPayslips].sort(sortFunctions[sortBy]);

    return (
        <FlatList
            data={sortedPayslips}
            ListHeaderComponent={
                <PayslipListHeader
                    sortBy={sortBy}
                    onToggleSortBy={toggleSortBy}
                    onSearchTextChange={setSearchText}
                />
            }
            renderItem={({ item: payslip }) => {
                const fromDate = formatDateToLocalFormat(payslip.fromDate);
                const toDate = formatDateToLocalFormat(payslip.toDate);

                return (
                    <Link href={`/details/${payslip.id}`} asChild>
                        <Pressable
                            accessibilityRole="button"
                            accessibilityLabel={`Payslip ${fromDate} to ${toDate}`}
                            style={{ padding: 16 }}
                        >
                            <Text>
                                {fromDate}-{toDate}
                            </Text>
                        </Pressable>
                    </Link>
                );
            }}
            ListEmptyComponent={<Text>No payslips found</Text>}
            keyExtractor={({ id }) => id}
        />
    );
}

function PayslipListHeader({
    sortBy,
    onToggleSortBy,
    onSearchTextChange,
}: {
    sortBy: SortTypes;
    onToggleSortBy: () => void;
    onSearchTextChange: (text: string) => void;
}) {
    return (
        <View style={{ padding: 16, gap: 8 }}>
            <TextInput
                placeholder="Search..."
                onChangeText={onSearchTextChange}
                style={{
                    borderWidth: 1,
                    borderColor: "#ccc",
                    borderRadius: 8,
                    padding: 12,
                    fontSize: 16,
                }}
            />
            <TouchableOpacity
                onPress={onToggleSortBy}
                style={{
                    backgroundColor: "#007AFF",
                    padding: 12,
                    borderRadius: 8,
                    alignItems: "center",
                }}
            >
                <Text style={{ color: "white", fontWeight: "bold" }}>
                    Sort: {sortBy}
                </Text>
            </TouchableOpacity>
        </View>
    );
}
