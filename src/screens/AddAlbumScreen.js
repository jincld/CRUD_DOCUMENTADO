import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert, Image } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useAlbumsContext } from "../hooks/AlbumsContext";

export default function AddAlbumScreen({ navigation }) {
    const { addAlbum } = useAlbumsContext();
    const [artist, setArtist] = useState("");
    const [title, setTitle] = useState("");
    const [year, setYear] = useState("");
    const [photoUri, setPhotoUri] = useState(null);
    const [uploading, setUploading] = useState(false);

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 1 });
        if (!result.canceled) setPhotoUri(result.assets[0].uri);
    };

    const uploadImage = async () => {
        if (!photoUri) return null;
        setUploading(true);
        const formData = new FormData();
        formData.append("file", { uri: photoUri, type: "image/jpeg", name: "album.jpg" });
        formData.append("upload_preset", "album_unsigned"); // preset unsigned de Cloudinary

        try {
            const res = await fetch("https://api.cloudinary.com/v1_1/dqtzgtlhd/image/upload", { method: "POST", body: formData });
            const data = await res.json();
            return data.secure_url;
        } catch (err) {
            console.error("Error uploading image:", err);
            return null;
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = async () => {
        if (!artist || !title || !year) return Alert.alert("Campos requeridos", "Completa todos los campos.");
        const coverUrl = await uploadImage();
        const newAlbum = { artist, title, year: Number(year), cover: coverUrl || "" };
        await addAlbum(newAlbum);
        Alert.alert("Álbum agregado", `Se creó: ${title}`);
        setArtist(""); setTitle(""); setYear(""); setPhotoUri(null);
        navigation.goBack();
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>🎤 Artista</Text>
            <TextInput style={styles.input} value={artist} onChangeText={setArtist} />
            <Text style={styles.label}>💿 Nombre del álbum</Text>
            <TextInput style={styles.input} value={title} onChangeText={setTitle} />
            <Text style={styles.label}>📅 Año de lanzamiento</Text>
            <TextInput style={styles.input} value={year} onChangeText={setYear} keyboardType="numeric" />
            <Button title="Seleccionar Foto" onPress={pickImage} />
            {photoUri && <Image source={{ uri: photoUri }} style={styles.preview} />}
            <Button title={uploading ? "Subiendo..." : "Guardar Álbum"} onPress={handleSubmit} disabled={uploading} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: "#fff" },
    label: { fontSize: 16, marginTop: 10 },
    input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginTop: 5, borderRadius: 5 },
    preview: { width: 100, height: 100, marginTop: 10, borderRadius: 5 },
});
