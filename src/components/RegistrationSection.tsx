import { useState } from "react";
import { Send, User, Phone, Mail, Calendar, FileText, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { Language } from "@/pages/Index";

const componentText = {
  bn: {
    getInvolved: "যুক্ত হোন",
    sectionTitle: "আমাদের ক্লাবে যোগ দিন",
    sectionDescription: "আমাদের প্রাণবন্ত সম্প্রদায়ের অংশ হোন! আসন্ন অনুষ্ঠানে নিবন্ধন করুন অথবা সদস্য হিসেবে যোগ দিন। একসাথে আমরা পরিবর্তন আনতে পারি।",
    membershipBenefits: "সদস্যপদের সুবিধা",
    membershipDescription: "সকল অনুষ্ঠানে প্রবেশাধিকার, ভোটাধিকার এবং একচেটিয়া সদস্য সুবিধা।",
    eventRegistration: "অনুষ্ঠান নিবন্ধন",
    eventRegistrationDesc: "টুর্নামেন্ট এবং উদযাপনের মতো নির্দিষ্ট অনুষ্ঠানের জন্য নিবন্ধন করুন।",
    contact: "যোগাযোগ",
    contactDetails: "ফোন: +৮৮ ০১৭XX-XXXXXX<br />ইমেইল: youthclub@village.com",
    formTitle: "নিবন্ধন ফর্ম",
    fullNameLabel: "পূর্ণ নাম *",
    fullNamePlaceholder: "আপনার পূর্ণ নাম লিখুন",
    phoneLabel: "ফোন নম্বর *",
    phonePlaceholder: "+৮৮ ০১৭XX-XXXXXX",
    emailLabel: "ইমেইল (ঐচ্ছিক)",
    emailPlaceholder: "your@email.com",
    ageLabel: "বয়স",
    agePlaceholder: "আপনার বয়স",
    eventSelectionLabel: "অনুষ্ঠান/সদস্যপদ নির্বাচন করুন *",
    selectOption: "একটি বিকল্প নির্বাচন করুন...",
    additionalMessageLabel: "অতিরিক্ত বার্তা",
    additionalMessagePlaceholder: "কোনো বিশেষ প্রয়োজন বা প্রশ্ন...",
    submitButton: "নিবন্ধন জমা দিন",
    toastSuccessTitle: "নিবন্ধন সফল হয়েছে!",
    toastSuccessDescription: "আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।",
    toastErrorTitle: "প্রয়োজনীয় তথ্য পূরণ করুন",
    toastErrorDescription: "নাম, ফোন নম্বর এবং অনুষ্ঠান নির্বাচন আবশ্যক।",
    thankYou: "ধন্যবাদ!",
    submissionMessage: "আপনার নিবন্ধন গৃহীত হয়েছে। আমাদের দল শীঘ্রই অনুষ্ঠানের বিস্তারিত এবং পরবর্তী পদক্ষেপ সম্পর্কে আপনার সাথে যোগাযোগ করবে।",
    registerAnother: "অন্য অনুষ্ঠানে নিবন্ধন করুন",
    eventOptions: [
      "বার্ষিক ক্রিকেট টুর্নামেন্ট ২০২৪",
      "প্রজাতন্ত্র দিবস উদযাপন",
      "গ্রাম পরিচ্ছন্নতা অভিযান",
      "যুব ফুটবল লিগ",
      "সাধারণ ক্লাব সদস্যপদ",
    ],
  },
  en: {
    getInvolved: "GET INVOLVED",
    sectionTitle: "Join Our Club",
    sectionDescription: "Become a part of our vibrant community! Register for upcoming events or join as a member. Together, we can make a difference.",
    membershipBenefits: "Membership Benefits",
    membershipDescription: "Access to all events, voting rights, and exclusive member perks.",
    eventRegistration: "Event Registration",
    eventRegistrationDesc: "Sign up for specific events like tournaments and celebrations.",
    contact: "Contact",
    contactDetails: "Phone: +88 017XX-XXXXXX<br />Email: youthclub@village.com",
    formTitle: "Registration Form",
    fullNameLabel: "Full Name *",
    fullNamePlaceholder: "Enter your full name",
    phoneLabel: "Phone Number *",
    phonePlaceholder: "+88 017XX-XXXXXX",
    emailLabel: "Email (Optional)",
    emailPlaceholder: "your@email.com",
    ageLabel: "Age",
    agePlaceholder: "Your age",
    eventSelectionLabel: "Select Event/Membership *",
    selectOption: "Select an option...",
    additionalMessageLabel: "Additional Message",
    additionalMessagePlaceholder: "Any special requirements or questions...",
    submitButton: "Submit Registration",
    toastSuccessTitle: "Registration Successful!",
    toastSuccessDescription: "We will contact you shortly.",
    toastErrorTitle: "Please fill required fields",
    toastErrorDescription: "Name, phone number, and event selection are mandatory.",
    thankYou: "Thank You!",
    submissionMessage: "Your registration has been received. Our team will contact you soon with event details and next steps.",
    registerAnother: "Register for another event",
    eventOptions: [
      "Annual Cricket Tournament 2024",
      "Republic Day Celebration",
      "Village Clean-Up Drive",
      "Youth Football League",
      "General Club Membership",
    ],
  },
};

interface RegistrationSectionProps {
  language: Language;
}

export function RegistrationSection({ language }: RegistrationSectionProps) {
  const text = componentText[language];
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    age: "",
    event: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.event) {
      toast({
        title: text.toastErrorTitle,
        description: text.toastErrorDescription,
        variant: "destructive",
      });
      return;
    }

    setIsSubmitted(true);
    toast({
      title: text.toastSuccessTitle,
      description: text.toastSuccessDescription,
    });
    setFormData({ name: "", phone: "", email: "", age: "", event: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (isSubmitted) {
    return (
      <section id="register" className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center border-4 border-foreground shadow-sharp bg-background p-12 animate-scale-in">
            <div className="w-20 h-20 gradient-primary mx-auto flex items-center justify-center mb-6 shadow-sharp">
              <CheckCircle className="w-10 h-10 text-primary-foreground" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl mb-4 font-bold">{text.thankYou}</h2>
            <p className="text-lg text-muted-foreground mb-6">
              {text.submissionMessage}
            </p>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => setIsSubmitted(false)}
            >
              {text.registerAnother}
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="register" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Info */}
          <div className="animate-slide-in-left">
            <span className="inline-block px-4 py-2 bg-primary text-primary-foreground font-semibold text-sm shadow-sharp-sm mb-4">
              {text.getInvolved}
            </span>
            <h2 className="font-display text-4xl md:text-5xl mb-6 font-bold">
              {text.sectionTitle}
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              {text.sectionDescription}
            </p>

            <div className="space-y-6">
              <div className="flex gap-4 items-start border-2 border-foreground p-4 shadow-sharp-sm hover-lift bg-background">
                <div className="w-12 h-12 gradient-primary flex items-center justify-center shrink-0">
                  <User className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="font-display text-lg font-bold">{text.membershipBenefits}</h4>
                  <p className="text-muted-foreground text-sm">{text.membershipDescription}</p>
                </div>
              </div>

              <div className="flex gap-4 items-start border-2 border-foreground p-4 shadow-sharp-sm hover-lift bg-background">
                <div className="w-12 h-12 gradient-gold flex items-center justify-center shrink-0">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display text-lg font-bold">{text.eventRegistration}</h4>
                  <p className="text-muted-foreground text-sm">{text.eventRegistrationDesc}</p>
                </div>
              </div>

              <div className="flex gap-4 items-start border-2 border-foreground p-4 shadow-sharp-sm hover-lift bg-background">
                <div className="w-12 h-12 bg-foreground flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-background" />
                </div>
                <div>
                  <h4 className="font-display text-lg font-bold">{text.contact}</h4>
                  <p className="text-muted-foreground text-sm" dangerouslySetInnerHTML={{ __html: text.contactDetails }} />
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="border-4 border-foreground shadow-sharp bg-background p-8 animate-slide-in-right">
            <h3 className="font-display text-2xl mb-6 font-bold">{text.formTitle}</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium mb-2">
                  <User className="w-4 h-4" />
                  {text.fullNameLabel}
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border-2 border-foreground p-3 bg-background focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  placeholder={text.fullNamePlaceholder}
                />
              </div>

              {/* Phone */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium mb-2">
                  <Phone className="w-4 h-4" />
                  {text.phoneLabel}
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border-2 border-foreground p-3 bg-background focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  placeholder={text.phonePlaceholder}
                />
              </div>

              {/* Email */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium mb-2">
                  <Mail className="w-4 h-4" />
                  {text.emailLabel}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border-2 border-foreground p-3 bg-background focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  placeholder={text.emailPlaceholder}
                />
              </div>

              {/* Age */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium mb-2">
                  <Calendar className="w-4 h-4" />
                  {text.ageLabel}
                </label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  className="w-full border-2 border-foreground p-3 bg-background focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  placeholder={text.agePlaceholder}
                  min="10"
                  max="40"
                />
              </div>

              {/* Event Selection */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium mb-2">
                  <FileText className="w-4 h-4" />
                  {text.eventSelectionLabel}
                </label>
                <select
                  name="event"
                  value={formData.event}
                  onChange={handleChange}
                  className="w-full border-2 border-foreground p-3 bg-background focus:outline-none focus:ring-2 focus:ring-primary transition-all appearance-none cursor-pointer"
                >
                  <option value="">{text.selectOption}</option>
                  {text.eventOptions.map(event => (
                    <option key={event} value={event}>{event}</option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium mb-2">
                  <FileText className="w-4 h-4" />
                  {text.additionalMessageLabel}
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={3}
                  className="w-full border-2 border-foreground p-3 bg-background focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
                  placeholder={text.additionalMessagePlaceholder}
                />
              </div>

              <Button type="submit" variant="default" size="xl" className="w-full">
                {text.submitButton} <Send className="w-5 h-5" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
