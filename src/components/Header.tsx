import { useState, useEffect } from 'react';
import { Sun, Moon, Users, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Language } from '@/pages/Index';

const componentText = {
  bn: {
    clubName: 'শাহপুর বয়েজ ক্লাব',
    navLinks: [
      { name: 'আমাদের সম্পর্কে', href: '#about' },
      { name: 'খেলাধুলা', href: '#sports' },
      { name: 'অনুষ্ঠান', href: '#events' },
      { name: 'হিসাব', href: '#accounts' },
    ],
    register: 'নিবন্ধন',
    language: 'EN',
  },
  en: {
    clubName: 'Shahpur Boys Club',
    navLinks: [
      { name: 'About', href: '#about' },
      { name: 'Sports', href: '#sports' },
      { name: 'Events', href: '#events' },
      { name: 'Accounts', href: '#accounts' },
    ],
    register: 'Register',
    language: 'BN',
  },
};

interface HeaderProps {
  language: Language;
  onLanguageChange: () => void;
}

export function Header({ language, onLanguageChange }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState('light');

  const text = componentText[language];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/80 shadow-lg backdrop-blur-sm' : 'bg-transparent'}`}>
      <div className="container mx-auto flex items-center justify-between p-4">
        <a href="#home" className="flex items-center gap-2">
          <img src='https://res.cloudinary.com/dzgs1uhn0/image/upload/v1766642934/WhatsApp_Image_2025-11-30_at_8.49.39_PM-removebg-preview_ryj7jy.png' alt='logo' className='h-12 w-12' />
          <span className="font-display text-xl font-bold">{text.clubName}</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {text.navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-medium text-muted-foreground hover:text-primary transition-colors">
              {link.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
          
          <Button variant="outline" onClick={onLanguageChange}>
            {text.language}
          </Button>

          <Button asChild>
            <a href="#register">{text.register}</a>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-background/95 pb-4 animate-fade-in-down">
          <nav className="flex flex-col items-center gap-4">
            {text.navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-medium text-muted-foreground hover:text-primary transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}>
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
