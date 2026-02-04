import { TextInput, Text, TouchableOpacity, View } from "react-native";

type SortTypes = "newest" | "oldest";

type Props = {
    sortBy: SortTypes;
    onToggleSortBy: () => void;
    onSearchTextChange: (text: string) => void;
};

export function PayslipListHeader({
    sortBy,
    onToggleSortBy,
    onSearchTextChange,
}: Props) {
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
