import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AlbumListScreen from "./src/screens/AlbumListScreen";
import AddAlbumScreen from "./src/screens/AddAlbumScreen";
import EditAlbumScreen from "./src/screens/EditAlbumScreen";
import { AlbumsProvider } from "./src/hooks/AlbumsContext";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <AlbumsProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Albums">
          <Stack.Screen name="Albums" component={AlbumListScreen} options={{ title: "Mis Álbumes" }} />
          <Stack.Screen name="AddAlbum" component={AddAlbumScreen} options={{ title: "Agregar Álbum" }} />
          <Stack.Screen name="EditAlbum" component={EditAlbumScreen} options={{ title: "Editar Álbum" }} />
        </Stack.Navigator>
      </NavigationContainer>
    </AlbumsProvider>
  );
}
