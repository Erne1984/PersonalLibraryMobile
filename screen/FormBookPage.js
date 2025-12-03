import { View, ScrollView, Text, StyleSheet } from "react-native";
import { useState } from "react";
import FormBook from "../components/FormBook";
import useGetAllBooks from "../hooks/useGetAllBooks";
import BookCard from "../components/BookCard";

export default function FormBookPage() {
    const [refreshKey, setRefreshKey] = useState(0);

    const { books } = useGetAllBooks(refreshKey);

    const refresh = () => setRefreshKey((prev) => prev + 1);

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <FormBook onBookCreated={refresh} bookChanged={refresh} />

            <Text style={styles.header}>Lista de Livros</Text>

            {books.map((book) => (
                <BookCard
                    key={book.id}
                    id={book.id}
                    title={book.titulo}
                    author={book.autor}
                    publicationDate={book.dataPublicacao}
                    status={book.disponivel}
                    bookChanged={refresh}
                />
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        alignItems: "center",
    },
    header: { fontSize: 24, marginVertical: 20 },
});
