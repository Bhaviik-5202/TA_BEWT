import { useEffect, useMemo, useState } from "react";

const API_URL = "http://localhost:5000/api/books";
const emptyForm = { title: "", author: "", isbn: "", category: "", quantity: 1 };

export default function App() {
    const [books, setBooks] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [search, setSearch] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    async function loadBooks(term = search) {
        setLoading(true);
        setError("");
        try {
            const response = await fetch(`${API_URL}?search=${encodeURIComponent(term)}`);
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || "Unable to load books");
            setBooks(data);
        } catch (err) {
            setError(`${err.message}. Check that the backend and MongoDB are running.`);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => { loadBooks(""); }, []);

    const totalCopies = useMemo(
        () => books.reduce((sum, book) => sum + Number(book.quantity || 0), 0),
        [books]
    );

    function updateField(event) {
        setForm({ ...form, [event.target.name]: event.target.value });
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setMessage("");
        setError("");
        const url = editingId ? `${API_URL}/${editingId}` : API_URL;
        try {
            const response = await fetch(url, {
                method: editingId ? "PUT" : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...form, quantity: Number(form.quantity) })
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || "Unable to save book");
            setMessage(editingId ? "Book updated successfully." : "Book added successfully.");
            setForm(emptyForm);
            setEditingId(null);
            await loadBooks();
        } catch (err) {
            setError(err.message);
        }
    }

    function editBook(book) {
        setForm({
            title: book.title,
            author: book.author,
            isbn: book.isbn,
            category: book.category,
            quantity: book.quantity
        });
        setEditingId(book._id);
        setMessage("");
        setError("");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    async function deleteBook(id) {
        if (!window.confirm("Are you sure you want to delete this book?")) return;
        setMessage("");
        setError("");
        try {
            const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || "Unable to delete book");
            setMessage(data.message);
            await loadBooks();
        } catch (err) {
            setError(err.message);
        }
    }

    function cancelEdit() {
        setEditingId(null);
        setForm(emptyForm);
    }

    async function handleSearch(event) {
        event.preventDefault();
        await loadBooks(search);
    }

    return (
        <div className="page">
            <header className="topbar">
                <div className="brand-mark">📚</div>
                <div>
                    <p className="eyebrow">MERN STACK PROJECT</p>
                    <h1>Library Management</h1>
                </div>
            </header>

            <main>
                <section className="intro">
                    <div>
                        <p className="eyebrow">BOOK COLLECTION</p>
                        <h2>Manage your library</h2>
                        <p className="muted">Add, view, update and remove books from your collection.</p>
                    </div>
                    <div className="stats">
                        <div className="stat"><strong>{books.length}</strong><span>Book titles</span></div>
                        <div className="stat"><strong>{totalCopies}</strong><span>Total copies</span></div>
                    </div>
                </section>

                {(message || error) && (
                    <div className={error ? "alert error" : "alert success"}>{error || message}</div>
                )}

                <section className="panel form-panel">
                    <div className="section-heading">
                        <div>
                            <p className="eyebrow">{editingId ? "UPDATE RECORD" : "NEW RECORD"}</p>
                            <h3>{editingId ? "Edit book details" : "Add a new book"}</h3>
                        </div>
                    </div>
                    <form onSubmit={handleSubmit} className="book-form">
                        <label>Book title<input name="title" value={form.title} onChange={updateField} placeholder="Enter book title" required /></label>
                        <label>Author<input name="author" value={form.author} onChange={updateField} placeholder="Enter author name" required /></label>
                        <label>ISBN<input name="isbn" value={form.isbn} onChange={updateField} placeholder="Enter unique ISBN" required /></label>
                        <label>Category<input name="category" value={form.category} onChange={updateField} placeholder="e.g. Programming" required /></label>
                        <label>Quantity<input name="quantity" type="number" min="0" value={form.quantity} onChange={updateField} required /></label>
                        <div className="form-actions">
                            <button className="primary" type="submit">{editingId ? "Save Changes" : "Add Book"}</button>
                            {editingId && <button className="secondary" type="button" onClick={cancelEdit}>Cancel</button>}
                        </div>
                    </form>
                </section>

                <section className="panel collection-panel">
                    <div className="section-heading collection-heading">
                        <div>
                            <p className="eyebrow">YOUR COLLECTION</p>
                            <h3>Books</h3>
                        </div>
                        <form className="search" onSubmit={handleSearch}>
                            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search title, author, ISBN..." />
                            <button className="secondary" type="submit">Search</button>
                            <button className="text-button" type="button" onClick={() => { setSearch(""); loadBooks(""); }}>Clear</button>
                        </form>
                    </div>

                    {loading ? <p className="empty">Loading books...</p> : books.length === 0 ? (
                        <p className="empty">No books found. Add your first book using the form above.</p>
                    ) : (
                        <div className="table-wrap">
                            <table>
                                <thead><tr><th>Book</th><th>Author</th><th>ISBN</th><th>Category</th><th>Qty.</th><th>Actions</th></tr></thead>
                                <tbody>
                                    {books.map((book) => (
                                        <tr key={book._id}>
                                            <td className="book-title">{book.title}</td>
                                            <td>{book.author}</td>
                                            <td>{book.isbn}</td>
                                            <td><span className="tag">{book.category}</span></td>
                                            <td>{book.quantity}</td>
                                            <td className="actions">
                                                <button className="edit" onClick={() => editBook(book)}>Edit</button>
                                                <button className="delete" onClick={() => deleteBook(book._id)}>Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            </main>
            <footer>Library Management System · Node.js · Express · React · MongoDB</footer>
        </div>
    );
}
