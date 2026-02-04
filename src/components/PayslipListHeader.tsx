import { TextInput, Text, TouchableOpacity, View } from "react-native";
import {
	buttonStyles,
	inputStyles,
	textStyles,
	viewStyles,
} from "../theme/styles";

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
		<View style={viewStyles.header}>
			<TextInput
				placeholder="Search..."
				onChangeText={onSearchTextChange}
				style={inputStyles.textInput}
			/>
			<TouchableOpacity onPress={onToggleSortBy} style={buttonStyles.primary}>
				<Text style={textStyles.button}>Sort: {sortBy}</Text>
			</TouchableOpacity>
		</View>
	);
}
