import React from "react";
import { View, Text, Image, StyleSheet, Button } from "react-native";

export default function AlbumCard({ album, onEdit, onDelete }) {
    return (
        <View style={styles.card}>
            <Image
                source={{ uri: album.cover || "https://picsum.photos/100" }}
                style={styles.image}
                resizeMode="cover"
            />
            <View style={styles.info}>
                <Text style={styles.title}>{album.title}</Text>
                <Text>{album.artist}</Text>
                <Text>Año: {album.year}</Text>
            </View>
            <View style={styles.actions}>
                <Button title="Editar" onPress={onEdit} />
                <Button title="Eliminar" color="red" onPress={onDelete} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        padding: 10,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        backgroundColor: "#fff",
        alignItems: "center",
    },
    image: { width: 80, height: 80, borderRadius: 5 },
    info: { flex: 1, marginLeft: 10 },
    title: { fontWeight: "bold", fontSize: 16 },
    actions: { justifyContent: "space-between", height: 80 },
});
