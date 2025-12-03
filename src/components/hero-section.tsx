import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Mail, Phone, MapPin, Download, Github } from 'lucide-react';
import Link from 'next/link';

export function HeroSection() {
  const profileImage = PlaceHolderImages.find(p => p.id === 'profile-picture');

  return (
    <section id="hero" className="w-full pt-20 md:pt-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left space-y-6">
            <Image
              src={profileImage?.imageUrl ?? ''}
              alt={profileImage?.description ?? 'Profile Picture'}
              width={160}
              height={160}
              className="rounded-full object-cover"
              data-ai-hint={profileImage?.imageHint}
              priority
            />
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                Andrea Paulyn C. Ronquillo
              </h1>
              <p className="text-xl text-primary font-semibold">
                Computer Science Student
              </p>
              <p className="max-w-[600px] text-muted-foreground md:text-lg">
                A dedicated Computer Science student with a passion for technology and innovation. Eager to apply my skills to real-world challenges and contribute to impactful projects.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild>
                <a href="mailto:andreacabag@gmail.com">
                  Contact Me
                </a>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <a href="/resume.pdf" download="Andrea-Paulyn-C-Ronquillo-Resume.pdf">
                  <Download className="mr-2 h-5 w-5" />
                  Download Resume
                </a>
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-center lg:py-12">
            <div className="space-y-6 w-full max-w-md">
                <div className="flex items-center gap-4">
                  <Mail className="h-6 w-6 text-accent" />
                  <span className="text-lg text-foreground">andreacabag@gmail.com</span>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="h-6 w-6 text-accent" />
                  <span className="text-lg text-foreground">09461326907</span>
                </div>
                <div className="flex items-center gap-4">
                  <MapPin className="h-6 w-6 text-accent" />
                  <span className="text-lg text-foreground">P-6 Salvacion, San Agustin, Surigao del Sur</span>
                </div>
                <div className="flex items-center gap-4">
                  <Github className="h-6 w-6 text-accent" />
                  <Link href="https://github.com/janedoe" target="_blank" rel="noopener noreferrer" className="text-lg text-foreground hover:underline">
                    github.com/janedoe
                  </Link>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
