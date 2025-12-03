import { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import ModalDeleteCard from "./ModalDeleteCard";
 

export default function BookCard({ id, title, author, publicationDate, status, bookChanged }) {
    const [modalShow, setModalShow] = useState(false);

    const toggleModal = () => {
        setModalShow(!modalShow);
    };

    return (
        <>
            <ModalDeleteCard
                bookId={id}
                bookTitle={title}
                modalShow={modalShow}
                onCloseModal={toggleModal}
                onDeleted={bookChanged}
            />

            <TouchableOpacity style={styles.card} onPress={toggleModal}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.info}>Autor: {author}</Text>
                <Text style={styles.info}>Data de Publicação: {publicationDate}</Text>
                <Text style={styles.info}>BookId: {id}</Text>
                <Text style={styles.info}>
                    Status:
                    <Text style={status ? styles.available : styles.unavailable}>
                        {status ? " Disponível" : " Indisponível"}
                    </Text>
                </Text>
            </TouchableOpacity>
        </>
    );
}

const styles = StyleSheet.create({
    card: {
        width: "100%",
        backgroundColor: "#f9f9f9",
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 12,
        padding: 16,
        marginVertical: 8,
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 8,
        color: "#333",
    },
    info: {
        color: "#555",
        marginVertical: 2,
    },
    available: { color: "green", fontWeight: "bold" },
    unavailable: { color: "red", fontWeight: "bold" },
});
