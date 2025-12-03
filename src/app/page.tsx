'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { HeroSection } from '@/components/hero-section';
import { SkillsSection } from '@/components/skills-section';
import { ContactSection } from '@/components/contact-section';

type Section = 'home' | 'skills' | 'contact';

export default function Home() {
  const [activeSection, setActiveSection] = useState<Section>('home');

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <HeroSection />;
      case 'skills':
        return <SkillsSection />;
      case 'contact':
        return <ContactSection />;
      default:
        return <HeroSection />;
    }
  };

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="flex-1">
        {renderSection()}
      </main>
      <Footer />
    </div>
  );
}
