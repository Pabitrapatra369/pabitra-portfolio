'use client';

import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card/50 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <Link href="/" className="text-xl font-bold text-gradient block mb-2">
              Portfolio
            </Link>
            <p className="text-foreground/60 text-sm">
              Building exceptional digital experiences with modern technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <div className="space-y-2 text-sm">
              <a href="#about" className="text-foreground/60 hover:text-primary transition-colors">
                About
              </a>
              <a href="#experience" className="text-foreground/60 hover:text-primary transition-colors block">
                Experience
              </a>
              <a href="#skills" className="text-foreground/60 hover:text-primary transition-colors block">
                Skills
              </a>
              <a href="#projects" className="text-foreground/60 hover:text-primary transition-colors block">
                Projects
              </a>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Resources</h3>
            <div className="space-y-2 text-sm">
              <a href="/" className="text-foreground/60 hover:text-primary transition-colors block">
                Resume
              </a>
              <a href="/" className="text-foreground/60 hover:text-primary transition-colors block">
                Blog
              </a>
              <a href="/" className="text-foreground/60 hover:text-primary transition-colors block">
                GitHub
              </a>
              <a href="/" className="text-foreground/60 hover:text-primary transition-colors block">
                LinkedIn
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Stay Updated</h3>
            <p className="text-foreground/60 text-sm mb-3">
              Subscribe to get updates on new projects and articles.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-3 py-2 bg-input border border-border rounded text-sm text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary transition-colors"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-primary text-primary-foreground rounded text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-foreground/60">
          <p>&copy; {currentYear} All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="/" className="hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="/" className="hover:text-primary transition-colors">
              Terms of Service
            </a>
            <a href="/" className="hover:text-primary transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
