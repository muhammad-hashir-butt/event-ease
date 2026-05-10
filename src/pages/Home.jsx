import { useEffect, useState } from "react";
import { db } from "../firebase/firebaseConfig";
import { collection, getDocs, updateDoc, doc, arrayUnion } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const [events, setEvents] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    const fetchEvents = async () => {
      const querySnapshot = await getDocs(collection(db, "events"));
      setEvents(querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })));
    };
    fetchEvents();
  }, []);

  const registerForEvent = async (eventId) => {
    if (!user) return alert("Please login first!");
    const eventRef = doc(db, "events", eventId);
    await updateDoc(eventRef, { attendees: arrayUnion(user.uid) });
    alert("Registered successfully!");
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
      {events.map(event => (
        <div key={event.id} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
          <img src={event.imageUrl} alt="event" className="w-full h-48 object-cover" />
          <div className="p-4">
            <h3 className="text-xl font-bold">{event.title}</h3>
            <p className="text-gray-600">{event.date} | {event.location}</p>
            <button onClick={() => registerForEvent(event.id)} className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
              Register Now
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Home;
