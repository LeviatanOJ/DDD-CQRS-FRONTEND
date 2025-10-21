// app/_layout.tsx
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import ListScreen from "./users/ListScreen";
import DetailScreen from "./users/DetailScreen";
import FormScreen from "./users/FormScreen";

const Stack = createNativeStackNavigator();

export default function Layout() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerTitleAlign: "center",
          headerShadowVisible: false,
          headerStyle: { backgroundColor: "#F8FAFC" },
        }}>
        <Stack.Screen
          name="List"
          component={ListScreen}
          options={{ title: "Usuarios" }}
        />
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{ title: "Detalle" }}
        />
        <Stack.Screen
          name="Form"
          component={FormScreen}
          options={{ title: "Formulario" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
