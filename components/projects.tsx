'use client';

import { ExternalLink, Github } from 'lucide-react';

export function Projects() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description:
        'A full-featured e-commerce platform with product catalog, shopping cart, payment integration, and admin dashboard. Built with React and Node.js.',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      image: '🛍️',
      link: 'https://example.com',
      github: 'https://github.com',
    },
    {
      title: 'Task Management App',
      description:
        'Collaborative task management application with real-time updates, team collaboration features, and advanced filtering. Deployed on cloud infrastructure.',
      technologies: ['Next.js', 'Firebase', 'Tailwind CSS', 'WebSocket'],
      image: '✓',
      link: 'https://example.com',
      github: 'https://github.com',
    },
    {
      title: 'Analytics Dashboard',
      description:
        'Real-time analytics dashboard displaying complex data visualizations. Features interactive charts, data export, and custom reporting capabilities.',
      technologies: ['React', 'D3.js', 'Redux', 'Express'],
      image: '📊',
      link: 'https://example.com',
      github: 'https://github.com',
    },
    {
      title: 'Social Media App',
      description:
        'A full-featured social media platform with user profiles, feed, messaging, and notifications. Implements advanced search and recommendation algorithms.',
      technologies: ['React Native', 'Node.js', 'MongoDB', 'AWS'],
      image: '👥',
      link: 'https://example.com',
      github: 'https://github.com',
    },
    {
      title: 'AI Content Generator',
      description:
        'AI-powered content generation tool that uses machine learning to create high-quality marketing content. Integrated with OpenAI API and built with modern tech stack.',
      technologies: ['Next.js', 'OpenAI API', 'Prisma', 'Vercel'],
      image: '🤖',
      link: 'https://example.com',
      github: 'https://github.com',
    },
    {
      title: 'Music Streaming Service',
      description:
        'Streaming platform with playlist management, audio processing, and user authentication. Features song search, curated playlists, and personalized recommendations.',
      technologies: ['React', 'Web Audio API', 'Express', 'AWS S3'],
      image: '🎵',
      link: 'https://example.com',
      github: 'https://github.com',
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          <span className="text-gradient">Featured Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="glow-border bg-card border border-border rounded-lg overflow-hidden card-hover fade-in-up group"
            >
              {/* Project Image/Icon */}
              <div className="h-40 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
                {project.image}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
                <p className="text-foreground/70 text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-primary/10 text-primary text-xs rounded font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 pt-4 border-t border-border">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 bg-primary/10 text-primary rounded hover:bg-primary hover:text-primary-foreground transition-colors text-sm font-medium"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 border border-primary/30 text-primary rounded hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all text-sm font-medium"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
