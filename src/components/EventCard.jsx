const EventCard = ({ event, onRegister }) => {
  return (
    <div className="group bg-white rounded-[2rem] shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden flex flex-col h-full">
      {/* Image Container with Overlay Effect */}
      <div className="relative overflow-hidden aspect-video">
        <img 
          src={event.imageUrl} 
          alt={event.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm text-blue-600 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm">
            Upcoming
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl md:text-2xl font-black text-gray-800 mb-2 leading-tight group-hover:text-blue-600 transition-colors">
          {event.title}
        </h3>
        
        <div className="space-y-2 mb-6">
          <div className="flex items-center text-gray-500 text-sm font-medium">
            <span className="mr-2 text-blue-500 text-lg">📅</span>
            {event.date}
          </div>
          <div className="flex items-center text-gray-500 text-sm font-medium">
            <span className="mr-2 text-blue-500 text-lg">📍</span>
            {event.location}
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-auto">
          <button 
            onClick={() => onRegister(event.id)}
            className="group/btn relative w-full overflow-hidden bg-blue-600 text-white py-4 rounded-2xl font-bold text-sm uppercase tracking-widest transition-all hover:bg-blue-700 active:scale-95 shadow-lg shadow-blue-100"
          >
            <span className="relative z-10">Get Ticket Now 🎫</span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
