import { useState } from "react";
import { deleteBook as deleteBookService } from "../services/BookService";

export default function useDeleteBook() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const deleteBook = async (bookId) => {
        setLoading(true);
        setError(null);

        try {
            const response = await deleteBookService(bookId);
            return response;
        } catch (err) {
            setError(err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { deleteBook, loading, error };
}
