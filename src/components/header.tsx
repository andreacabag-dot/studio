'use client';

import { Briefcase, Menu } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import type { Dispatch, SetStateAction } from 'react';

type Section = 'home' | 'skills' | 'contact';

interface HeaderProps {
    activeSection: Section;
    setActiveSection: Dispatch<SetStateAction<Section>>;
}

export function Header({ activeSection, setActiveSection }: HeaderProps) {
  const navLinks: { id: Section, label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg mr-auto" onClick={(e) => { e.preventDefault(); setActiveSection('home'); }}>
          <Briefcase className="h-6 w-6 text-primary" />
          <span className="text-foreground">My Portfolio</span>
        </Link>
        <nav className="hidden md:flex gap-4">
          {navLinks.map((link) => (
            <Button
              key={link.id}
              variant={activeSection === link.id ? 'default' : 'link'}
              onClick={() => setActiveSection(link.id)}
            >
              {link.label}
            </Button>
          ))}
        </nav>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <nav className="grid gap-6 text-lg font-medium mt-8">
              {navLinks.map((link) => (
                <SheetClose key={link.id} asChild>
                  <Button
                    variant='link'
                    className={`justify-start text-lg ${activeSection === link.id ? 'text-foreground font-bold' : 'text-muted-foreground'}`}
                    onClick={() => setActiveSection(link.id)}
                  >
                    {link.label}
                  </Button>
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
