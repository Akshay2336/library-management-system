import React, { useEffect, useState } from "react";
import abg from "./assets/png/abg.jpg";
import { db } from "./firebase/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function About() {
  const [bookCount, setBookCount] = useState(0);
  const [userCount, setUserCount] = useState(0);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        // Books Count
        const booksSnapshot = await getDocs(collection(db, "books"));
        setBookCount(booksSnapshot.size);

        // Users Count
        const usersSnapshot = await getDocs(collection(db, "users"));
        setUserCount(usersSnapshot.size);
      } catch (error) {
        console.log(error);
      }
    };

    fetchCounts();
  }, []);

  return (
    <div className="bg-gray-100">

      {/* Hero Section */}
      <div
        className="h-[500px] bg-cover bg-center flex items-center"
        style={{ backgroundImage: `url(${abg})` }}
      >
        <div className="bg-black/60 w-full h-full flex flex-col justify-center px-16">
          <h1 className="text-6xl font-bold text-white">
            About Our Library
          </h1>

          <p className="mt-6 text-xl text-gray-200 max-w-2xl leading-9">
            Welcome to <span className="text-yellow-400 font-bold">BookNest</span>,
            a modern Library Management System developed using React,
            Firebase, and Tailwind CSS. It enables students and administrators
            to manage books and attendance efficiently with a simple and secure
            digital platform.
          </p>
        </div>
      </div>

      {/* About Section */}
      <section className="max-w-7xl mx-auto py-20 px-8">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Why Choose BookNest?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Mission */}
          <div className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-2xl transition">
            <div className="text-5xl mb-4">📚</div>

            <h3 className="text-2xl font-bold mb-3">
              Our Mission
            </h3>

            <p className="text-gray-600 leading-7">
              To provide an easy, secure and digital platform where
              students and administrators can manage books and attendance
              without paperwork.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-2xl transition">
            <div className="text-5xl mb-4">🎯</div>

            <h3 className="text-2xl font-bold mb-3">
              Our Vision
            </h3>

            <p className="text-gray-600 leading-7">
              To transform traditional libraries into smart digital
              libraries using modern web technologies and QR-based
              attendance systems.
            </p>
          </div>

          {/* Features */}
          <div className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-2xl transition">
            <div className="text-5xl mb-4">🚀</div>

            <h3 className="text-2xl font-bold mb-3">
              Features
            </h3>

            <ul className="text-gray-600 leading-8">
              <li>✔ User Authentication</li>
              <li>✔ Book Management</li>
              <li>✔ QR Attendance</li>
              <li>✔ Admin Dashboard</li>
              <li>✔ Firebase Database</li>
            </ul>
          </div>

        </div>
      </section>

      {/* Statistics */}
      <section className="bg-blue-700 text-white py-16">
        <h2 className="text-4xl font-bold text-center mb-12">
          Our Numbers
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

          <div>
            <h3 className="text-5xl font-bold">{bookCount}</h3>
            <p className="mt-3 text-lg">Books</p>
          </div>

          <div>
            <h3 className="text-5xl font-bold">{userCount}</h3>
            <p className="mt-3 text-lg">Registered Users</p>
          </div>

          <div>
            <h3 className="text-5xl font-bold">1</h3>
            <p className="mt-3 text-lg">Library</p>
          </div>

          <div>
            <h3 className="text-5xl font-bold">24×7</h3>
            <p className="mt-3 text-lg">Availability</p>
          </div>

        </div>
      </section>

      {/* Footer Section */}
      <section className="py-16 bg-white text-center px-6">
        <h2 className="text-4xl font-bold text-gray-800 mb-6">
          Empowering Learning Through Technology
        </h2>

        <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-8">
          BookNest combines React, Firebase, Tailwind CSS, and QR Code
          technology to create a modern Library Management System that
          simplifies book management and attendance tracking while providing
          a seamless experience for students and administrators.
        </p>
      </section>

    </div>
  );
}