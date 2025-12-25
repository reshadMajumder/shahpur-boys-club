import { Target, Eye, Users, Sparkles } from "lucide-react";
import type { Language } from "@/pages/Index";

const componentText = {
  bn: {
    whoWeAre: "আমরা কারা",
    sectionTitle: "আমাদের ক্লাব সম্পর্কে",
    sectionDescription: "গ্রামের তরুণদের দ্বারা প্রতিষ্ঠিত, আমরা একটি অভিন্ন দৃষ্টিভঙ্গি নিয়ে একত্রিত হয়েছি: খেলাধুলা, সমাজসেবা এবং অর্থবহ অনুষ্ঠানের মাধ্যমে সমাজে অবদান রাখার একটি প্ল্যাটফর্ম তৈরি করা।",
    ourMission: "আমাদের লক্ষ্য",
    ourMissionDesc: "খেলাধুলা, স্বেচ্ছাসেবা এবং সামাজিক কাজের মাধ্যমে গ্রামের তরুণদের ঐক্যবদ্ধ করা এবং ইতিবাচক পরিবর্তন আনা।",
    ourVision: "আমাদের দৃষ্টিভঙ্গি",
    ourVisionDesc: "একটি প্রাণবন্ত, সক্রিয় এবং সংযুক্ত গ্রাম যেখানে তরুণরা সবার কল্যাণে কাজ করে।",
    ourTeam: "আমাদের দল",
    ourTeamDesc: "উৎসাহী তরুণদের একটি বৈচিত্র্যময় দল যারা সমাজকে শক্তিশালী এবং ঐক্যবদ্ধ করতে প্রতিশ্রুতিবদ্ধ।",
    ourImpact: "আমাদের প্রভাব",
    ourImpactDesc: "ক্রীড়া প্রতিযোগিতা থেকে গ্রাম পরিষ্কার অভিযান পর্যন্ত, আমরা সক্রিয়ভাবে সমাজের ভবিষ্যৎ গড়ছি।",
    ourStory: "আমাদের গল্প",
    storyPara1: "সবকিছু শুরু হয়েছিল কিছু বন্ধুদের দ্বারা যারা আমাদের গ্রামের জন্য আরও কিছু করতে চেয়েছিল। আমরা লক্ষ্য করেছি যে আমাদের বড়রা কঠোর পরিশ্রম করলেও, তরুণদের অর্থবহ অবদান রাখার সম্ভাবনা অব্যবহৃত ছিল।",
    storyPara2: "আমরা সপ্তাহান্তে ক্রিকেট ম্যাচ আয়োজন করে শুরু করি, যা শীঘ্রই পূর্ণ টুর্নামেন্টে পরিণত হয়। তারপর এলো ফুটবল, তারপর আমাদের প্রথম পরিচ্ছন্নতা অভিযান। প্রতিক্রিয়া অভূতপূর্ব ছিল।",
    storyPara3: "আজ, আমরা ৫০+ সক্রিয় সদস্য সহ একটি নিবন্ধিত ক্লাব, নিয়মিত ক্রীড়া অনুষ্ঠান আয়োজন করি, গ্রাম উন্নয়ন কার্যক্রমে অংশগ্রহণ করি এবং সাংস্কৃতিক অনুষ্ঠান পরিচালনা করি।",
    timeline: [
      { year: "২০২০", event: "ক্লাব প্রতিষ্ঠা", desc: "১০ জন সদস্য নিয়ে শুরু" },
      { year: "২০২১", event: "প্রথম টুর্নামেন্ট", desc: "৮টি দল নিয়ে ক্রিকেট চ্যাম্পিয়নশিপ" },
      { year: "২০২২", event: "সমাজসেবা শুরু", desc: "স্বেচ্ছাসেবা কর্মসূচি চালু" },
      { year: "২০২৩", event: "শক্তিশালী বৃদ্ধি", desc: "৫০+ সদস্য, ২০+ বার্ষিক অনুষ্ঠান" },
    ]
  },
  en: {
    whoWeAre: "WHO WE ARE",
    sectionTitle: "About Our Club",
    sectionDescription: "Founded by the youth of the village, we came together with a common vision: to create a platform for contributing to the community through sports, social service, and meaningful events.",
    ourMission: "Our Mission",
    ourMissionDesc: "To unite the village youth through sports, volunteering, and social work, bringing about positive change.",
    ourVision: "Our Vision",
    ourVisionDesc: "A vibrant, active, and connected village where the youth work for the well-being of all.",
    ourTeam: "Our Team",
    ourTeamDesc: "A diverse group of enthusiastic young individuals committed to strengthening and uniting the community.",
    ourImpact: "Our Impact",
    ourImpactDesc: "From sports tournaments to village clean-up drives, we are actively shaping the future of our community.",
    ourStory: "Our Story",
    storyPara1: "It all started with a few friends who wanted to do more for our village. We noticed that while our elders worked hard, the potential for young people to contribute meaningfully was untapped.",
    storyPara2: "We began by organizing weekend cricket matches, which soon grew into full-fledged tournaments. Then came football, followed by our first clean-up drive. The response was overwhelming.",
    storyPara3: "Today, we are a registered club with 50+ active members, regularly organizing sports events, participating in village development activities, and conducting cultural programs.",
    timeline: [
      { year: "2020", event: "Club Founded", desc: "Started with 10 members" },
      { year: "2021", event: "First Tournament", desc: "Cricket championship with 8 teams" },
      { year: "2022", event: "Community Service Launch", desc: "Introduced volunteering programs" },
      { year: "2023", event: "Strong Growth", desc: "50+ members, 20+ annual events" },
    ]
  }
};

const values = [
  { icon: Target, titleKey: "ourMission", descriptionKey: "ourMissionDesc" },
  { icon: Eye, titleKey: "ourVision", descriptionKey: "ourVisionDesc" },
  { icon: Users, titleKey: "ourTeam", descriptionKey: "ourTeamDesc" },
  { icon: Sparkles, titleKey: "ourImpact", descriptionKey: "ourImpactDesc" },
];

interface AboutSectionProps {
  language: Language;
}

export function AboutSection({ language }: AboutSectionProps) {
  const text = componentText[language];

  return (
    <section id="about" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary text-primary-foreground font-semibold text-sm shadow-sharp-sm mb-4">
            {text.whoWeAre}
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6 font-bold">
            {text.sectionTitle}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {text.sectionDescription}
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <div
              key={text[value.titleKey]}
              className={`bg-background border-2 border-foreground p-6 shadow-sharp card-hover ${
                index % 2 === 0 ? "animate-slide-in-left" : "animate-slide-in-right"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 gradient-primary flex items-center justify-center mb-4 shadow-sharp-sm">
                <value.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl mb-3 font-bold">{text[value.titleKey]}</h3>
              <p className="text-muted-foreground">{text[value.descriptionKey]}</p>
            </div>
          ))}
        </div>

        {/* Story Section */}
        <div className="mt-20 grid lg:grid-cols-2 gap-12 items-center">
          <div className="border-4 border-foreground shadow-sharp bg-background p-8">
            <h3 className="font-display text-3xl mb-6 font-bold">{text.ourStory}</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>{text.storyPara1}</p>
              <p>{text.storyPara2}</p>
              <p>{text.storyPara3}</p>
            </div>
          </div>

          <div className="space-y-6">
            {text.timeline.map((item, index) => (
              <div
                key={item.year}
                className="flex gap-4 items-start animate-fade-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="w-20 h-20 gradient-gold flex items-center justify-center border-2 border-foreground shadow-sharp-sm shrink-0">
                  <span className="font-display text-xl font-bold">{item.year}</span>
                </div>
                <div>
                  <h4 className="font-display text-lg font-bold">{item.event}</h4>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
