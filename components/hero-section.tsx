'use client';

import { Github, Mail, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16"
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8 inline-block animate-fade-in">
          <Avatar className="w-32 h-32 mx-auto border-4 border-gray-400 shadow-md">
            <AvatarImage src="/profile.jpg" />
            <AvatarFallback className="text-3xl font-bold bg-gradient-to-br from-gray-300 to-gray-400 text-gray-700">
              VA
            </AvatarFallback>
          </Avatar>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-foreground animate-fade-in-up">
          Vince Avena
        </h1>

        <p className="text-xl sm:text-2xl text-muted-foreground mb-4 animate-fade-in-up animation-delay-100">
          Explorer & Knowledge Seeker | Web Developer
        </p>

        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed animate-fade-in-up animation-delay-200">
          An aspiring developer passionate about learning and taking on challenges. I actively participate in seminars and workshops to broaden my knowledge, tackle complex problems, and grow as a developer. Committed to continuous learning and practical skill development.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-12 animate-fade-in-up animation-delay-300">
          <Button size="lg" onClick={scrollToContact} className="group">
            <Mail className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
            Get in Touch
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a
              href="https://github.com/ReggieLovett"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <Github className="mr-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
              GitHub
            </a>
          </Button>
        </div>

        <div className="animate-bounce">
          <ArrowDown className="mx-auto h-6 w-6 text-muted-foreground" />
        </div>
      </div>
    </section>
  );
}
