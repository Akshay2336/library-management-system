import { useEffect, useState } from "react";
import { auth, db } from "./firebase/firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  getDoc,
} from "firebase/firestore";
import { toast } from "react-toastify";

function Book() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [search, setSearch] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    getBooks();
    checkAdmin();
  }, []);

  // Check Admin Role
  const checkAdmin = async () => {
    try {
      const user = auth.currentUser;

      if (!user) return;

      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const userData = docSnap.data();

        if (userData.role === "admin") {
          setIsAdmin(true);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Get Books
  const getBooks = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "books"));

      const booksData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setBooks(booksData);
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Add Book
  const addBook = async (e) => {
    e.preventDefault();

    if (!title || !author || !category || !image) {
      toast.warning("Please fill all fields.");
      return;
    }

    try {
      await addDoc(collection(db, "books"), {
        title,
        author,
        category,
        image,
      });

      toast.success("Book Added Successfully");

      setTitle("");
      setAuthor("");
      setCategory("");
      setImage("");

      await getBooks();
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Delete Book
  const deleteBook = async (id) => {
    try {
      await deleteDoc(doc(db, "books", id));

      toast.success("Book Deleted Successfully");

      getBooks();
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Search Books
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
      <div className="min-h-screen bg-gray-100 p-8">

            <h1 className="text-4xl font-bold text-center mb-8">
                Library Books
            </h1>

            {/* SEARCH */}

            <div className="flex justify-center mb-8">

                <input
                    type="text"
                    placeholder="Search Books..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="
                        w-full
                        max-w-md
                        p-3
                        border
                        rounded-lg
                        shadow-sm
                        outline-none
                    "
                />

            </div>

            {/* FORM */}
            
           {isAdmin && ( <form
                className="
                    grid
                    grid-cols-1
                    md:grid-cols-5
                    gap-4
                    mb-10
                "
            >

                <input
                    type="text"
                    placeholder="Book Title"
                    value={title} required
                    onChange={(e) => setTitle(e.target.value)}
                    className="p-3 border rounded-lg"
                />

                <input
                    type="text"
                    placeholder="Author Name"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="p-3 border rounded-lg"
                />

                <input
                    type="text"
                    placeholder="Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="p-3 border rounded-lg"
                />

                <input
                    type="text"
                    placeholder="Image URL"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="p-3 border rounded-lg"
                />

                <button
                    onClick={addBook}
                    className="
                        bg-blue-600
                        text-white
                        rounded-lg
                        p-3
                        hover:bg-blue-700
                    "
                >
                    Add Book
                </button>

            </form>
           )}

            {/* BOOK GRID */}

            <div
                className="
                    grid
                    grid-cols-1
                    sm:grid-cols-2
                    md:grid-cols-3
                    lg:grid-cols-4
                    gap-8
                "
            >

                {filteredBooks.map((book) => (

                    <div
                        key={book.id}
                        className="
                            bg-white
                            rounded-2xl
                            shadow-lg
                            overflow-hidden
                            hover:scale-105
                            transition
                        "
                    >

                        <img
                            src={
                                book.image ||
                                "https://via.placeholder.com/300"
                            }
                            alt={book.titl}
                                w-full
                                h-64
                                object-cover
                            
                        />

                        <div className="p-5">

                            <h2 className="text-2xl font-bold mb-2">
                                {book.title}
                            </h2>

                            <p className="text-gray-600">
                                <strong>Author:</strong> {book.author}
                            </p>

                            <p className="text-gray-600 mb-4">
                                <strong>Category:</strong> {book.category}
                            </p>

                           {isAdmin && (
                            <button
                                 type="button"
                                onClick={() => deleteBook(book.id)}
                                className="
                                    w-full
                                    bg-red-500
                                    text-white
                                    py-2
                                    rounded-lg
                                    hover:bg-red-600
                                "
                            >
                                Delete
                            </button>
                           )}
                        </div>

                    </div>
                ))}

            </div>

        </div>
  );
}

export default Book;