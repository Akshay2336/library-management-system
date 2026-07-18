import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "./firebase/firebase";

function AdminRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      console.log("User:", user);

      if (!user) {
        setLoading(false);
        return;
      }

      console.log("UID:", user.uid);

      try {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        console.log("Document exists:", docSnap.exists());

        if (docSnap.exists()) {
          console.log("Firestore Data:", docSnap.data());

          if (docSnap.data().role === "admin") {
            setIsAdmin(true);
          }
        }
      } catch (error) {
        console.error("Firestore Error:", error);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) return <h2>Loading...</h2>;

  if (!isAdmin) return <Navigate to="/" replace />;

  return children;
}

export default AdminRoute;
