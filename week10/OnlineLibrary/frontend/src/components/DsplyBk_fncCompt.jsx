import { useEffect, useState } from 'react';
import axios from 'axios';
import DisplayData from './DisplayData';

export default function FncDisplayBooks() {
    const [Books, setBooks] = useState([]);
    const [error, setError] = useState('');

    const url = "/api/allbooks/";

    useEffect(() => {
        axios.get(url)
            .then(res => {
                console.log("Books received:", res.data);
                setBooks(res.data);
            })
            .catch(err => {
                console.error("API ERROR:", err);
                setError(err.message);
            });
    }, []);

    return (
        <div>
            {error ? (
                <p>Failed to load books: {error}</p>
            ) : (
                <DisplayData Books={Books} />
            )}
        </div>
    );
}