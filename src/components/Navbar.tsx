import { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Language } from '@/pages/Index';

const navLinks = {
  bn: [
    { name: 'আমাদের সম্পর্কে', href: '#about' },
    { name: 'খেলাধুলা', href: '#sports' },
    { name: 'অনুষ্ঠান', href: '#events' },
    { name: 'হিসাব', href: '#accounts' },
    { name: 'নিবন্ধন', href: '#register' },
  ],
  en: [
    { name: 'About', href: '#about' },
    { name: 'Sports', href: '#sports' },
    { name: 'Events', href: '#events' },
    { name: 'Accounts', href: '#accounts' },
    { name: 'Register', href: '#register' },
  ],
};

const componentText = {
  bn: {
    clubName: 'শাহপুর বয়েজ ক্লাব',
  },
  en: {
    clubName: 'Shahpur Boys Club',
  },
};

interface NavbarProps {
  language: Language;
  toggleLanguage: () => void;
}

export function Navbar({ language, toggleLanguage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const currentNavLinks = navLinks[language];
  const currentComponentText = componentText[language];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b-2 border-foreground">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <img src="https://res.cloudinary.com/dzgs1uhn0/image/upload/v1766642934/WhatsApp_Image_2025-11-30_at_8.49.39_PM-removebg-preview_ryj7jy.png" alt="logo" className="h-12 w-12" />
            <span className="font-display text-xl font-bold tracking-wide">
              {currentComponentText.clubName}
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {currentNavLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 font-medium text-sm hover:bg-muted transition-colors"
              >
                {link.name}
              </a>
            ))}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleLanguage}
              className="ml-4"
            >
              <Globe className="w-5 h-5" />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background/95 pb-4 animate-fade-in-down">
          <nav className="flex flex-col items-center gap-4 pt-4">
            {currentNavLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 font-medium text-lg hover:bg-muted transition-colors rounded-md"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
             <Button
              variant="ghost"
              onClick={() => { toggleLanguage(); setIsOpen(false); }}
              className="mt-2"
            >
              <Globe className="w-5 h-5 mr-2" />
              {language === 'bn' ? 'Switch to English' : 'বাংলায় পরিবর্তন করুন'}
            </Button>
          </nav>
        </div>
      )}
    </nav>
  );
}
