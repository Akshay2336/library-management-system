import React from "react";
import { Link } from "react-router-dom";





export default function Home() {
  return (
    <div className="bg-gradient-to-r from-blue-950/85 via-blue-900/70 to-black/80">
      {/* Overlay */}
      <div className="min-h-screen bg-gradient-to-r from-blue-950/85 via-blue-900/70 to-black/80">

        <div className="max-w-7xl mx-auto px-8 py-20 flex items-center">

          {/* Left */}
          <div className="w-1/2">

            <span className="bg-yellow-400 text-blue-900 px-5 py-2 rounded-full font-bold">
              📚 India's Smart Library
            </span>

            <h1 className="text-7xl font-extrabold text-white mt-6 leading-tight">
              Read.
              <br />
              Learn.
              <br />
              <span className="text-yellow-300">
                Grow.
              </span>
            </h1>

            <p className="text-gray-300 text-xl mt-8 leading-8 max-w-xl">
              Explore thousands of books from every category.
              Join our digital library and enjoy unlimited
              reading from anywhere.
            </p>

            <div className="flex gap-6 mt-10">

              <Link
                to="/book"
                className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-xl font-bold hover:scale-105 duration-300"
              >
                Browse Books
              </Link>

              <Link
                to="/about"
                className="border-2 border-white px-8 py-4 rounded-xl text-white font-bold hover:bg-white hover:text-blue-900 duration-300"
              >
                Learn More
              </Link>

            </div>

          </div>

          {/* Right */}

          <div className="w-1/2 flex justify-end">

            <div className="grid grid-cols-2 gap-6">

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:scale-105 duration-300">
                <h2 className="text-5xl font-bold text-yellow-300">
                  5000+
                </h2>
                <p className="text-white mt-2">
                  Books
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:scale-105 duration-300">
                <h2 className="text-5xl font-bold text-yellow-300">
                  1500+
                </h2>
                <p className="text-white mt-2">
                  Members
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:scale-105 duration-300">
                <h2 className="text-5xl font-bold text-yellow-300">
                  350+
                </h2>
                <p className="text-white mt-2">
                  Authors
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:scale-105 duration-300">
                <h2 className="text-5xl font-bold text-yellow-300">
                  ⭐4.9
                </h2>
                <p className="text-white mt-2">
                  Rating
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
