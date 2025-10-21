// App.tsx
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native";
import Layout from "./app/_layout";

import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./shared/state/query";

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaView style={{ flex: 1 }}>
        <Layout />
        <StatusBar style="auto" />
      </SafeAreaView>
    </QueryClientProvider>
  );
}
