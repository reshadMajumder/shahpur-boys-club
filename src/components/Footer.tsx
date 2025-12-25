import { Users, Heart, ArrowUp } from "lucide-react";
import type { Language } from "@/pages/Index";

const componentText = {
  bn: {
    clubName: "শাহপুর বয়েজ ক্লাব",
    clubSlogan: "আবেগে ঐক্যবদ্ধ, উদ্দেশ্যে চালিত। আমরা আমাদের গ্রামের তরুণরা, খেলাধুলা, স্বেচ্ছাসেবা এবং অনুষ্ঠানের মাধ্যমে একসাথে একটি শক্তিশালী সম্প্রদায় গড়ে তুলছি।",
    quickLinksTitle: "দ্রুত লিংক",
    contactTitle: "যোগাযোগ",
    addressLine1: "গ্রাম কমিউনিটি সেন্টার",
    addressLine2: "আমাদের গ্রাম, জেলা, রাষ্ট্র",
    phone: "ফোন: +৮৮ ০১৭XX-XXXXXX",
    email: "ইমেইল: youthclub@village.com",
    socials: ["ফেসবুক", "ইনস্টাগ্রাম", "হোয়াটসঅ্যাপ"],
    copyright: "গ্রাম যুব ক্লাব ভালোবাসায় তৈরি © ২০২৪",
    scrollToTop: "উপরে যান",
    quickLinks: [
      { name: "হোম", href: "#home" },
      { name: "আমাদের সম্পর্কে", href: "#about" },
      { name: "খেলাধুলা", href: "#sports" },
      { name: "অনুষ্ঠান", href: "#events" },
      { name: "হিসাব", href: "#accounts" },
      { name: "নিবন্ধন", href: "#register" },
    ],
  },
  en: {
    clubName: "Shahpur Boys Club",
    clubSlogan: "United by passion, driven by purpose. We are the youth of our village, building a stronger community together through sports, service, and events.",
    quickLinksTitle: "Quick Links",
    contactTitle: "Contact",
    addressLine1: "Village Community Center",
    addressLine2: "Our Village, District, State",
    phone: "Phone: +88 017XX-XXXXXX",
    email: "Email: youthclub@village.com",
    socials: ["Facebook", "Instagram", "WhatsApp"],
    copyright: "Made with love by Village Youth Club © 2024",
    scrollToTop: "Scroll to top",
    quickLinks: [
      { name: "Home", href: "#home" },
      { name: "About", href: "#about" },
      { name: "Sports", href: "#sports" },
      { name: "Events", href: "#events" },
      { name: "Accounts", href: "#accounts" },
      { name: "Register", href: "#register" },
    ],
  },
};

interface FooterProps {
  language: Language;
}

export function Footer({ language }: FooterProps) {
  const text = componentText[language];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
                <img src="https://res.cloudinary.com/dzgs1uhn0/image/upload/v1766642934/WhatsApp_Image_2025-11-30_at_8.49.39_PM-removebg-preview_ryj7jy.png" alt="logo" className="h-12 w-12" />
              <span className="font-display text-2xl text-background font-bold">{text.clubName}</span>
            </div>
            <p className="text-background/70 mb-6">
              {text.clubSlogan}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-xl mb-6 font-bold">{text.quickLinksTitle}</h4>
            <ul className="space-y-3">
              {text.quickLinks.map(link => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-background/70 hover:text-background transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-xl mb-6 font-bold">{text.contactTitle}</h4>
            <div className="space-y-3 text-background/70">
              <p>{text.addressLine1}</p>
              <p>{text.addressLine2}</p>
              <p className="text-background">{text.phone}</p>
              <p className="text-background">{text.email}</p>
            </div>

            {/* Social */}
            <div className="flex gap-4 mt-6">
              {text.socials.map(social => (
                <div 
                  key={social}
                  className="w-10 h-10 border border-background/30 flex items-center justify-center text-xs hover:bg-background/10 transition-colors cursor-pointer"
                >
                  {social[0]}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/20">
        <div className="container mx-auto px-4 py-3">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-background/60 text-sm flex items-center gap-1">
              {text.copyright.includes("ভালোবাসায়") 
                ? <>{text.copyright.split("ভালোবাসায়")[0]}<Heart className="w-4 h-4 text-destructive" />{text.copyright.split("ভালোবাসায়")[1]}</>
                : text.copyright
              }
            </p>

            <div className="flex items-center gap-2">
                <img src="https://res.cloudinary.com/dzgs1uhn0/image/upload/v1766646512/469825659_3987858038205791_3968766468385960862_n_s4gzal.jpg" alt="Jahidul Hassan Reshad" className="w-6 h-6 rounded-full" />
                <p className="text-xs text-background/60">
                    Developed by <a href="https://www.reshad.dev" target="_blank" rel="noopener noreferrer" className="hover:underline text-background/80 font-medium">Jahidul Hassan Reshad</a>
                </p>
            </div>
            
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-sm hover:text-secondary transition-colors"
            >
              {text.scrollToTop} <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
