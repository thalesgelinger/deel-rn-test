import { Link } from "expo-router";
import { useReducer } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";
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
	const [sortBy, toggleSortBy] = useReducer((s: SortTypes) => {
		return s === "newest" ? "oldest" : "newest";
	}, "newest");

	const payslips = allPayslips.sort(sortFunctions[sortBy]);

	return (
		<FlatList
			data={payslips}
			ListHeaderComponent={
				<PayslipListHeader sortBy={sortBy} onToggleSortBy={toggleSortBy} />
			}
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

function PayslipListHeader({
	sortBy,
	onToggleSortBy,
}: {
	sortBy: SortTypes;
	onToggleSortBy: () => void;
}) {
	return (
		<View style={{ padding: 16, gap: 8 }}>
			<TextInput
				placeholder="Search..."
				style={{
					borderWidth: 1,
					borderColor: "#ccc",
					borderRadius: 8,
					padding: 12,
					fontSize: 16,
				}}
			/>
			<Pressable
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
			</Pressable>
		</View>
	);
}
