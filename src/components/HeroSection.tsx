import { ArrowRight, Calendar, Trophy, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Language } from "@/pages/Index";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useRef } from "react";
import Autoplay from "embla-carousel-autoplay";

const componentText = {
  bn: {
    initiative: "গ্রামীণ যুব উদ্যোগ",
    title1: "একসাথে গড়ি",
    title2: "শক্তিশালী",
    title3: "সমাজ",
    description: "আমরা গ্রামের তরুণরা, একত্রিত হয়ে খেলাধুলা, স্বেচ্ছাসেবা এবং সামাজিক অনুষ্ঠান আয়োজন করি। একসাথে আমরা আমাদের গ্রামকে আরও সুন্দর করে তুলছি।",
    joinButton: "যোগ দিন",
    viewEventsButton: "অনুষ্ঠান দেখুন",
    membersStat: "সদস্য",
    eventsStat: "বার্ষিক অনুষ্ঠান",
    volunteerHoursStat: "সেবা ঘণ্টা",
    visualText1: "ঐক্যই",
    visualText2: "শক্তি",
    marqueeText: "ক্রিকেট • ফুটবল • স্বেচ্ছাসেবা • সামাজিক অনুষ্ঠান • তরুণদের শক্তি",
  },
  en: {
    initiative: "VILLAGE YOUTH INITIATIVE",
    title1: "BUILDING A",
    title2: "STRONGER",
    title3: "COMMUNITY",
    description: "We are the youth of our village, united to organize sports, volunteer activities, and community events. Together, we're making our village a better place.",
    joinButton: "JOIN US",
    viewEventsButton: "VIEW EVENTS",
    membersStat: "Members",
    eventsStat: "Annual Events",
    volunteerHoursStat: "Volunteer Hours",
    visualText1: "UNITY IN",
    visualText2: "ACTION",
    marqueeText: "CRICKET • FOOTBALL • VOLUNTEERING • COMMUNITY EVENTS • YOUTH POWER",
  }
};

const carouselImages = [
  "https://images.pexels.com/photos/34433029/pexels-photo-34433029.jpeg",
  "https://images.pexels.com/photos/8813564/pexels-photo-8813564.jpeg",
  "https://images.pexels.com/photos/35307939/pexels-photo-35307939.jpeg",
];

interface HeroSectionProps {
  language: Language;
}

export function HeroSection({ language }: HeroSectionProps) {
  const text = componentText[language];
  const plugin = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  );

  return (
    <section id="home" className="min-h-screen pt-16 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-20 left-10 w-40 h-40 border-4 border-foreground rotate-12" />
        <div className="absolute top-40 right-20 w-32 h-32 border-4 border-foreground -rotate-6" />
        <div className="absolute bottom-40 left-1/4 w-24 h-24 border-4 border-foreground rotate-45" />
        <div className="absolute bottom-20 right-1/3 w-36 h-36 border-4 border-foreground -rotate-12" />
      </div>

      <div className="container mx-auto px-4 py-20 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="animate-fade-up">
              <span className="inline-block px-4 py-2 bg-secondary text-secondary-foreground font-semibold text-sm shadow-sharp-sm">
                {text.initiative}
              </span>
            </div>
            
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl leading-normal animate-fade-up-delay-1">
              {text.title1}<br />
              <span className="text-gradient-primary">{text.title2}</span><br />
              {text.title3}
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg animate-fade-up-delay-2">
              {text.description}
            </p>

            <div className="flex flex-wrap gap-4 animate-fade-up-delay-3">
              <Button variant="hero" size="xl" asChild>
                <a href="#register">
                  {text.joinButton} <ArrowRight className="w-5 h-5" />
                </a>
              </Button>
              <Button variant="hero-outline" size="xl" asChild>
                <a href="#events">{text.viewEventsButton}</a>
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 animate-fade-up-delay-3">
              <div className="border-2 border-foreground p-4 shadow-sharp-sm hover-lift bg-background">
                <Trophy className="w-6 h-6 text-primary mb-2" />
                <p className="font-display text-3xl font-bold">50+</p>
                <p className="text-sm text-muted-foreground">{text.membersStat}</p>
              </div>
              <div className="border-2 border-foreground p-4 shadow-sharp-sm hover-lift bg-background">
                <Calendar className="w-6 h-6 text-primary mb-2" />
                <p className="font-display text-3xl font-bold">20+</p>
                <p className="text-sm text-muted-foreground">{text.eventsStat}</p>
              </div>
              <div className="border-2 border-foreground p-4 shadow-sharp-sm hover-lift bg-background">
                <Heart className="w-6 h-6 text-primary mb-2" />
                <p className="font-display text-3xl font-bold">100+</p>
                <p className="text-sm text-muted-foreground">{text.volunteerHoursStat}</p>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Visual */}
          <div className="relative animate-slide-in-right">
            <Carousel
              plugins={[plugin.current]}
              className="w-full aspect-square border-4 border-foreground shadow-sharp bg-muted overflow-hidden"
              onMouseEnter={plugin.current.stop}
              onMouseLeave={plugin.current.reset}
            >
              <CarouselContent>
                {carouselImages.map((src, index) => (
                  <CarouselItem key={index}>
                    <div className="w-full h-full">
                      <img src={src} alt={`Community Image ${index + 1}`} className="w-full h-full object-cover" />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <p className="font-display text-3xl md:text-4xl mb-4">{text.visualText1}</p>
                  <p className="font-display text-5xl md:text-6xl font-bold">{text.visualText2}</p>
                </div>
              </div>
              <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2" />
              <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2" />
            </Carousel>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 gradient-gold border-4 border-foreground shadow-sharp -z-10" />
          </div>
        </div>
      </div>

      {/* Scrolling Marquee */}
      <div className="absolute bottom-0 left-0 right-0 border-y-2 border-foreground bg-primary text-primary-foreground overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap py-3">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="mx-8 font-display text-xl font-semibold">
              {text.marqueeText}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
