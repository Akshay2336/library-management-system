
import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import Login from "./Login";
import Signup from "./Signup";
import Home from "./Home";
import Book from "./Book";
import About from "./About";
import Footer from "./Footer";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import ProtectedRoute from "./ProtectedRoute";
import AdminDashboard from "./AdminDashboard";
import AdminRoute from "./AdminRoute";
import QRAttendance from "./QRAttendance";
import StudentAttendance from "./StudentAttendance";

// SaaS chatbot configuration.
// Hosted chatbot script URL.
const CHATBOT_SCRIPT_URL =
  "https://chat-test-fawn.vercel.app/chatbot.js";

// Public ID of this Library Management System chatbot.
const CHATBOT_PUBLIC_ID =
  "3c3291c5-4e34-4f10-9e5d-d6efe9b2dc3c";

function App() {

  // Load the SaaS chatbot script once when the website starts.
  useEffect(() => {
    // Prevent loading duplicate chatbot scripts.
    const existingScript = document.querySelector(
      `script[data-chatbot-id="${CHATBOT_PUBLIC_ID}"]`
    );

    if (existingScript) {
      return;
    }

    const script = document.createElement("script");

    script.src = CHATBOT_SCRIPT_URL;
    script.dataset.chatbotId = CHATBOT_PUBLIC_ID;
    script.async = true;

    document.body.appendChild(script);

    // Remove the chatbot script when the application unmounts.
    return () => {
      script.remove();
    };
  }, []);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">

        {/* Existing Navbar */}
        <Navbar />

        {/* Existing website pages */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />

            <Route
              path="/book"
              element={
                <ProtectedRoute>
                  <Book />
                </ProtectedRoute>
              }
            />

            <Route path="/login" element={<Login />} />

            <Route
              path="/About"
              element={
                <ProtectedRoute>
                  <About />
                </ProtectedRoute>
              }
            />

            <Route path="/signup" element={<Signup />} />

            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              }
            />

            <Route
              path="/qr-attendance"
              element={
                <AdminRoute>
                  <QRAttendance />
                </AdminRoute>
              }
            />

            <Route
              path="/student-attendance"
              element={
                <ProtectedRoute>
                  <StudentAttendance />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>

        {/* Existing Footer */}
        <Footer />

        {/* Existing toast notifications */}
        <ToastContainer
          position="top-center"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          draggable
          theme="colored"
        />

      </div>
    </BrowserRouter>
  );
}

export default App;

