import { useState, useEffect } from "react";
import { getAllBooks } from "../services/BookService";

export default function useGetAllBooks(refreshKey) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [books, setBooks] = useState([]);

    const fetchAllBooks = async () => {
        setLoading(true);
        setError(null);

        try {
            const data = await getAllBooks();
            setBooks(data);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAllBooks();
    }, [refreshKey]);

    return { fetchAllBooks, loading, error, books };
}
