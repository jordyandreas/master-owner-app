// App.tsx
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import OwnersList from "./src/screens/OwnersList";
import OwnerDetail from "./src/screens/OwnerDetail";
import { FavoritesProvider } from "./src/context/FavoriteContext";
import { MasterProvider } from "./src/context/MasterContext";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <MasterProvider>
      <FavoritesProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="OwnersList">
            <Stack.Screen
              name="OwnersList"
              component={OwnersList}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="OwnerDetail"
              component={OwnerDetail}
              options={{ headerShown: false }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </FavoritesProvider>
    </MasterProvider>
  );
}
