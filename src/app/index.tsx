import { Link } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Index() {
    return (
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <Text>Edit app/index.tsx to edit this screen.</Text>
            <Link href="/details/10" asChild>
                <Button title="Go to details" />
            </Link>
        </View>
    );
}
