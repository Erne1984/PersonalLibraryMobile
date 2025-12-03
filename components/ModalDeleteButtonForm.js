import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import useDeleteBook from "../hooks/useDeleteBook";

export default function ModalDeleteButtonForm({ modalShow, onCloseModal, onDeleted }) {
    const { deleteBook, loading, error } = useDeleteBook();
    const [bookId, setBookId] = useState("");

    const handleDelete = async () => {
        if (!bookId) return;
        await deleteBook(Number(bookId));
        setBookId("");
        onDeleted();
        onCloseModal();
    };

    return (
        <Modal visible={modalShow} transparent animationType="fade">
            <View style={styles.overlay}>
                <View style={styles.modalBox}>
                    <Text style={styles.title}>Excluir Livro</Text>

                    <TextInput
                        style={styles.input}
                        placeholder="ID do livro"
                        keyboardType="numeric"
                        value={bookId}
                        onChangeText={setBookId}
                    />

                    <View style={styles.actions}>
                        <TouchableOpacity style={styles.btnDanger} onPress={handleDelete}>
                            <Text style={{ color: "white" }}>
                                {loading ? "Excluindo..." : "Excluir"}
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.btn} onPress={onCloseModal}>
                            <Text>Cancelar</Text>
                        </TouchableOpacity>
                    </View>

                    {error && <Text style={{ color: "red" }}>{error.message}</Text>}
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.6)",
    },
    modalBox: {
        width: "80%",
        backgroundColor: "white",
        padding: 24,
        borderRadius: 8,
        alignItems: "center",
    },
    title: { fontSize: 20, marginBottom: 12 },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 6,
        width: "100%",
        padding: 8,
        marginVertical: 12,
    },
    actions: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
    },
    btnDanger: {
        backgroundColor: "#d9534f",
        padding: 10,
        borderRadius: 6,
    },
    btn: {
        backgroundColor: "#6c757d",
        padding: 10,
        borderRadius: 6,
    },
});
