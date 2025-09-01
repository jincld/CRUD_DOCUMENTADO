import { useState, useEffect } from "react";

export default function useAlbums() {
    const [albums, setAlbums] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Cambia esto por tu URL de MockAPI
    const API_URL = "https://68b103393b8db1ae9c05630b.mockapi.io/albums";

    // 🔹 Cargar todos los álbumes
    const fetchAlbums = async () => {
        setLoading(true);
        try {
            const res = await fetch(API_URL);
            const data = await res.json();
            setAlbums(data);
            setError(null);
        } catch (err) {
            setError(err);
            console.error("Error fetching albums:", err);
        } finally {
            setLoading(false);
        }
    };

    // 🔹 Agregar un álbum
    const addAlbum = async (album) => {
        try {
            const res = await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(album),
            });
            const newAlbum = await res.json();
            setAlbums((prev) => [...prev, newAlbum]);
            return newAlbum;
        } catch (err) {
            setError(err);
            console.error("Error adding album:", err);
        }
    };

    // 🔹 Editar un álbum
    const updateAlbum = async (id, updatedAlbum) => {
        try {
            const res = await fetch(`${API_URL}/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updatedAlbum),
            });
            const updated = await res.json();
            setAlbums((prev) => prev.map((a) => (a.id === id ? updated : a)));
        } catch (err) {
            setError(err);
            console.error("Error updating album:", err);
        }
    };

    // 🔹 Eliminar un álbum
    const deleteAlbum = async (id) => {
        try {
            await fetch(`${API_URL}/${id}`, { method: "DELETE" });
            setAlbums((prev) => prev.filter((a) => a.id !== id));
        } catch (err) {
            setError(err);
            console.error("Error deleting album:", err);
        }
    };

    useEffect(() => {
        fetchAlbums();
    }, []);

    return {
        albums,
        loading,
        error,
        fetchAlbums,
        addAlbum,
        updateAlbum,
        deleteAlbum,
    };
}
