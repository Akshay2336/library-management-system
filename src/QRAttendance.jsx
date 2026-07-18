import { useState } from "react";
import QRCode from "react-qr-code";
import { db } from "./firebase/firebase";
import {
  addDoc,
  collection,
  Timestamp,
  updateDoc,
  getDocs,
  query,
  where,
  deleteDoc,
  doc,
  onSnapshot,
} from "firebase/firestore";


function QRAttendance() {
  const [subject, setSubject] = useState("");
  const [faculty, setFaculty] = useState("");
  const [className, setClassName] = useState("");
  const [duration, setDuration] = useState(5);

  const [qrValue, setQrValue] = useState("");

   const generateQR = async () => {
  if (!subject || !faculty || !className) {
    alert("Please fill all fields.");
    return;
  }

  try {
    // Deactivate all previously active QRs
    const activeQRs = await getDocs(
      query(
        collection(db, "attendanceQR"),
        where("status", "==", "active")
      )
    );

    for (const qr of activeQRs.docs) {
      await updateDoc(qr.ref, {
        status: "inactive",
      });
    }

    const code = `ATTENDANCE-${Date.now()}`;

    setQrValue(code);

    const docRef = await addDoc(collection(db, "attendanceQR"), {
      qrCode: code,
      subject,
      faculty,
      className,
      duration,
      createdAt: Timestamp.now(),
      expiresAt: Timestamp.fromDate(
        new Date(Date.now() + duration * 60 * 1000)
      ),
      status: "active",
    });

    // Automatically expire this QR
    setTimeout(async () => {
      try {
        await updateDoc(docRef, {
          status: "inactive",
        });

        console.log("QR Expired");
      } catch (err) {
        console.log(err);
      }
    }, duration * 60 * 1000);

    alert("QR Generated Successfully!");
  } catch (error) {
    console.log(error);
    alert(error.message);
  }
};

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-8">

      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-xl">

        <h1 className="text-3xl font-bold text-center mb-8">
          📷 Generate Attendance QR
        </h1>

        <div className="space-y-5">

          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full border rounded-lg p-3"
          />

          <input
            type="text"
            placeholder="Faculty Name"
            value={faculty}
            onChange={(e) => setFaculty(e.target.value)}
            className="w-full border rounded-lg p-3"
          />

          <input
            type="text"
            placeholder="Class"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            className="w-full border rounded-lg p-3"
          />

          <select
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="w-full border rounded-lg p-3"
          >
            <option value={2}>2 Minutes</option>
            <option value={5}>5 Minutes</option>
            <option value={10}>10 Minutes</option>
          </select>

          <button
            onClick={generateQR}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold"
          >
            Generate QR
          </button>

        </div>

        {qrValue && (
          <div className="mt-10 text-center">

            <QRCode
              value={qrValue}
              size={220}
            />

            <p className="mt-5 font-semibold break-all">
              {qrValue}
            </p>

          </div>
        )}

      </div>

    </div>
  );
}

export default QRAttendance;
