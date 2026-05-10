import { useEffect, useState } from "react";
import { db } from "../firebase/firebaseConfig";
import { collection, query, where, getDocs } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import { QRCodeSVG } from "qrcode.react"; // QR Code ke liye

const MyTickets = () => {
  const { user } = useAuth();
  const [myEvents, setMyEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyEvents = async () => {
      if (!user) return;
      try {
        const q = query(collection(db, "events"), where("attendees", "array-contains", user.uid));
        const querySnapshot = await getDocs(q);
        setMyEvents(querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyEvents();
  }, [user]);

  if (loading) return <div className="text-center mt-10">Loading Tickets...</div>;

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <h2 className="text-4xl font-black mb-10 text-gray-800 border-l-8 border-blue-600 pl-4">
        Your Digital Tickets 🎫
      </h2>

      {myEvents.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed">
          <p className="text-gray-500 text-xl font-medium">No tickets found. Go to Home and register for an event!</p>
        </div>
      ) : (
        <div className="grid gap-8">
          {myEvents.map((event) => (
            <div key={event.id} className="flex flex-col md:flex-row bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 transform hover:scale-[1.02] transition-transform">
              
              {/* Left Side: Event Details */}
              <div className="p-8 flex-grow">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="bg-blue-100 text-blue-700 text-[10px] font-bold uppercase px-2 py-1 rounded">Confirmed</span>
                </div>
                <h4 className="text-2xl font-black text-gray-800 mb-2">{event.title}</h4>
                <div className="space-y-1 text-gray-500 font-medium">
                  <p>📅 {event.date}</p>
                  <p>📍 {event.location}</p>
                </div>
                <div className="mt-6 pt-6 border-t border-dashed flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase text-gray-400 font-bold">Ticket Holder</p>
                    <p className="font-bold text-gray-700">{user.email.split('@')[0]}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase text-gray-400 font-bold">Ticket ID</p>
                    <p className="font-mono text-xs text-gray-600">{event.id.slice(0,10)}</p>
                  </div>
                </div>
              </div>

              {/* Right Side: QR Code Area */}
              <div className="bg-blue-600 p-8 flex flex-col items-center justify-center border-l-2 border-dashed border-white/30">
                <div className="bg-white p-3 rounded-2xl shadow-inner">
                  <QRCodeSVG 
                    value={`User:${user.uid}|Event:${event.id}`} 
                    size={120}
                    level={"H"}
                    includeMargin={false}
                  />
                </div>
                <p className="text-white text-[10px] mt-4 font-bold tracking-widest opacity-80 uppercase">Scan at Entrance</p>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyTickets;
