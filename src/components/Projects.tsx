import { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [showAll, setShowAll] = useState(false);

  const projects = [
    {
      id: 1,
      title: 'Bank Management System',
      description:
        'Secure banking system with authentication, account management, and transaction handling.',
      image:
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200',
      category: 'web',
      technologies: ['Java', 'Spring Boot', 'Spring Security', 'MySQL', 'JWT'],
      liveUrl: '#',
      githubUrl: 'https://github.com/Riyaz082',
    },
    {
      id: 2,
      title: 'SS Tour & Travels Website',
      description:
        'Full-stack travel booking website with responsive UI and dynamic package management.',
      image:
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200',
      category: 'web',
      technologies: ['React', 'Tailwind CSS', 'JavaScript'],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      id: 3,
      title: 'Bitcoin Trading Website',
      description:
        'Crypto tracking and trading interface with real-time data visualization.',
      image:
        'https://images.unsplash.com/photo-1621761191319-c6fb62004040?q=80&w=1200',
      category: 'web',
      technologies: ['React', 'API Integration', 'Chart.js'],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      id: 4,
      title: 'Finance Mirror App',
      description:
        'Finance tracking application for monitoring expenses and insights.',
      image:
        'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200',
      category: 'web',
      technologies: ['React', 'Node.js', 'MongoDB'],
      liveUrl: '#',
      githubUrl: 'https://github.com/Riyaz082/finance-mirror-app',
    },
    {
      id: 5,
      title: 'Portfolio Website',
      description:
        'Personal developer portfolio showcasing projects and skills.',
      image:
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200',
      category: 'web',
      technologies: ['React', 'Tailwind CSS', 'TypeScript'],
      liveUrl: '#',
      githubUrl: 'https://github.com/Riyaz082/Portfolio_Website',
    },
    {
      id: 6,
      title: 'TO-DO List Application',
      description: 'Task management application with CRUD functionality.',
      image:
        'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=1200',
      category: 'web',
      technologies: ['JavaScript', 'HTML', 'CSS'],
      liveUrl: '#',
      githubUrl: 'https://github.com/Riyaz082/TO-DO-LIST',
    },
    {
      id: 7,
      title: 'Simple Calculator',
      description:
        'Basic calculator application implementing arithmetic operations.',
      image:
        'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?q=80&w=1200',
      category: 'desktop',
      technologies: ['C++', 'Logic Building'],
      liveUrl: '#',
      githubUrl: 'https://github.com/Riyaz082/SIMPLE-CALCULATOR',
    },
    {
      id: 8,
      title: 'Number Guessing Game',
      description:
        'Interactive number guessing game built using core programming concepts.',
      image:
        'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200',
      category: 'desktop',
      technologies: ['C', 'Control Structures'],
      liveUrl: '#',
      githubUrl: 'https://github.com/Riyaz082/NUMBER-GUESSING-GAME',
    },
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Applications' },
    { id: 'desktop', label: 'Console/Desktop Apps' },
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, 6);

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            My Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A collection of projects showcasing my backend, frontend and core programming skills.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <Button
              key={filter.id}
              variant={activeFilter === filter.id ? 'default' : 'outline'}
              onClick={() => {
                setActiveFilter(filter.id);
                setShowAll(false); // reset view more when filter changes
              }}
              className={`px-6 py-2 rounded-full transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-primary text-white'
                  : 'border-primary text-primary hover:bg-primary hover:text-white'
              }`}
            >
              {filter.label}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProjects.map((project) => (
            <Card
              key={project.id}
              className="group overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white rounded-full text-primary hover:bg-primary hover:text-white transition"
                  >
                    <ExternalLink size={20} />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white rounded-full text-primary hover:bg-primary hover:text-white transition"
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>

              {/* Content */}
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-primary mb-2">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-muted rounded text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View More Button */}
        {filteredProjects.length > 6 && (
          <div className="text-center mt-12">
            <Button
              size="lg"
              variant="outline"
              onClick={() => setShowAll(!showAll)}
              className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-3"
            >
              {showAll ? 'Show Less' : 'View More Projects'}
            </Button>
          </div>
        )}

      </div>
    </section>
  );
};

export default Projects;
