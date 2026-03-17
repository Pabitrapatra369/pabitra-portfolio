'use client';

export function Skills() {
  const skillCategories = [
    {
      category: 'Frontend',
      skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Redux'],
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL'],
    },
    {
      category: 'Cloud & DevOps',
      skills: ['AWS', 'Docker', 'Kubernetes', 'GitHub Actions', 'Vercel', 'Firebase'],
    },
    {
      category: 'Tools & Technologies',
      skills: ['Git', 'Webpack', 'Jest', 'Cypress', 'VS Code', 'Figma'],
    },
  ];

  return (
    <section id="skills" className="py-20 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          <span className="text-gradient">Skills & Expertise</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="glow-border bg-card border border-border rounded-lg p-8 card-hover fade-in-up"
            >
              <h3 className="text-2xl font-bold text-primary mb-6">{category.category}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 text-foreground rounded-lg font-medium hover:border-primary/60 hover:from-primary/30 hover:to-accent/30 transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Proficiency Bars */}
        <div className="mt-16 space-y-8">
          <h3 className="text-2xl font-bold text-center mb-8">Proficiency</h3>
          <div className="space-y-6">
            {[
              { skill: 'React & Frontend', level: 95 },
              { skill: 'Node.js & Backend', level: 90 },
              { skill: 'Cloud Architecture', level: 85 },
              { skill: 'System Design', level: 88 },
            ].map((item, index) => (
              <div key={index} className="fade-in-up">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-foreground">{item.skill}</span>
                  <span className="text-accent font-bold">{item.level}%</span>
                </div>
                <div className="w-full bg-card border border-border rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000"
                    style={{ width: `${item.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
