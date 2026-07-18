// Signup.jsx

import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase/firebase";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      toast.warning("Please fill all fields.");
      return;
    }

    try {
      // Create user in Firebase Authentication
      const userCredential = await  createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      // Update display name
      await updateProfile(userCredential.user, {
        displayName: name,
      });

      // Save user data in Firestore
      await setDoc(doc(db, "users", userCredential.user.uid), {
        uid: userCredential.user.uid,
        name: name,
        email: email,
        role: "student", // Every new user is a student by default
      });

      toast.success("Signup Successful!");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      console.log(error);

      switch (error.code) {
        case "auth/email-already-in-use":
          toast.error("Email already exists.");
          break;

        case "auth/invalid-email":
          toast.error("Invalid email address.");
          break;

        case "auth/weak-password":
          toast.error("Password should be at least 6 characters.");
          break;

        default:
          toast.error(error.message);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-green-500 via-emerald-500 to-teal-600 px-4">
      <form
        onSubmit={handleSignup}
        className="w-full max-w-md bg-white/20 backdrop-blur-lg border border-white/30 shadow-2xl rounded-3xl p-8"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-white tracking-wide">
            Create Account
          </h1>

          <p className="text-gray-200 mt-2">
            Signup to get started
          </p>
        </div>

        <div className="space-y-5">
          <input
            type="text"
            placeholder="Enter Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-5 py-3 rounded-xl bg-white/80 outline-none border border-gray-200 focus:border-green-500 focus:ring-4 focus:ring-green-300 transition duration-300"
          />

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-5 py-3 rounded-xl bg-white/80 outline-none border border-gray-200 focus:border-green-500 focus:ring-4 focus:ring-green-300 transition duration-300"
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-5 py-3 rounded-xl bg-white/80 outline-none border border-gray-200 focus:border-green-500 focus:ring-4 focus:ring-green-300 transition duration-300"
          />
        </div>

        <button
          type="submit"
          className="w-full mt-6 bg-white text-green-600 py-3 rounded-xl text-lg font-bold hover:scale-105 hover:bg-gray-100 transition duration-300 shadow-md"
        >
          Signup
        </button>

        <div className="text-center mt-6">
          <p className="text-gray-200">
            Already have an account?
          </p>

          <Link
            to="/login"
            className="text-white font-bold hover:text-yellow-300 transition duration-300"
          >
            Login
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Signup;