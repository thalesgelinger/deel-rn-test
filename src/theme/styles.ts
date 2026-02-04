import type { TextStyle, ViewStyle } from "react-native";

export const colors = {
	primary: "#007AFF",
	white: "#FFFFFF",
	border: "#CCCCCC",
	text: "#000000",
} as const;

export const spacing = {
	xs: 4,
	sm: 8,
	md: 12,
	lg: 16,
	xl: 20,
	xxl: 24,
} as const;

export const borderRadius = {
	sm: 4,
	md: 8,
	lg: 12,
	xl: 16,
} as const;

export const typography = {
	fontSize: {
		sm: 14,
		md: 16,
		lg: 18,
		xl: 24,
	},
	fontWeight: {
		normal: "400" as const,
		medium: "500" as const,
		semibold: "600" as const,
		bold: "700" as const,
	},
} as const;


export const textStyles: Record<string, TextStyle> = {
	body: {
		fontSize: typography.fontSize.md,
		color: colors.text,
	},
	button: {
		color: colors.white,
		fontWeight: typography.fontWeight.bold,
		fontSize: typography.fontSize.md,
	},
};

export const viewStyles: Record<string, ViewStyle> = {
	container: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		gap: spacing.sm,
		padding: spacing.lg,
	},
	header: {
		padding: spacing.lg,
		gap: spacing.sm,
	},
	centered: {
		justifyContent: "center",
		alignItems: "center",
	},
};

export const inputStyles = {
	textInput: {
		borderWidth: 1,
		borderColor: colors.border,
		borderRadius: borderRadius.md,
		padding: spacing.md,
		fontSize: typography.fontSize.md,
	},
};

export const buttonStyles = {
	primary: {
		backgroundColor: colors.primary,
		padding: spacing.md,
		borderRadius: borderRadius.md,
		alignItems: "center",
	} as ViewStyle,
};

export const listItemStyles = {
	container: {
		padding: spacing.lg,
	} as ViewStyle,
};
