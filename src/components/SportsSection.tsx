import { Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Language } from "@/pages/Index";

const componentText = {
  bn: {
    stayActive: "সক্রিয় থাকুন",
    sectionTitle: "আমাদের খেলাধুলা",
    sectionDescription: "ক্রিকেট থেকে ফুটবল, আমরা নিয়মিত ক্রীড়া কার্যক্রম আয়োজন করি যা আমাদের তরুণদের সক্রিয়, সুস্থ এবং সংযুক্ত রাখে।",
    sports: [
      {
        name: "ক্রিকেট",
        description: "আমাদের সবচেয়ে জনপ্রিয় খেলা। সাপ্তাহিক ম্যাচ এবং প্রতিবেশী গ্রামের দলগুলোর সাথে বার্ষিক টুর্নামেন্ট।",
        schedule: "প্রতি শনি ও রবিবার",
        location: "গ্রামের মাঠ",
        image: "🏏",
        stats: { matches: "১২০+", players: "৪০+", tournaments: "৪" },
      },
      {
        name: "ফুটবল",
        description: "সন্ধ্যার ফুটবল সেশন যা সব স্তরের খেলোয়াড়দের বন্ধুত্বপূর্ণ ম্যাচ এবং প্রশিক্ষণের জন্য একত্রিত করে।",
        schedule: "প্রতি বুধ ও শুক্রবার",
        location: "কমিউনিটি মাঠ",
        image: "⚽",
        stats: { matches: "৮০+", players: "৩৫+", tournaments: "২" },
      },
    ],
    statLabels: { matches: "ম্যাচ", players: "খেলোয়াড়", tournaments: "টুর্নামেন্ট" },
    volunteeringTitle: "সমাজসেবা",
    volunteeringSubtitle: "গ্রাম স্বেচ্ছাসেবা",
    volunteeringDescription: "খেলাধুলার বাইরে, আমরা গ্রাম উন্নয়ন কার্যক্রমে সক্রিয়ভাবে অংশগ্রহণ করি। পরিচ্ছন্নতা অভিযান থেকে সামাজিক অনুষ্ঠানে সহায়তা, আমাদের সদস্যরা সবসময় প্রস্তুত।",
    volunteeringActivities: [
      "মাসিক গ্রাম পরিচ্ছন্নতা অভিযান",
      "বৃক্ষরোপণ কর্মসূচি",
      "উৎসবে বয়স্কদের সহায়তা",
      "রক্তদান শিবির",
      "শিশুদের শিক্ষা সহায়তা",
    ],
    joinButton: "স্বেচ্ছাসেবক দলে যোগ দিন",
    volunteerStatValue: "১০০+",
    volunteerStatLabel: "সেবা ঘণ্টা",
    volunteerStatMeta: "শুধু এই বছরেই",
  },
  en: {
    stayActive: "STAY ACTIVE",
    sectionTitle: "Our Sports",
    sectionDescription: "From cricket to football, we organize regular sports activities that keep our youth active, healthy, and connected.",
    sports: [
      {
        name: "Cricket",
        description: "Our most popular sport. Weekly matches and annual tournaments with teams from neighboring villages.",
        schedule: "Every Sat & Sun",
        location: "Village Ground",
        image: "🏏",
        stats: { matches: "120+", players: "40+", tournaments: "4" },
      },
      {
        name: "Football",
        description: "Evening football sessions that bring together players of all levels for friendly matches and training.",
        schedule: "Every Wed & Fri",
        location: "Community Field",
        image: "⚽",
        stats: { matches: "80+", players: "35+", tournaments: "2" },
      },
    ],
    statLabels: { matches: "Matches", players: "Players", tournaments: "Tournaments" },
    volunteeringTitle: "COMMUNITY SERVICE",
    volunteeringSubtitle: "Village Volunteering",
    volunteeringDescription: "Beyond sports, we actively participate in village development activities. From cleanliness drives to assisting in social functions, our members are always ready.",
    volunteeringActivities: [
      "Monthly village clean-up drives",
      "Tree plantation programs",
      "Assisting elders during festivals",
      "Blood donation camps",
      "Educational support for children",
    ],
    joinButton: "Join the Volunteer Team",
    volunteerStatValue: "100+",
    volunteerStatLabel: "Service Hours",
    volunteerStatMeta: "This year alone",
  },
};

interface SportsSectionProps {
  language: Language;
}

export function SportsSection({ language }: SportsSectionProps) {
  const text = componentText[language];

  return (
    <section id="sports" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-secondary text-secondary-foreground font-semibold text-sm shadow-sharp-sm mb-4">
            {text.stayActive}
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6 font-bold">
            {text.sectionTitle}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {text.sectionDescription}
          </p>
        </div>

        {/* Sports Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {text.sports.map((sport, index) => (
            <div
              key={sport.name}
              className="border-4 border-foreground shadow-sharp bg-background card-hover overflow-hidden animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Sport Header */}
              <div className="gradient-primary p-6 flex items-center justify-between">
                <h3 className="font-display text-3xl text-primary-foreground font-bold">{sport.name}</h3>
                <span className="text-5xl">{sport.image}</span>
              </div>

              {/* Sport Content */}
              <div className="p-6 space-y-4">
                <p className="text-muted-foreground">{sport.description}</p>

                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2">
                    <Circle className="w-3 h-3 fill-primary text-primary" />
                    <span className="text-sm font-medium">{sport.schedule}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Circle className="w-3 h-3 fill-secondary text-secondary" />
                    <span className="text-sm font-medium">{sport.location}</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t-2 border-border">
                  <div className="text-center">
                    <p className="font-display text-2xl text-primary font-bold">{sport.stats.matches}</p>
                    <p className="text-xs text-muted-foreground">{text.statLabels.matches}</p>
                  </div>
                  <div className="text-center border-x-2 border-border">
                    <p className="font-display text-2xl text-primary font-bold">{sport.stats.players}</p>
                    <p className="text-xs text-muted-foreground">{text.statLabels.players}</p>
                  </div>
                  <div className="text-center">
                    <p className="font-display text-2xl text-primary font-bold">{sport.stats.tournaments}</p>
                    <p className="text-xs text-muted-foreground">{text.statLabels.tournaments}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Volunteering Section */}
        <div className="mt-20 border-4 border-foreground shadow-sharp bg-muted">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 lg:p-12">
              <span className="inline-block px-4 py-2 bg-primary text-primary-foreground font-semibold text-sm shadow-sharp-sm mb-4">
                {text.volunteeringTitle}
              </span>
              <h3 className="font-display text-3xl md:text-4xl mb-6 font-bold">{text.volunteeringSubtitle}</h3>
              <p className="text-muted-foreground mb-6">
                {text.volunteeringDescription}
              </p>
              
              <ul className="space-y-3 mb-8">
                {text.volunteeringActivities.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-6 h-6 gradient-gold flex items-center justify-center">
                      <span className="text-xs font-bold">✓</span>
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Button variant="default" size="lg" asChild>
                <a href="#register">{text.joinButton}</a>
              </Button>
            </div>

            <div className="gradient-primary flex items-center justify-center p-12">
              <div className="text-center text-primary-foreground">
                <p className="font-display text-6xl md:text-7xl font-bold">{text.volunteerStatValue}</p>
                <p className="font-display text-xl font-semibold">{text.volunteerStatLabel}</p>
                <p className="text-primary-foreground/80 mt-2">{text.volunteerStatMeta}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
