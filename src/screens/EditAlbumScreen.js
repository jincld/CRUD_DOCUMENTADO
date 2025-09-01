import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert, Image } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useAlbumsContext } from "../hooks/AlbumsContext";

export default function EditAlbumScreen({ route, navigation }) {
    const { album } = route.params;
    const { updateAlbum } = useAlbumsContext();

    const [artist, setArtist] = useState(album.artist);
    const [title, setTitle] = useState(album.title);
    const [year, setYear] = useState(album.year.toString());
    const [cover, setCover] = useState(album.cover);
    const [photoUri, setPhotoUri] = useState(null);
    const [uploading, setUploading] = useState(false);

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 1 });
        if (!result.canceled) setPhotoUri(result.assets[0].uri);
    };

    const uploadImage = async () => {
        if (!photoUri) return cover;
        setUploading(true);
        const formData = new FormData();
        formData.append("file", { uri: photoUri, type: "image/jpeg", name: "album.jpg" });
        formData.append("upload_preset", "album_unsigned");

        try {
            const res = await fetch("https://api.cloudinary.com/v1_1/dqtzgtlhd/image/upload", { method: "POST", body: formData });
            const data = await res.json();
            return data.secure_url;
        } catch (err) {
            console.error("Error uploading image:", err);
            return cover;
        } finally {
            setUploading(false);
        }
    };

    const handleSave = async () => {
        if (!artist || !title || !year) return Alert.alert("Campos requeridos", "Completa todos los campos.");
        const coverUrl = await uploadImage();
        const updatedAlbum = { artist, title, year: Number(year), cover: coverUrl };
        await updateAlbum(album.id, updatedAlbum);
        Alert.alert("Éxito", "Álbum actualizado correctamente");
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
            <Text style={styles.label}>📸 Portada</Text>
            <Button title="Seleccionar Foto" onPress={pickImage} />
            {(photoUri || cover) && <Image source={{ uri: photoUri || cover }} style={styles.preview} />}
            <Button title={uploading ? "Subiendo..." : "Guardar cambios"} onPress={handleSave} disabled={uploading} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: "#fff" },
    label: { fontSize: 16, marginTop: 10 },
    input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginTop: 5, borderRadius: 5 },
    preview: { width: 100, height: 100, marginTop: 10, borderRadius: 5 },
});
