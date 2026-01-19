// import { Plus, Calendar, Users, MapPin, Clock, Star } from "lucide-react";
// import { Button } from "../../components/ui/button";
// import { Card } from "../../components/ui/card";
// import { Badge } from "../../components/ui/badge";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";

// const events = [
//   {
//     id: 1,
//     title: "Ramadan Preparation Workshop",
//     description: "Comprehensive workshop on spiritual preparation, fasting guidelines, and maximizing blessings",
//     date: "December 5, 2025",
//     time: "6:00 PM - 8:00 PM",
//     location: "Main Hall",
//     attendees: 145,
//     capacity: 200,
//     category: "Workshop",
//     status: "upcoming",
//     featured: true,
//     speaker: "Sheikh Ahmad Al-Mansour",
//   },
//   {
//     id: 2,
//     title: "Islamic History Lecture Series",
//     description: "Deep dive into the Golden Age of Islamic civilization and its contributions to science",
//     date: "November 20, 2025",
//     time: "4:00 PM - 6:00 PM",
//     location: "Lecture Hall B",
//     attendees: 89,
//     capacity: 100,
//     category: "Lecture",
//     status: "upcoming",
//     featured: false,
//     speaker: "Dr. Aisha Rahman",
//   },
//   {
//     id: 3,
//     title: "Youth Islamic Quiz Competition",
//     description: "Engaging competition testing knowledge of Quran, Hadith, and Islamic history",
//     date: "November 25, 2025",
//     time: "2:00 PM - 5:00 PM",
//     location: "Community Center",
//     attendees: 64,
//     capacity: 80,
//     category: "Competition",
//     status: "upcoming",
//     featured: true,
//     speaker: "Multiple Judges",
//   },
//   {
//     id: 4,
//     title: "Arabic Calligraphy Workshop",
//     description: "Learn the beautiful art of Arabic calligraphy from master calligraphers",
//     date: "December 10, 2025",
//     time: "10:00 AM - 1:00 PM",
//     location: "Art Studio",
//     attendees: 32,
//     capacity: 40,
//     category: "Workshop",
//     status: "upcoming",
//     featured: false,
//     speaker: "Ustadh Khalid",
//   },
//   {
//     id: 5,
//     title: "Community Iftar Gathering",
//     description: "Join us for a communal iftar with spiritual talks and networking",
//     date: "November 18, 2025",
//     time: "6:30 PM - 9:00 PM",
//     location: "Main Hall",
//     attendees: 0,
//     capacity: 300,
//     category: "Social",
//     status: "past",
//     featured: false,
//     speaker: "Various Speakers",
//   },
//   {
//     id: 6,
//     title: "Quranic Recitation Competition",
//     description: "Annual competition showcasing beautiful recitations by talented students",
//     date: "January 15, 2026",
//     time: "5:00 PM - 8:00 PM",
//     location: "Main Hall",
//     attendees: 0,
//     capacity: 250,
//     category: "Competition",
//     status: "upcoming",
//     featured: true,
//     speaker: "Qari Abdullah",
//   },
// ];

// export function Events() {
//   const filterEvents = (status: string) => {
//     if (status === "all") return events;
//     return events.filter((event) => event.status === status);
//   };

//   return (
//     <div className="p-6 space-y-6 bg-gradient-to-br from-purple-50 via-pink-50 to-teal-50 min-h-screen">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-bold text-[#333333] mb-2">Events & Activities</h1>
//           <p className="text-[#666666]">Islamic events, workshops, and seminars</p>
//         </div>
//         <Button className="bg-gradient-to-r from-[#870A5A] to-[#441154] hover:from-[#441154] hover:to-[#870A5A] text-white shadow-lg flex items-center">
//           <Plus className="w-4 h-4 mr-2" />
//           Create Event
//         </Button>
//       </div>

//       {/* Featured Event */}
//       <Card className="p-8 bg-gradient-to-br from-[#870A5A] to-[#441154] text-white rounded-2xl relative overflow-hidden shadow-lg">
//         <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
//         <div className="relative z-10">
//           <Badge className="bg-white/20 text-white mb-4 inline-flex items-center gap-1">
//             <Star className="w-3 h-3 fill-white" />
//             Featured Event
//           </Badge>
//           <h2 className="text-3xl mb-3 font-semibold">{events[0].title}</h2>
//           <p className="text-white/90 mb-6 max-w-2xl">{events[0].description}</p>
//           <div className="flex flex-wrap gap-6 mb-6 text-sm">
//             <div className="flex items-center gap-2">
//               <Calendar className="w-5 h-5" />
//               <span>{events[0].date}</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <Clock className="w-5 h-5" />
//               <span>{events[0].time}</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <MapPin className="w-5 h-5" />
//               <span>{events[0].location}</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <Users className="w-5 h-5" />
//               <span>{events[0].attendees} / {events[0].capacity} registered</span>
//             </div>
//           </div>
//           <Button className="bg-white text-[#870A5A] hover:bg-white/90 font-semibold px-6 py-2 rounded-lg shadow-md">
//             Register Now
//           </Button>
//         </div>
//       </Card>

//       {/* Tabs */}
//       <Tabs defaultValue="upcoming" className="space-y-6">
//         <TabsList className="bg-white/40 backdrop-blur-xl border border-white/20 rounded-xl shadow-lg p-1">
//           <TabsTrigger value="upcoming" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#870A5A] data-[state=active]:to-[#441154] data-[state=active]:text-white rounded-lg transition-all font-semibold">
//             Upcoming Events ({filterEvents("upcoming").length})
//           </TabsTrigger>
//           <TabsTrigger value="past" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#870A5A] data-[state=active]:to-[#441154] data-[state=active]:text-white rounded-lg transition-all font-semibold">
//             Past Events ({filterEvents("past").length})
//           </TabsTrigger>
//           <TabsTrigger value="all" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#870A5A] data-[state=active]:to-[#441154] data-[state=active]:text-white rounded-lg transition-all font-semibold">
//             All Events ({events.length})
//           </TabsTrigger>
//         </TabsList>

//         {/* Upcoming Events */}
//         <TabsContent value="upcoming" className="space-y-4">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {filterEvents("upcoming").map((event) => (
//               <Card key={event.id} className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow">
//                 {event.featured && (
//                   <Badge className="bg-yellow-100 text-yellow-700 mb-3 inline-flex items-center gap-1">
//                     <Star className="w-3 h-3 fill-yellow-700" />
//                     Featured
//                   </Badge>
//                 )}
//                 <div className="flex items-start justify-between mb-3">
//                   <h3 className="text-lg text-[#333333] flex-1 font-semibold">{event.title}</h3>
//                   <Badge className="bg-[#6F8E98]/10 text-[#204B62] font-semibold">
//                     {event.category}
//                   </Badge>
//                 </div>
//                 <p className="text-sm text-[#666666] mb-4">{event.description}</p>
//                 <div className="space-y-2 mb-4 text-sm text-[#666666]">
//                   <div className="flex items-center gap-2">
//                     <Calendar className="w-4 h-4 text-[#204B62]" />
//                     <span>{event.date}</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <Clock className="w-4 h-4 text-[#204B62]" />
//                     <span>{event.time}</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <MapPin className="w-4 h-4 text-[#204B62]" />
//                     <span>{event.location}</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <Users className="w-4 h-4 text-[#204B62]" />
//                     <span>{event.attendees} / {event.capacity} registered</span>
//                   </div>
//                 </div>

//                 <div className="border-t border-[#E0D5CC] pt-4 mb-4 text-sm text-[#666666]">
//                   <p className="mb-1">Speaker</p>
//                   <p className="text-[#333333] font-semibold">{event.speaker}</p>
//                 </div>

//                 <div className="flex gap-2">
//                   <Button className="flex-1 bg-gradient-to-r from-[#870A5A] to-[#441154] hover:from-[#441154] hover:to-[#870A5A] text-white font-semibold">
//                     Register
//                   </Button>
//                   <Button variant="outline" className="flex-1 border-[#441154] text-[#441154] hover:bg-[#441154] hover:text-white font-semibold">
//                     View Details
//                   </Button>
//                 </div>
//               </Card>
//             ))}
//           </div>
//         </TabsContent>

//         {/* Past Events */}
//         <TabsContent value="past" className="space-y-4">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {filterEvents("past").map((event) => (
//               <Card key={event.id} className="p-6 bg-white rounded-2xl opacity-75 cursor-default">
//                 <Badge className="bg-gray-100 text-gray-700 mb-3 font-semibold">Past Event</Badge>
//                 <h3 className="text-lg text-[#333333] mb-2 font-semibold">{event.title}</h3>
//                 <p className="text-sm text-[#666666] mb-4">{event.description}</p>
//                 <div className="space-y-2 text-sm text-[#666666]">
//                   <div className="flex items-center gap-2">
//                     <Calendar className="w-4 h-4 text-[#666666]" />
//                     <span>{event.date}</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <MapPin className="w-4 h-4 text-[#666666]" />
//                     <span>{event.location}</span>
//                   </div>
//                 </div>
//               </Card>
//             ))}
//           </div>
//         </TabsContent>

//         {/* All Events */}
//         <TabsContent value="all" className="space-y-4">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {events.map((event) => (
//               <Card
//                 key={event.id}
//                 className={`p-6 rounded-2xl shadow-md transition-shadow ${
//                   event.status === "past" ? "bg-white opacity-75 cursor-default" : "bg-white hover:shadow-lg"
//                 }`}
//               >
//                 <div className="flex items-start gap-2 mb-3">
//                   {event.featured && (
//                     <Badge className="bg-yellow-100 text-yellow-700 flex items-center gap-1 font-semibold">
//                       <Star className="w-3 h-3 fill-yellow-700" />
//                       Featured
//                     </Badge>
//                   )}
//                   <Badge
//                     className={`${
//                       event.status === "upcoming" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
//                     } font-semibold`}
//                   >
//                     {event.status}
//                   </Badge>
//                 </div>
//                 <h3 className="text-lg text-[#333333] mb-2 font-semibold">{event.title}</h3>
//                 <p className="text-sm text-[#666666]">{event.description}</p>
//               </Card>
//             ))}
//           </div>
//         </TabsContent>
//       </Tabs>
//     </div>
//   );
// }
// Events.tsx

import { useState } from 'react';
import { Plus, Calendar, Users, MapPin, Clock, Star, Loader2, Sparkles } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { useEvents } from '../../hooks/useEvents';
import { EventFormDialog } from './components/EventFormDialog';
import { EventViewDialog } from './components/EventViewDialog';
import { Event, CreateEventInput, UpdateEventInput } from '../../types/event';

export function Events() {
  const { profile } = useAuth();
  const {
    events,
    loading,
    error,
    createEvent,
    updateEvent,
    deleteEvent,
    registerForEvent,
    cancelRegistration,
    isRegistered,
  } = useEvents();

  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create');

  const canManageEvents = profile?.role === 'admin' || profile?.role === 'teacher';

  // Filter events by status
  const filterEvents = (status: string) => {
    if (status === 'all') return events;
    return events.filter((event) => event.status === status);
  };

  // Get featured event (first upcoming featured event)
  const featuredEvent = events.find((e) => e.featured && e.status === 'upcoming');

  // Handle create event
  const handleCreateEvent = () => {
    setSelectedEvent(null);
    setFormMode('create');
    setFormDialogOpen(true);
  };

  // Handle edit event
  const handleEditEvent = (event: Event) => {
    setSelectedEvent(event);
    setFormMode('edit');
    setViewDialogOpen(false);
    setFormDialogOpen(true);
  };

  // Handle view event
  const handleViewEvent = (event: Event) => {
    setSelectedEvent(event);
    setViewDialogOpen(true);
  };

  // Handle form submit
  const handleFormSubmit = async (data: CreateEventInput | UpdateEventInput) => {
    if (formMode === 'create') {
      await createEvent(data as CreateEventInput);
    } else if (selectedEvent) {
      await updateEvent(selectedEvent.id, data as UpdateEventInput);
    }
  };

  // Handle delete
  const handleDeleteEvent = async () => {
    if (!selectedEvent) return;

    if (confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
      await deleteEvent(selectedEvent.id);
      setViewDialogOpen(false);
      setSelectedEvent(null);
    }
  };

  // Handle register
  const handleRegister = async () => {
    if (!selectedEvent) return;
    await registerForEvent(selectedEvent.id);
  };

  // Handle cancel registration
  const handleCancelRegistration = async () => {
    if (!selectedEvent) return;

    if (confirm('Are you sure you want to cancel your registration?')) {
      await cancelRegistration(selectedEvent.id);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[var(--color-pure-white)]">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-[#00843D] mx-auto" />
          <p className="text-[#666666]">Loading events...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 bg-[var(--color-pure-white)] min-h-screen">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-[#333333] mb-2">Events & Activities</h1>
          <p className="text-[#666666]">Islamic events, workshops, and seminars</p>
        </div>
        {canManageEvents && (
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={handleCreateEvent}
              className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Event
            </Button>
          </motion.div>
        )}
      </motion.div>

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-red-50/80 backdrop-blur border border-red-200 text-red-700 px-4 py-3 rounded-xl"
        >
          {error}
        </motion.div>
      )}

      {/* Featured Event */}
      {featuredEvent && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card
            className="p-8 bg-gradient-to-br from-[#00843D] to-[#00662F] text-white rounded-2xl relative overflow-hidden shadow-2xl cursor-pointer hover:shadow-3xl transition-all hover:scale-[1.02]"
            onClick={() => handleViewEvent(featuredEvent)}
          >
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10">
              <Badge className="bg-white/20 backdrop-blur-sm text-white mb-4 inline-flex items-center gap-1">
                <Star className="w-3 h-3 fill-white" />
                Featured Event
              </Badge>
              <h2 className="text-3xl mb-3 font-bold">{featuredEvent.title}</h2>
              <p className="text-white/90 mb-6 max-w-2xl leading-relaxed">
                {featuredEvent.description}
              </p>
              <div className="flex flex-wrap gap-6 mb-6 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>{featuredEvent.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>{featuredEvent.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  <span>{featuredEvent.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  <span>
                    {featuredEvent.attendees} / {featuredEvent.capacity} registered
                  </span>
                </div>
              </div>
              <Button className="bg-white text-[#00843D] hover:bg-white/90 font-semibold px-6 py-2 rounded-lg shadow-md hover:shadow-lg transition-all">
                {isRegistered(featuredEvent.id) ? 'View Details' : 'Register Now'}
              </Button>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Tabs */}
      <Tabs defaultValue="upcoming" className="space-y-6">
        <TabsList className="bg-white/40 backdrop-blur-xl border border-white/20 rounded-xl shadow-lg p-1">
          <TabsTrigger
            value="upcoming"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00843D] to-[#00662F] data-[state=active]:text-white rounded-lg transition-all"
          >
            Upcoming ({filterEvents('upcoming').length})
          </TabsTrigger>
          <TabsTrigger
            value="past"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00843D] to-[#00662F] data-[state=active]:text-white rounded-lg transition-all"
          >
            Past ({filterEvents('past').length})
          </TabsTrigger>
          <TabsTrigger
            value="all"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00843D] to-[#00662F] data-[state=active]:text-white rounded-lg transition-all"
          >
            All ({events.length})
          </TabsTrigger>
        </TabsList>

        {/* Upcoming Events */}
        <TabsContent value="upcoming" className="space-y-4">
          {filterEvents('upcoming').length === 0 ? (
            <Card className="p-12 text-center bg-white/60 backdrop-blur border border-white/40 rounded-2xl">
              <Sparkles className="w-12 h-12 mx-auto text-[#00843D] mb-4" />
              <p className="text-[#666666]">No upcoming events at the moment.</p>
              <p className="text-sm text-[#888888] mt-2">Check back soon for new events!</p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filterEvents('upcoming').map((event) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card
                    className="p-6 bg-white/60 backdrop-blur border border-white/40 rounded-2xl shadow-md hover:shadow-xl transition-all cursor-pointer"
                    onClick={() => handleViewEvent(event)}
                  >
                    {event.featured && (
                      <Badge className="bg-yellow-100 text-yellow-700 mb-3 inline-flex items-center gap-1">
                        <Star className="w-3 h-3 fill-yellow-700" />
                        Featured
                      </Badge>
                    )}
                    <div className="flex items-start justify-between mb-3 gap-3">
                      <h3 className="text-lg text-[#333333] flex-1 font-semibold">
                        {event.title}
                      </h3>
                      <Badge className="bg-[#00843D]/10 text-[#00843D] border border-[#00843D]/20">
                        {event.category}
                      </Badge>
                    </div>
                    <p className="text-sm text-[#555555] mb-4 line-clamp-2 leading-relaxed">
                      {event.description}
                    </p>
                    <div className="space-y-2 mb-4 text-sm text-[#666666]">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#00843D]" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#00843D]" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#00843D]" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-[#00843D]" />
                        <span>
                          {event.attendees} / {event.capacity} registered
                        </span>
                      </div>
                    </div>

                    <div className="border-t border-white/40 pt-4 mb-4 text-sm">
                      <p className="text-[#666666] mb-1">Speaker</p>
                      <p className="text-[#333333] font-semibold">{event.speaker}</p>
                    </div>

                    {isRegistered(event.id) && (
                      <Badge className="w-full bg-green-100 text-green-700 justify-center py-2 border border-green-200">
                        ✓ You're Registered
                      </Badge>
                    )}
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Past Events */}
        <TabsContent value="past" className="space-y-4">
          {filterEvents('past').length === 0 ? (
            <Card className="p-12 text-center bg-white/60 backdrop-blur border border-white/40 rounded-2xl">
              <Calendar className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-[#666666]">No past events to display.</p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filterEvents('past').map((event) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card
                    className="p-6 bg-white/40 backdrop-blur border border-white/30 rounded-2xl opacity-75 cursor-pointer hover:opacity-90 transition-all"
                    onClick={() => handleViewEvent(event)}
                  >
                    <Badge className="bg-gray-100 text-gray-700 mb-3">Past Event</Badge>
                    <h3 className="text-lg text-[#333333] mb-2 font-semibold">{event.title}</h3>
                    <p className="text-sm text-[#666666] mb-4 line-clamp-2">
                      {event.description}
                    </p>
                    <div className="space-y-2 text-sm text-[#666666]">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-500" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </TabsContent>

        {/* All Events */}
        <TabsContent value="all" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map((event) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <Card
                  className={`p-6 rounded-2xl shadow-md transition-all cursor-pointer border ${event.status === 'past'
                      ? 'bg-white/40 backdrop-blur border-white/30 opacity-75 hover:opacity-90'
                      : 'bg-white/60 backdrop-blur border-white/40 hover:shadow-xl'
                    }`}
                  onClick={() => handleViewEvent(event)}
                >
                  <div className="flex items-start gap-2 mb-3 flex-wrap">
                    {event.featured && (
                      <Badge className="bg-yellow-100 text-yellow-700 flex items-center gap-1">
                        <Star className="w-3 h-3 fill-yellow-700" />
                        Featured
                      </Badge>
                    )}
                    <Badge
                      className={`${event.status === 'upcoming'
                          ? 'bg-green-100 text-green-700 border-green-200'
                          : event.status === 'past'
                            ? 'bg-gray-100 text-gray-700'
                            : 'bg-red-100 text-red-700 border-red-200'
                        } capitalize`}
                    >
                      {event.status}
                    </Badge>
                    {isRegistered(event.id) && event.status === 'upcoming' && (
                      <Badge className="bg-blue-100 text-blue-700 border-blue-200">
                        Registered
                      </Badge>
                    )}
                  </div>
                  <h3 className="text-lg text-[#333333] mb-2 font-semibold">{event.title}</h3>
                  <p className="text-sm text-[#555555] line-clamp-2">{event.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Dialogs */}
      <EventFormDialog
        isOpen={formDialogOpen}
        onClose={() => setFormDialogOpen(false)}
        onSubmit={handleFormSubmit}
        event={selectedEvent}
        mode={formMode}
      />

      <EventViewDialog
        isOpen={viewDialogOpen}
        onClose={() => setViewDialogOpen(false)}
        event={selectedEvent}
        isRegistered={selectedEvent ? isRegistered(selectedEvent.id) : false}
        onRegister={handleRegister}
        onCancelRegistration={handleCancelRegistration}
        canEdit={canManageEvents}
        onEdit={() => selectedEvent && handleEditEvent(selectedEvent)}
        onDelete={handleDeleteEvent}
      />
    </div>
  );
}
