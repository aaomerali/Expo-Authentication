import { useAuth } from "../context/ctx";
import { Text, View, TouchableOpacity } from "react-native";
import { router } from "expo-router";


export default function SignIn() {
    const { signIn } = useAuth();

    const handleSignIn = () => {
        signIn();
        router.replace('/');
    };

    return (
        <View className="flex-1 items-center justify-center bg-white px-4">
            <Text className="text-2xl font-bold mb-8">
                You must be logged in!
            </Text>

            <TouchableOpacity
                className="bg-blue-500 px-6 py-3 rounded-xl"
                onPress={handleSignIn}
            >
                <Text className="text-white font-bold text-lg">Sign In</Text>
            </TouchableOpacity>
        </View>
    )
}
