import React, { createContext, useContext, useState } from 'react';


const AuthContext = createContext();

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    const signIn = () => {
        setUser({ name: "Abdulrahman Omar" });
    }

    const logOut = () => {
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, signIn, logOut }}>
            {children}
        </AuthContext.Provider>
    )
}