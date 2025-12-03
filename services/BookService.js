import api from "./api";

export async function getAllBooks() {
    const res = await api.get("/books");
    return res.data;
}

export async function createBook(data) {
    const res = await api.post("/books", data);
    return res.data;
}

export async function deleteBook(id) {
    const res = await api.delete(`/books/${id}`);
    return res.data;
}
