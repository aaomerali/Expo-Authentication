import { StatusBar } from 'expo-status-bar';
import { Text, View, TouchableOpacity } from 'react-native';
import { useAuth } from '../../context/ctx';
import { router } from 'expo-router';

export default function App() {

  const { logOut, user } = useAuth();


  const handleLogOut = () => {
    logOut();
    router.replace('/sign-in');
  };

  return (
    <View className="flex-1 items-center justify-center bg-white py-20 px-4">
      <Text className="text-2xl font-bold text-blue-500">
        Welcome {user.name}...
      </Text>

      <TouchableOpacity
        className="bg-red-500 px-6 py-3 rounded-xl mt-4"
        onPress={handleLogOut}
      >
        <Text className="text-white font-bold text-lg">Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}
