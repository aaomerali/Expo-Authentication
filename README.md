# Expo Authentication Demo

A minimal and educational React Native application demonstrating a custom authentication flow using **Expo Router** and the **React Context API**.

This project was built step-by-step to understand how to manage global user state and protect routes in an Expo application. 

## 🚀 Features

- **Global Authentication State:** Uses React's `Context API` to manage the user's login status across the entire application.
- **Protected Routes:** Uses Expo Router's Group Layouts (`(app)`) to automatically redirect unauthenticated users to a sign-in screen.
- **Mock Authentication Flow:** Includes a functional Sign-In and Log-Out process.
- **Modern Styling:** Styled using TailwindCSS (NativeWind).

## 🛠️ Tech Stack

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [TailwindCSS](https://tailwindcss.com/)

## 📂 Project Structure

```text
├── app/
│   ├── (app)/
│   │   ├── _layout.jsx    # Protected layout (redirects to /sign-in if no user)
│   │   └── index.jsx      # Home screen (only accessible when logged in)
│   ├── _layout.jsx        # Root layout (wraps the app in AuthProvider)
│   └── sign-in.jsx        # Public sign-in screen
├── context/
│   └── ctx.jsx            # Global Authentication Context and Hook (useAuth)
└── global.css             # TailwindCSS configuration
```

## 🏁 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/aaomerali/Expo-Authentication.git
   ```

2. Navigate into the project folder:
   ```bash
   cd Expo-Authentication
   ```

3. Install the dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npx expo start
   ```

5. Open the app using the **Expo Go** app on your phone, or an Android/iOS emulator.

## 🎓 Learning Objectives

This repository serves as a learning resource to master:
1. Creating a Context Provider (`createContext`, `useContext`).
2. Capitalization rules in React (e.g., `<AuthProvider>` vs `<authProvider>`).
3. Using `<Slot />` and `<Redirect />` from Expo Router.
4. Structuring a React Native app effectively for public and private screens.
