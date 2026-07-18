// Login.jsx

import { useState } from "react";
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { toast } from "react-toastify";
import { auth } from "./firebase/firebase";
import { Link, useNavigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "./firebase/firebase";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // LOGIN FUNCTION
  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = userCredential.user;

    // Get user data from Firestore
  const docRef = doc(db, "users", user.uid);
const docSnap = await getDoc(docRef);

console.log("Logged in UID:", user.uid);
console.log("Document exists:", docSnap.exists());
  


   if (docSnap.exists()) {
      const role = docSnap.data().role;

      toast.success("Login Successful!");

      setTimeout(() => {
        if (role === "admin") {
          navigate("/admin");
        } else {
          navigate("/");
        }
      }, 1000);
    } else {
      toast.error("User data not found.");
    }

  } catch (error) {
    console.log(error);
    toast.error(error.message);
  } 
};

  // RESET PASSWORD
  const resetPassword = async () => {
    if (!email) {
      toast.warning("Please enter your email.");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);

      toast.success("Password reset email sent!");

    } catch (error) {
      console.log(error.message);

      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 px-4">

      <form
        onSubmit={handleLogin}
        className="w-full max-w-md bg-white/20 backdrop-blur-lg border border-white/30 shadow-2xl rounded-3xl p-8"
      >

        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-white tracking-wide">
            Welcome Back
          </h1>

          <p className="text-gray-200 mt-2">
            Login to continue
          </p>
        </div>

        <div className="space-y-5">

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-5 py-3 rounded-xl bg-white/80 outline-none border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-300 transition duration-300"
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-5 py-3 rounded-xl bg-white/80 outline-none border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-300 transition duration-300"
          />

        </div>

        <button
          type="submit"
          className="w-full mt-6 bg-white text-blue-600 py-3 rounded-xl text-lg font-bold hover:scale-105 hover:bg-gray-100 transition duration-300 shadow-md"
        >
          Login
        </button>

        <p
          onClick={resetPassword}
          className="text-center text-white mt-5 cursor-pointer hover:underline"
        >
          Forgot Password?
        </p>

        <div className="text-center mt-6">

          <p className="text-gray-200">
            Don’t have an account?
          </p>

          <Link
            to="/signup"
            className="text-white font-bold hover:text-yellow-300 transition duration-300"
          >
            Create Account
          </Link>

        </div>

      </form>

    </div>
  );
}

export default Login;