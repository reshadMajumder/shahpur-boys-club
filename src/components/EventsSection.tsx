import { Calendar, MapPin, Clock, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Language } from "@/pages/Index";

const componentText = {
  bn: {
    whatsHappening: "কী হচ্ছে",
    sectionTitle: "অনুষ্ঠান ও কার্যক্রম",
    sectionDescription: "আমাদের আসন্ন অনুষ্ঠান এবং কার্যক্রম সম্পর্কে আপডেট থাকুন। প্রতিটি উপলক্ষকে স্মরণীয় এবং প্রভাবশালী করতে আমাদের সাথে যোগ দিন।",
    featuredEvent: "বিশেষ অনুষ্ঠান",
    registerNow: "এখনই নিবন্ধন করুন",
    learnMore: "বিস্তারিত জানুন",
    viewDetails: "বিস্তারিত দেখুন",
    dateLabel: "তারিখ",
    timeLabel: "সময়",
    participantsLabel: "অংশগ্রহণকারী",
    pastEventsTitle: "বিগত অনুষ্ঠান",
    participantsSuffix: "অংশগ্রহণকারী",
    upcomingEvents: [
      {
        id: 1,
        title: "বার্ষিক ক্রিকেট টুর্নামেন্ট ২০২৪",
        date: "১৫-২০ জানুয়ারি, ২০২৪",
        time: "সকাল ৯টা থেকে",
        location: "গ্রামের মাঠ",
        description: "বছরের সবচেয়ে বড় ক্রিকেট টুর্নামেন্ট। ৬টি গ্রামের দল চ্যাম্পিয়নশিপ ট্রফির জন্য প্রতিদ্বন্দ্বিতা করবে।",
        participants: 120,
        status: "নিবন্ধন চলছে",
        featured: true,
      },
      {
        id: 2,
        title: "প্রজাতন্ত্র দিবস উদযাপন",
        date: "২৬ জানুয়ারি, ২০২৪",
        time: "সকাল ৭:৩০",
        location: "গ্রাম চত্বর",
        description: "পতাকা উত্তোলন অনুষ্ঠান, সাংস্কৃতিক অনুষ্ঠান, ক্রীড়া প্রতিযোগিতা এবং সামাজিক ভোজ।",
        participants: 200,
        status: "আসন্ন",
        featured: false,
      },
      {
        id: 3,
        title: "গ্রাম পরিচ্ছন্নতা অভিযান",
        date: "৫ ফেব্রুয়ারি, ২০২৪",
        time: "সকাল ৬টা - ১০টা",
        location: "সমগ্র গ্রাম",
        description: "মাসিক পরিচ্ছন্নতা অভিযান যা সকল প্রধান রাস্তা, জনস্থান এবং জলাশয় কভার করে।",
        participants: 50,
        status: "নিবন্ধন চলছে",
        featured: false,
      },
      {
        id: 4,
        title: "যুব ফুটবল লিগ",
        date: "১০-২৫ ফেব্রুয়ারি, ২০২৪",
        time: "বিকাল ৪টা থেকে",
        location: "কমিউনিটি মাঠ",
        description: "আন্তঃগ্রাম ফুটবল লিগ নকআউট রাউন্ড এবং বিজয়ীদের জন্য উত্তেজনাপূর্ণ পুরস্কার সহ।",
        participants: 80,
        status: "শীঘ্রই আসছে",
        featured: false,
      },
    ],
    pastEvents: [
      { name: "দীপাবলি সাংস্কৃতিক রাত", date: "নভেম্বর ২০২৩", participants: 300 },
      { name: "ক্রিকেট প্রিমিয়ার লিগ", date: "অক্টোবর ২০২৩", participants: 150 },
      { name: "বৃক্ষরোপণ অভিযান", date: "সেপ্টেম্বর ২০২৩", participants: 75 },
      { name: "স্বাধীনতা দিবস উদযাপন", date: "আগস্ট ২০২৩", participants: 250 },
    ],
  },
  en: {
    whatsHappening: "WHAT'S HAPPENING",
    sectionTitle: "Events & Activities",
    sectionDescription: "Stay updated on our upcoming events and activities. Join us in making every occasion memorable and impactful.",
    featuredEvent: "FEATURED EVENT",
    registerNow: "Register Now",
    learnMore: "Learn More",
    viewDetails: "View Details",
    dateLabel: "Date",
    timeLabel: "Time",
    participantsLabel: "Participants",
    pastEventsTitle: "Past Events",
    participantsSuffix: "Participants",
    upcomingEvents: [
      {
        id: 1,
        title: "Annual Cricket Tournament 2024",
        date: "15-20 January, 2024",
        time: "From 9:00 AM",
        location: "Village Ground",
        description: "The biggest cricket tournament of the year. Teams from 6 villages will compete for the championship trophy.",
        participants: 120,
        status: "Registration Open",
        featured: true,
      },
      {
        id: 2,
        title: "Republic Day Celebration",
        date: "26 January, 2024",
        time: "7:30 AM",
        location: "Village Square",
        description: "Flag hoisting ceremony, cultural programs, sports competitions, and a community feast.",
        participants: 200,
        status: "Upcoming",
        featured: false,
      },
      {
        id: 3,
        title: "Village Clean-Up Drive",
        date: "5 February, 2024",
        time: "6:00 AM - 10:00 AM",
        location: "Entire Village",
        description: "Monthly cleanliness drive covering all major roads, public spaces, and water bodies.",
        participants: 50,
        status: "Registration Open",
        featured: false,
      },
      {
        id: 4,
        title: "Youth Football League",
        date: "10-25 February, 2024",
        time: "From 4:00 PM",
        location: "Community Field",
        description: "Inter-village football league with knockout rounds and exciting prizes for the winners.",
        participants: 80,
        status: "Coming Soon",
        featured: false,
      },
    ],
    pastEvents: [
      { name: "Diwali Cultural Night", date: "November 2023", participants: 300 },
      { name: "Cricket Premier League", date: "October 2023", participants: 150 },
      { name: "Tree Plantation Drive", date: "September 2023", participants: 75 },
      { name: "Independence Day Celebration", date: "August 2023", participants: 250 },
    ],
  },
};

interface EventsSectionProps {
  language: Language;
}

export function EventsSection({ language }: EventsSectionProps) {
  const text = componentText[language];

  return (
    <section id="events" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary text-primary-foreground font-semibold text-sm shadow-sharp-sm mb-4">
            {text.whatsHappening}
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6 font-bold">
            {text.sectionTitle}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {text.sectionDescription}
          </p>
        </div>

        {/* Featured Event */}
        {text.upcomingEvents.filter(e => e.featured).map(event => (
          <div key={event.id} className="mb-12 border-4 border-foreground shadow-sharp bg-background animate-scale-in">
            <div className="grid lg:grid-cols-3">
              {/* Event Poster */}
              <div className="gradient-primary p-8 lg:p-12 flex flex-col justify-center text-primary-foreground">
                <span className="inline-block px-3 py-1 bg-secondary text-secondary-foreground text-sm font-semibold mb-4 w-fit shadow-sharp-sm">
                  {text.featuredEvent}
                </span>
                <h3 className="font-display text-3xl lg:text-4xl mb-4 font-bold">{event.title}</h3>
                <div className="flex flex-wrap gap-4 text-sm">
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {event.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {event.location}
                  </span>
                </div>
              </div>

              {/* Event Details */}
              <div className="lg:col-span-2 p-8 lg:p-12">
                <p className="text-lg text-muted-foreground mb-6">{event.description}</p>
                
                <div className="grid sm:grid-cols-3 gap-4 mb-8">
                  <div className="border-2 border-foreground p-4 text-center shadow-sharp-sm">
                    <Calendar className="w-6 h-6 mx-auto mb-2 text-primary" />
                    <p className="font-display text-lg font-bold">{event.date.split(',')[0]}</p>
                    <p className="text-sm text-muted-foreground">{text.dateLabel}</p>
                  </div>
                  <div className="border-2 border-foreground p-4 text-center shadow-sharp-sm">
                    <Clock className="w-6 h-6 mx-auto mb-2 text-primary" />
                    <p className="font-display text-lg font-bold">{event.time}</p>
                    <p className="text-sm text-muted-foreground">{text.timeLabel}</p>
                  </div>
                  <div className="border-2 border-foreground p-4 text-center shadow-sharp-sm">
                    <Users className="w-6 h-6 mx-auto mb-2 text-primary" />
                    <p className="font-display text-lg font-bold">{event.participants}+</p>
                    <p className="text-sm text-muted-foreground">{text.participantsLabel}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <Button variant="default" size="lg" asChild>
                    <a href="#register">
                      {text.registerNow} <ArrowRight className="w-5 h-5" />
                    </a>
                  </Button>
                  <Button variant="outline" size="lg">
                    {text.learnMore}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Other Upcoming Events */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {text.upcomingEvents.filter(e => !e.featured).map((event, index) => (
            <div
              key={event.id}
              className="border-2 border-foreground shadow-sharp bg-background card-hover animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 text-xs font-semibold ${
                    event.status === "Registration Open" || event.status === "নিবন্ধন চলছে"
                      ? "bg-primary text-primary-foreground" 
                      : "bg-muted text-muted-foreground"
                  }`}>
                    {event.status}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Users className="w-4 h-4" />
                    {event.participants}
                  </span>
                </div>
                
                <h3 className="font-display text-xl mb-3 font-bold">{event.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{event.description}</p>
                
                <div className="space-y-2 text-sm mb-4">
                  <p className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    {event.date}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" />
                    {event.time}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    {event.location}
                  </p>
                </div>

                <Button variant="outline" size="sm" className="w-full">
                  {text.viewDetails}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Past Events */}
        <div className="border-4 border-foreground shadow-sharp bg-background p-8">
          <h3 className="font-display text-2xl mb-6 font-bold">{text.pastEventsTitle}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {text.pastEvents.map((event) => (
              <div
                key={event.name}
                className="border-2 border-border p-4 hover:border-primary transition-colors"
              >
                <p className="font-display text-lg mb-1 font-bold">{event.name}</p>
                <p className="text-sm text-muted-foreground">{event.date}</p>
                <p className="text-sm text-primary font-medium">{event.participants} {text.participantsSuffix}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
