import React, { createContext, useContext, useState, useEffect } from "react";

const API_URL = "https://68b103393b8db1ae9c05630b.mockapi.io/albums";

const AlbumsContext = createContext();

export const AlbumsProvider = ({ children }) => {
    const [albums, setAlbums] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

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

    return (
        <AlbumsContext.Provider
            value={{ albums, loading, error, fetchAlbums, addAlbum, updateAlbum, deleteAlbum }}
        >
            {children}
        </AlbumsContext.Provider>
    );
};

export const useAlbumsContext = () => useContext(AlbumsContext);
