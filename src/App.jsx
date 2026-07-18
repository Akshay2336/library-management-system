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
import { useNavigate } from "react-router-dom";
import StudentAttendance from "./StudentAttendance";


function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        
        {/* Navbar */}
        <Navbar />

        {/* Main Content */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/book" element={<ProtectedRoute><Book /></ProtectedRoute> }/>
            <Route path="/login" element={<Login />} />
            <Route path="/About" element={<ProtectedRoute><About /></ProtectedRoute>} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
            <Route path="/qr-attendance" element={ <AdminRoute> <QRAttendance /> </AdminRoute>} />
            <Route path="/student-attendance" element={<ProtectedRoute><StudentAttendance /></ProtectedRoute> }/>
          </Routes>
        </main>

        {/* Footer */}
        <Footer />

        {/* Toast Notifications */}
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