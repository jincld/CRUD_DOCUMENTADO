import React from "react";
import { View, Text, FlatList, Button, StyleSheet, Alert, Image, TouchableOpacity } from "react-native";
import { useAlbumsContext } from "../hooks/AlbumsContext";

export default function AlbumListScreen({ navigation }) {
    const { albums, loading, error, deleteAlbum } = useAlbumsContext();

    const handleDelete = (id, title) => {
        Alert.alert(
            "Eliminar Álbum",
            `¿Seguro quieres eliminar "${title}"?`,
            [
                { text: "Cancelar", style: "cancel" },
                { text: "Eliminar", style: "destructive", onPress: () => deleteAlbum(id) },
            ]
        );
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            {item.cover ? (
                <Image source={{ uri: item.cover }} style={styles.cover} />
            ) : (
                <View style={[styles.cover, { backgroundColor: "#ccc", justifyContent: "center", alignItems: "center" }]}>
                    <Text>No Image</Text>
                </View>
            )}
            <View style={styles.info}>
                <Text style={styles.title}>{item.title}</Text>
                <Text>🎤 {item.artist}</Text>
                <Text>📅 {item.year}</Text>
                <View style={styles.buttons}>
                    <Button title="✏️ Editar" onPress={() => navigation.navigate("EditAlbum", { album: item })} />
                    <Button title="🗑️ Eliminar" color="red" onPress={() => handleDelete(item.id, item.title)} />
                </View>
            </View>
        </View>
    );

    if (loading) return <Text style={{ textAlign: "center", marginTop: 20 }}>Cargando álbumes...</Text>;
    if (error) return <Text style={{ textAlign: "center", marginTop: 20 }}>Error al cargar álbumes</Text>;

    return (
        <View style={styles.container}>
            <Button title="➕ Agregar Álbum" onPress={() => navigation.navigate("AddAlbum")} />
            <FlatList
                data={albums}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                contentContainerStyle={{ paddingVertical: 20 }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: "#fff" },
    card: { flexDirection: "row", marginBottom: 15, backgroundColor: "#f2f2f2", borderRadius: 8, overflow: "hidden" },
    cover: { width: 100, height: 100 },
    info: { flex: 1, padding: 10, justifyContent: "space-between" },
    title: { fontWeight: "bold", fontSize: 16 },
    buttons: { flexDirection: "row", justifyContent: "space-between", marginTop: 10 },
});
