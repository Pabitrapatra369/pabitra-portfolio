'use client';

export function Experience() {
  const experiences = [
    {
      company: 'Tech Innovations Inc',
      role: 'Senior Software Engineer',
      period: '2023 - Present',
      description:
        'Leading the development of cloud-based solutions using React, Node.js, and AWS. Architected scalable microservices and mentored junior developers.',
      achievements: ['Led team of 5 engineers', 'Improved API performance by 40%', 'Implemented CI/CD pipeline'],
    },
    {
      company: 'Digital Solutions Ltd',
      role: 'Full Stack Developer',
      period: '2021 - 2023',
      description:
        'Built full-stack web applications from concept to production. Worked with React, TypeScript, and PostgreSQL to create responsive and performant applications.',
      achievements: ['Delivered 15+ projects', 'Reduced load time by 50%', 'Improved user engagement by 35%'],
    },
    {
      company: 'StartUp Labs',
      role: 'Junior Developer',
      period: '2019 - 2021',
      description:
        'Contributed to various web development projects, learning best practices and building foundational skills in modern web technologies.',
      achievements: ['Completed 8 projects', 'Won internal hackathon', 'Led code review sessions'],
    },
  ];

  return (
    <section id="experience" className="py-20 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          <span className="text-gradient">Experience</span>
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="glow-border bg-card border border-border rounded-lg p-8 md:p-10 card-hover fade-in-up"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-primary">{exp.role}</h3>
                  <p className="text-accent font-semibold mt-1">{exp.company}</p>
                </div>
                <p className="text-foreground/60 text-sm md:text-base mt-2 md:mt-0">
                  {exp.period}
                </p>
              </div>

              <p className="text-foreground/80 mb-6 leading-relaxed">{exp.description}</p>

              <div className="flex flex-wrap gap-2">
                {exp.achievements.map((achievement, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                  >
                    ✓ {achievement}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
