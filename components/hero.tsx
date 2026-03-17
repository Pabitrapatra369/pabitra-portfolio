'use client';

import Image from 'next/image';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className={`fade-in-up ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <div className="space-y-6">
            <div>
              <p className="text-accent text-sm font-semibold tracking-widest mb-4">WELCOME TO MY PORTFOLIO</p>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-4">
                Software Engineer &amp; Full Stack Developer
              </h1>
              <p className="text-xl text-foreground/70 leading-relaxed">
                Crafting elegant, scalable solutions with modern technologies. Specialized in building high-performance applications that solve real-world problems.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <a
                href="#projects"
                className="button-glow px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                View My Work <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="glow-border px-8 py-3 bg-transparent text-foreground rounded-lg font-semibold flex items-center justify-center"
              >
                Get In Touch
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-6 pt-8">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-border rounded-lg hover:bg-card hover:border-accent transition-all"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-border rounded-lg hover:bg-card hover:border-accent transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:hello@example.com"
                className="p-3 border border-border rounded-lg hover:bg-card hover:border-accent transition-all"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className={`slide-up ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-3xl"></div>
            <div className="relative border border-border rounded-2xl overflow-hidden glow-border">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/proffesional-j5fMYYSFOULbIw6ccFx8FFQQQqdYg2.png"
                alt="Professional Profile"
                width={500}
                height={600}
                priority
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
