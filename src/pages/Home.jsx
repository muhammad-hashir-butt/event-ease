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
    alert("Registered successfully! 🎫 Check your 'My Tickets' page.");
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* --- HERO SECTION --- */}
      <div className="relative bg-blue-600 py-20 px-6 mb-12 overflow-hidden">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-blue-500 rounded-full opacity-50 blur-3xl"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tighter">
            Discover <span className="text-blue-200">Amazing</span> Events
          </h1>
          <p className="text-blue-100 text-lg md:text-xl max-w-2xl font-medium">
            Join the most happening workshops, concerts, and tech meetups in your city. Book your spot in seconds!
          </p>
        </div>
      </div>

      {/* --- EVENTS GRID --- */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 tracking-tight italic border-l-4 border-blue-600 pl-4">
            Upcoming Events
          </h2>
        </div>

        {events.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl shadow-inner border-2 border-dashed">
            <p className="text-gray-400 text-lg">Abhi tak koi events nahi hain. Thora intezar karein...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <div 
                key={event.id} 
                className="group bg-white rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden flex flex-col h-full"
              >
                {/* Image Section with Badge */}
                <div className="relative overflow-hidden aspect-video">
                  <img 
                    src={event.imageUrl} 
                    alt={event.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-md text-blue-600 text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full shadow-lg">
                      New Event
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-xl md:text-2xl font-black text-gray-800 mb-3 leading-tight group-hover:text-blue-600 transition-colors">
                    {event.title}
                  </h3>
                  
                  <div className="flex flex-col space-y-2 mb-8">
                    <div className="flex items-center text-gray-500 font-semibold text-sm">
                      <span className="mr-2 text-lg">📅</span> {event.date}
                    </div>
                    <div className="flex items-center text-gray-500 font-semibold text-sm">
                      <span className="mr-2 text-lg">📍</span> {event.location}
                    </div>
                  </div>

                  {/* Register Button */}
                  <button 
                    onClick={() => registerForEvent(event.id)}
                    className="mt-auto w-full bg-blue-600 text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg shadow-blue-100 hover:bg-blue-700 active:scale-95 transition-all"
                  >
                    Register Now 🚀
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
