import { Redirect, Slot } from "expo-router";

import { useAuth } from "../../context/ctx";

export default function ProtectedLayout() {
    const { user } = useAuth();

    if (!user) {
        return <Redirect href="/sign-in" />
    }

    return <Slot />
}
