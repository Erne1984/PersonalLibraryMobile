import { useState } from "react";
import {
    View,
    Text,
    TextInput,
    Switch,
    TouchableOpacity,
    StyleSheet,
} from "react-native";

import useCreateBook from "../hooks/useCreateBook";
import ModalDeleteButtonForm from "./ModalDeleteButtonForm";

export default function FormBook({ onBookCreated, bookChanged }) {
    const [titulo, setTitulo] = useState("");
    const [autor, setAutor] = useState("");
    const [dataPublicacao, setDataPublicacao] = useState("");
    const [disponivel, setDisponivel] = useState(true);
    const [horaCadastro, setHoraCadastro] = useState(new Date().toISOString());
    const [usuarioId] = useState(1);

    const [modalShow, setModalShow] = useState(false);

    const { handleCreateBook, loading, error, success } = useCreateBook();

    const toggleModal = () => setModalShow(!modalShow);

    const handleSubmit = async () => {
        const bookData = {
            titulo,
            autor,
            dataPublicacao,
            disponivel,
            horaCadastro,
            usuarioId,
        };

        await handleCreateBook(bookData);

        setTitulo("");
        setAutor("");
        setDataPublicacao("");
        setDisponivel(true);
        setHoraCadastro(new Date().toISOString());

        onBookCreated?.();
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Criar Livro</Text>

            <Text>Título:</Text>
            <TextInput
                style={styles.input}
                value={titulo}
                onChangeText={setTitulo}
            />

            <Text>Autor:</Text>
            <TextInput
                style={styles.input}
                value={autor}
                onChangeText={setAutor}
            />

            <Text>Data de Publicação:</Text>
            <TextInput
                style={styles.input}
                placeholder="YYYY-MM-DD"
                value={dataPublicacao}
                onChangeText={setDataPublicacao}
            />

            <View style={styles.checkbox}>
                <Text>Disponível:</Text>
                <Switch value={disponivel} onValueChange={setDisponivel} />
            </View>

            <Text>Hora de Cadastro:</Text>


            <View style={styles.actions}>
                <TouchableOpacity style={styles.btn} onPress={handleSubmit}>
                    <Text style={styles.btnText}>Gravar</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.btnDelete} onPress={toggleModal}>
                    <Text style={styles.btnText}>Apagar</Text>
                </TouchableOpacity>
            </View>

            {loading && <Text>Carregando...</Text>}
            {error && <Text style={{ color: "red" }}>Erro: {error.message}</Text>}
            {success && <Text style={{ color: "green" }}>Livro criado com sucesso!</Text>}

            <ModalDeleteButtonForm
                modalShow={modalShow}
                onCloseModal={toggleModal}
                onDeleted={bookChanged}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: "90%",
        alignSelf: "center",
        marginTop: 20,
        padding: 16,
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 10,
    },
    header: {
        fontSize: 24,
        marginBottom: 10,
        textAlign: "center",
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 8,
        borderRadius: 6,
        marginBottom: 12,
    },
    checkbox: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 10,
    },
    actions: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginTop: 12,
    },
    btn: {
        backgroundColor: "#3b82f6",
        padding: 10,
        borderRadius: 6,
    },
    btnDelete: {
        backgroundColor: "#ef4444",
        padding: 10,
        borderRadius: 6,
    },
    btnText: {
        color: "white",
    },
});
