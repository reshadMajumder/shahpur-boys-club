
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SportsSection } from "@/components/SportsSection";
import { EventsSection } from "@/components/EventsSection";
import { AccountsSection } from "@/components/AccountsSection";
import { RegistrationSection } from "@/components/RegistrationSection";
import { EmergencyBloodVolunteers } from "@/components/EmergencyBloodVolunteers";
import { Footer } from "@/components/Footer";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export type Language = "en" | "bn";

const Index = () => {
  const [language, setLanguage] = useState<Language>("bn");

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "bn" : "en"));
  };

  const [aboutRef, aboutVisible] = useScrollAnimation();
  const [sportsRef, sportsVisible] = useScrollAnimation();
  const [eventsRef, eventsVisible] = useScrollAnimation();
  const [accountsRef, accountsVisible] = useScrollAnimation();
  const [registrationRef, registrationVisible] = useScrollAnimation();
  const [bloodVolunteersRef, bloodVolunteersVisible] = useScrollAnimation();

  return (
    <div className="min-h-screen bg-background">
      <Navbar language={language} toggleLanguage={toggleLanguage} />
      <main>
        <HeroSection language={language} />
        <div ref={aboutRef} className={aboutVisible ? "animate-fade-up" : "opacity-0"}>
          <AboutSection language={language} />
        </div>
        <div ref={sportsRef} className={sportsVisible ? "animate-fade-up" : "opacity-0"}>
          <SportsSection language={language} />
        </div>
        <div ref={eventsRef} className={eventsVisible ? "animate-fade-up" : "opacity-0"}>
          <EventsSection language={language} />
        </div>
        <div ref={accountsRef} className={accountsVisible ? "animate-fade-up" : "opacity-0"}>
          <AccountsSection language={language} />
        </div>
        <div ref={bloodVolunteersRef} className={bloodVolunteersVisible ? "animate-fade-up" : "opacity-0"}>
          <EmergencyBloodVolunteers language={language} />
        </div>
        <div ref={registrationRef} className={registrationVisible ? "animate-fade-up" : "opacity-0"}>
          <RegistrationSection language={language} />
        </div>
      </main>
      <Footer language={language} />
    </div>
  );
};

export default Index;
