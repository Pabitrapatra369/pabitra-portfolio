'use client';

export function About() {
  const stats = [
    { label: 'Years Experience', value: '5+' },
    { label: 'Projects Completed', value: '40+' },
    { label: 'Happy Clients', value: '30+' },
    { label: 'Technologies', value: '20+' },
  ];

  return (
    <section id="about" className="py-20 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          <span className="text-gradient">About Me</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Left - Text Content */}
          <div className="space-y-6 fade-in-up">
            <p className="text-lg text-foreground/80 leading-relaxed">
              I'm a full-stack software engineer with a passion for creating beautiful, functional digital experiences. With over 5 years of experience in web development, I've worked with startups, scale-ups, and enterprises to build solutions that make a real impact.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              My journey started with a curiosity about how things work. Today, I specialize in React, Node.js, and cloud technologies, combining technical expertise with a keen eye for user experience and performance optimization.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              When I'm not coding, you can find me exploring new technologies, contributing to open source, or sharing knowledge with the developer community. I believe in continuous learning and pushing the boundaries of what's possible on the web.
            </p>

            {/* CTA */}
            <div className="pt-4">
              <a
                href="/resume.pdf"
                className="inline-block px-6 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Download Resume
              </a>
            </div>
          </div>

          {/* Right - Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="glow-border p-6 rounded-lg bg-card card-hover"
              >
                <p className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </p>
                <p className="text-foreground/70 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Core Values */}
        <div className="bg-card border border-border rounded-lg p-8">
          <h3 className="text-2xl font-bold mb-8">Core Values</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-primary mb-2">Excellence</h4>
              <p className="text-foreground/70">
                I strive for perfection in every line of code and every user interaction.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-primary mb-2">Innovation</h4>
              <p className="text-foreground/70">
                Always exploring new technologies and approaches to solve problems creatively.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-primary mb-2">Collaboration</h4>
              <p className="text-foreground/70">
                Great products are built through effective communication and teamwork.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
