import { Slot } from "expo-router";
import "../global.css";
import { AuthProvider } from "../context/ctx";

export default function RootLayout() {
  return (
    <AuthProvider>
      <Slot />
    </AuthProvider>
  )
}
