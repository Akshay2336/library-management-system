import { useEffect, useRef } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { auth, db } from "./firebase/firebase";
import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

function StudentAttendance() {
  const hasScanned = useRef(false);

  useEffect(() => {
    let html5QrCode;

    const startScanner = async () => {
      try {
        const cameras = await Html5Qrcode.getCameras();

        if (cameras.length === 0) {
          alert("No camera found");
          return;
        }

        html5QrCode = new Html5Qrcode("reader");

        await html5QrCode.start(
          cameras[0].id,
          {
            fps: 10,
            qrbox: {
              width: 250,
              height: 250,
            },
          },
          async (decodedText) => {
            if (hasScanned.current) return;
            hasScanned.current = true;

            try {
              console.log("Scanned QR:", decodedText);

              // Find QR in Firestore
              const qrQuery = query(
                collection(db, "attendanceQR"),
                where("qrCode", "==", decodedText)
              );

              const qrSnapshot = await getDocs(qrQuery);

              if (qrSnapshot.empty) {
                alert("❌ Invalid QR Code");
                hasScanned.current = false;
                return;
              }

              const qrData = qrSnapshot.docs[0].data();

              // Check if QR has expired
              const now = new Date();

              if (qrData.expiresAt.toDate() < now) {
                alert("⏰ QR Code has expired!");

                try {
                  await html5QrCode.stop();
                } catch (e) {}

                return;
              }

              const user = auth.currentUser;

              if (!user) {
                alert("Please login first.");

                try {
                  await html5QrCode.stop();
                } catch (e) {}

                return;
              }

              // Check duplicate attendance
              const attendanceQuery = query(
                collection(db, "attendance"),
                where("studentUid", "==", user.uid),
                where("qrCode", "==", qrData.qrCode)
              );

              const attendanceSnapshot = await getDocs(attendanceQuery);

              if (!attendanceSnapshot.empty) {
                alert("⚠️ Attendance already marked!");

                try {
                  await html5QrCode.stop();
                } catch (e) {}

                return;
              }

              // Save attendance
              await addDoc(collection(db, "attendance"), {
                studentUid: user.uid,
                studentName: user.displayName || "Student",
                studentEmail: user.email,

                subject: qrData.subject,
                faculty: qrData.faculty,
                className: qrData.className,
                qrCode: qrData.qrCode,

                markedAt: serverTimestamp(),
              });

              alert("✅ Attendance Marked Successfully");

              try {
                await html5QrCode.stop();
              } catch (e) {}

            } catch (err) {
              console.error(err);
              alert("❌ Failed to mark attendance");
              hasScanned.current = false;
            }
          },
          () => {
            // Ignore scan errors
          }
        );
      } catch (err) {
        console.error(err);
      }
    };

    startScanner();

    return () => {
      if (html5QrCode) {
        html5QrCode.stop().catch(() => {});
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-8">

      <h1 className="text-4xl font-bold mb-8">
        📷 Scan Attendance QR
      </h1>

      <div
        id="reader"
        className="bg-white p-5 rounded-xl shadow-lg"
        style={{ width: "500px" }}
      ></div>

    </div>
  );
}

export default StudentAttendance;



