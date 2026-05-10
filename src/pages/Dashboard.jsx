import { useState, useEffect } from "react";
import { db } from "../firebase/firebaseConfig";
import { collection, addDoc, query, where, getDocs, deleteDoc, doc } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [myCreatedEvents, setMyCreatedEvents] = useState([]);

  // 1. Fetch Organizer's Events
  const fetchMyEvents = async () => {
    if (!user) return;
    const q = query(collection(db, "events"), where("organizerId", "==", user.uid));
    const snap = await getDocs(q);
    setMyCreatedEvents(snap.docs.map(doc => ({ ...doc.data(), id: doc.id })));
  };

  useEffect(() => {
    fetchMyEvents();
  }, [user]);

  // 2. Handle Image Selection (Base64)
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // 3. Create Event
  const handleCreateEvent = async (e) => {
    e.preventDefault();
    if (!image) return alert("Please select an image!");

    setLoading(true);
    try {
      await addDoc(collection(db, "events"), {
        title,
        date,
        location,
        imageUrl: image,
        organizerId: user.uid,
        attendees: []
      });

      alert("🎉 Event Published Successfully!");
      // Form Clear karein
      setTitle(""); setDate(""); setLocation(""); setImage("");
      fetchMyEvents(); // List refresh karein
    } catch (err) {
      alert("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // 4. Delete Event
  const handleDelete = async (eventId) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      try {
        await deleteDoc(doc(db, "events", eventId));
        alert("Event Deleted!");
        fetchMyEvents();
      } catch (err) {
        alert("Delete failed: " + err.message);
      }
    }
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 p-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* --- FORM SECTION --- */}
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-xl border h-fit">
          <h2 className="text-2xl font-black mb-6 text-blue-600 tracking-tight">Create New Event</h2>
          <form onSubmit={handleCreateEvent} className="space-y-4">
            <input type="text" placeholder="Event Title" value={title} className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-400" onChange={(e) => setTitle(e.target.value)} required />
            <input type="date" value={date} className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-400" onChange={(e) => setDate(e.target.value)} required />
            <input type="text" placeholder="Location" value={location} className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-400" onChange={(e) => setLocation(e.target.value)} required />
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase">Event Poster</label>
              <input type="file" accept="image/*" className="w-full text-sm" onChange={handleImageChange} required />
              {image && <img src={image} alt="Preview" className="w-full h-32 object-cover rounded-lg mt-2 border" />}
            </div>

            <button disabled={loading} className={`w-full p-4 rounded-xl font-bold text-white transition ${loading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-100'}`}>
              {loading ? "Publishing..." : "Publish Event 🚀"}
            </button>
          </form>
        </div>

        {/* --- MANAGE EVENTS SECTION --- */}
        <div className="lg:col-span-2">
          <h3 className="text-2xl font-bold mb-6 text-gray-800">Your Dashboard Stats</h3>
          {myCreatedEvents.length === 0 ? (
            <div className="bg-gray-50 p-10 rounded-2xl border-2 border-dashed text-center text-gray-400">
              No events created yet. Start by filling the form!
            </div>
          ) : (
            <div className="grid gap-4">
              {myCreatedEvents.map(event => (
                <div key={event.id} className="bg-white p-4 rounded-2xl flex justify-between items-center border shadow-sm hover:shadow-md transition">
                  <div className="flex items-center space-x-4">
                    <img src={event.imageUrl} className="w-20 h-20 rounded-xl object-cover" alt="" />
                    <div>
                      <h4 className="font-bold text-lg text-gray-800">{event.title}</h4>
                      <p className="text-sm text-gray-500 italic">{event.date} • {event.location}</p>
                      <div className="mt-2 inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold">
                         {event.attendees?.length || 0} Registrations
                      </div>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => handleDelete(event.id)}
                    className="p-3 rounded-xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                    title="Delete Event"
                  >
                    <svg xmlns="http://w3.org" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
