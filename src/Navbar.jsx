
// Navbar.jsx

import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { auth, db } from "./firebase/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { toast } from "react-toastify";


function Navbar() {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
    setUser(currentUser);

    if (currentUser) {
      const userRef = doc(db, "users", currentUser.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        setIsAdmin(userSnap.data().role === "admin");
      }
    } else {
      setIsAdmin(false);
    }
  });

  return () => unsubscribe();
}, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);

      toast.success("Logged out successfully!");

      navigate("/login");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <nav className="bg-blue-600 text-white px-8 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        <h1 className="text-2xl font-bold tracking-wide">
          My Library
        </h1>

        <ul className="flex items-center gap-6 text-lg font-medium">

          <li>
            <Link
              to="/"
              className="hover:text-yellow-300 transition duration-300"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/book"
              className="hover:text-yellow-300 transition duration-300"
            >
              Books
            </Link>
          </li>

           {isAdmin && (
          <li>
            <Link
              to="/admin"
              className="hover:text-yellow-300 transition duration-300"
            >
               Dashboard
             </Link>
          </li>
           )}
               


               {user && !isAdmin && (
  <li>
    <Link
      to="/student-attendance"
      className="hover:text-yellow-300 transition duration-300"
    >
      📷 Scan Attendance
    </Link>
  </li>
)}



          <li>
            <Link
              to="/about"
              className="hover:text-yellow-300 transition duration-300"
            >
              About
            </Link>
          </li>

           
           <li className="ml-90 flex items-center gap-6 ">
            {user && (
            <span className="text-white font-medium">
            👤 {user.displayName || user.email}
            </span>
             )}
            {user ? (
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition duration-300"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-200 transition duration-300"
              >
                Login
              </Link>
            )}
          </li>

        </ul>

      </div>
    </nav>
  );
}

export default Navbar;