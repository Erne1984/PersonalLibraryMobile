import { Modal, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import useDeleteBook from "../hooks/useDeleteBook";

export default function ModalDeleteCard({ bookId, bookTitle, modalShow, onCloseModal, onDeleted }) {
    const { deleteBook, loading, error } = useDeleteBook();

    const handleDelete = async () => {
        await deleteBook(bookId);
        onDeleted();
        onCloseModal();
    };

    return (
        <Modal visible={modalShow} transparent animationType="fade">
            <View style={styles.overlay}>
                <View style={styles.modalBox}>
                    <Text style={styles.title}>Excluir Livro</Text>
                    <Text>Deseja excluir {bookTitle}?</Text>

                    <View style={styles.actions}>
                        <TouchableOpacity style={styles.btn} onPress={onCloseModal}>
                            <Text>Cancelar</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.btnDanger} onPress={handleDelete}>
                            <Text style={{ color: "white" }}>
                                {loading ? "Excluindo..." : "Excluir"}
                            </Text>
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
        backgroundColor: "rgba(0,0,0,0.6)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalBox: {
        backgroundColor: "white",
        padding: 20,
        borderRadius: 10,
        width: "80%",
        alignItems: "center",
    },
    title: { fontSize: 20, marginBottom: 10 },
    actions: {
        flexDirection: "row",
        marginTop: 20,
        justifyContent: "space-around",
        width: "100%",
    },
    btn: {
        padding: 10,
        backgroundColor: "#ddd",
        borderRadius: 6,
    },
    btnDanger: {
        padding: 10,
        backgroundColor: "#e53935",
        borderRadius: 6,
    },
});
