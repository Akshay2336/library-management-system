import { useEffect, useState } from "react";
import { db } from "./firebase/firebase";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  onSnapshot,
} from "firebase/firestore";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [books, setBooks] = useState([]);
  const [qrStatus, setQrStatus] = useState(null);
  const [attendanceCount, setAttendanceCount] = useState(0);
  const [attendanceList, setAttendanceList] = useState([]);
  const navigate = useNavigate();

 useEffect(() => {
  const fetchUsers = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "users"));

      console.log("Total Users:", querySnapshot.size);

      const userList = querySnapshot.docs.map((doc) => {
        console.log("Document:", doc.id, doc.data());

        return {
          id: doc.id,
          ...doc.data(),
        };
      });

      console.log("User List:", userList);

      setUsers(userList);

    } catch (error) {
      console.log("Error:", error);
    }
  };

  fetchUsers();
}, []);

useEffect(() => {
  const unsubscribe = onSnapshot(
    collection(db, "attendance"),
    (snapshot) => {
      const list = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setAttendanceList(list);
    }
  );

  return () => unsubscribe();
}, []);
  


useEffect(() => {
  const unsubscribe = onSnapshot(
    collection(db, "attendanceQR"),
    (snapshot) => {
      if (snapshot.empty) {
        setQrStatus("inactive");
        return;
      }

      const now = new Date();

      const hasActiveQR = snapshot.docs.some((doc) => {
        const expiry = doc.data().expiresAt.toDate();
        return expiry > now;
      });

      setQrStatus(hasActiveQR ? "active" : "inactive");
    }
  );

  return () => unsubscribe();
}, []);

 useEffect(() => {
  const unsubscribe = onSnapshot(
    collection(db, "attendance"),
    (snapshot) => {
      setAttendanceCount(snapshot.size);
    },
    (error) => {
      console.log(error);
    }
  );

  return () => unsubscribe();
}, []);





useEffect(() => {
  const fetchBooks = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "books"));

      const bookList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setBooks(bookList);

    } catch (error) {
      console.log(error);
    }
  };

  fetchBooks();
}, []);
  
const deleteUser = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this user?"
  );

  if (!confirmDelete) return;

  try {
    await deleteDoc(doc(db, "users", id));

   setUsers((prevUsers) =>
  prevUsers.filter((user) => user.id !== id)
   );
    alert("User deleted successfully!");
  } catch (error) {
    console.log(error);
    alert("Failed to delete user.");
  }
  };

  const groupedAttendance = attendanceList.reduce((acc, item) => {
  if (!acc[item.subject]) {
    acc[item.subject] = [];
  }

  acc[item.subject].push(item);

  return acc;
}, {});

  console.log("Users State:", users);
  return (
   <div className="flex-1 bg-gray-100">

    {/* Top Navbar */}
    <div className="bg-white shadow flex justify-between items-center px-8 py-4">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Dashboard
        </h1>
        <p className="text-gray-500">
          Welcome Admin 👋
        </p>
      </div>

      <div className="text-right">
        <h2 className="font-semibold">
          {new Date().toLocaleDateString()}
        </h2>
      </div>
    </div>

    <div className="p-8">

    
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

  {/* Students */}
  <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl duration-300">
    <h2 className="text-lg font-semibold text-gray-600">
      👨 Students
    </h2>

    <p className="text-4xl font-bold mt-4 text-blue-700">
      {users.length}
    </p>
  </div>

  {/* Books */}
  <div
    onClick={() => navigate("/book")}
    className="bg-white rounded-xl shadow-lg p-6 cursor-pointer hover:shadow-2xl hover:scale-105 transition duration-300"
  >
    <h2 className="text-lg font-semibold text-gray-600">
      📚 Books
    </h2>

    <p className="text-4xl font-bold mt-4 text-green-600">
      {books.length}
    </p>
  </div>

  {/* Attendance */}
{/* Attendance */}
<div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl duration-300">
  <h2 className="text-lg font-semibold text-gray-600">
    ✅ Attendance
  </h2>

  <p className="text-4xl font-bold mt-4 text-purple-600">
   {attendanceList.length}
  </p>
</div>

  {/* QR Status */}
  <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl duration-300">
    <h2 className="text-lg font-semibold text-gray-600">
      📷 QR Status
    </h2>

      {qrStatus === null ? (
  <p className="text-xl font-bold mt-4 text-gray-500">
    Loading...
  </p>
) : (
  <p
    className={`text-xl font-bold mt-4 ${
      qrStatus === "active"
        ? "text-green-600"
        : "text-red-600"
    }`}
  >
    {qrStatus === "active" ? "🟢 Active" : "🔴 Inactive"}
  </p>
)}
  </div>

</div>

        

      
       {/* Registered Users */}
<div className="bg-white rounded-2xl shadow-lg mt-10 p-6">

  <div className="flex justify-between items-center mb-6">
    <h2 className="text-2xl font-bold text-gray-800">
      👥 Registered Users
    </h2>

    <input
      type="text"
      placeholder="🔍 Search user..."
      className="border border-gray-300 rounded-lg px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  <div className="overflow-x-auto">

    <table className="min-w-full">

      <thead className="bg-blue-600 text-white">

        <tr>
          <th className="px-6 py-4 text-left">Name</th>
          <th className="px-6 py-4 text-left">Email</th>
          <th className="px-6 py-4 text-center">Role</th>
          <th className="px-6 py-4 text-center">Status</th>
          <th className="px-6 py-4 text-center">Action</th>
        </tr>

      </thead>

      <tbody>

        {users.length > 0 ? (

          users.map((user) => (

            <tr
              key={user.id}
              className="border-b hover:bg-gray-50 transition duration-300"
            >

              <td className="px-6 py-4 font-semibold text-gray-700">
                {user.name}
              </td>

              <td className="px-6 py-4 text-gray-600">
                {user.email}
              </td>

              <td className="px-6 py-4 text-center">

                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    user.role === "admin"
                      ? "bg-red-100 text-red-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {user.role}
                </span>

              </td>

              <td className="px-6 py-4 text-center">

                <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
                  Active
                </span>

              </td>

              <td className="px-6 py-4 text-center space-x-2">

                

                <button
                 onClick={() => deleteUser(user.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
                 >
                  Delete
                </button>
              </td>

            </tr>

          ))

        ) : (

          <tr>

            <td
              colSpan="5"
              className="text-center py-8 text-gray-500"
            >
              No users found.
            </td>

          </tr>

        )}

      </tbody>

    </table>

  </div>

</div>


{/* Attendance Records */}
<div className="bg-white rounded-xl shadow-lg mt-10 p-6">
  <h2 className="text-2xl font-bold mb-6 text-center">
    📋 Attendance Records
  </h2>

  {Object.keys(groupedAttendance).length > 0 ? (
    Object.entries(groupedAttendance).map(([subject, records]) => (
      <div key={subject} className="mb-10">

        {/* Subject Heading */}
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-xl font-bold text-purple-700">
            📚 {subject}
          </h3>

          <span className="bg-purple-100 text-purple-700 px-4 py-1 rounded-full font-semibold">
            {records.length} Student{records.length > 1 ? "s" : ""}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-center border border-gray-200">
            <thead className="bg-purple-600 text-white">
              <tr>
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">Faculty</th>
                <th className="px-4 py-3">Class</th>
                <th className="px-4 py-3">Time</th>
              </tr>
            </thead>

            <tbody>
              {records.map((item) => (
                <tr
                  key={item.id}
                  className="border-b hover:bg-gray-100"
                >
                  <td className="px-4 py-3">
                    {item.studentName}
                  </td>

                  <td className="px-4 py-3">
                    {item.faculty}
                  </td>

                  <td className="px-4 py-3">
                    {item.className}
                  </td>

                  <td className="px-4 py-3">
                    {item.markedAt?.toDate().toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    ))
  ) : (
    <p className="text-center text-gray-500">
      No attendance records found.
    </p>
  )}
</div>
      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-lg mt-10 p-6">

        <h2 className="text-2xl font-bold mb-5">
          Quick Actions
        </h2>

        <div className="flex flex-wrap gap-5">



          <Link to="/book">
         <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">
           📚 Add Book
         </button>
          </Link>

          <button
  onClick={() => navigate("/qr-attendance")}
  className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700"
>
  📷 Generate QR
</button>

        </div>

      </div>

    

    </div>
    </div>
   );
  }

export default AdminDashboard;
