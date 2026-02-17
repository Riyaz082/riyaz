import React from 'react';
import { Briefcase, Calendar, MapPin, ExternalLink, Users, Code, Award, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Experience = () => {
  const experiences = [
    {
      role: 'Java Backend Intern',
      company: 'VaultOfCodes',
      type: 'Internship',
      duration: 'July 2025 - August 2025',
      location: 'Jaipur(Remote)',
      description: 'Developed backend services using Spring Boot and built secure REST APIs for enterprise-level applications. Implemented authentication and optimized database performance.',
      achievements: [
        'Designed and developed RESTful APIs using Spring Boot',
        'Implemented JWT-based authentication with role-based access control (RBAC)',
        'Optimized SQL queries improving response time by 40%',
        'Collaborated in an Agile team using Git and GitHub'
      ],
      technologies: ['Java', 'Spring Boot', 'Spring Security', 'MySQL', 'JWT', 'Git', 'Docker'],
      projects: [
        {
          name: 'Bank Management System',
          description: 'Full-stack banking application for managing customer accounts, transactions, and authentication.',
          impact: 'Improved transaction processing efficiency and ensured secure access control.'
        }
      ]
    },
    {
      role: 'C++ Programming Intern',
      company: 'Codesoft',
      type: 'Internship',
      duration: 'September 2024 - October 2024',
      location: 'Jaipur(Remote)',
      description: 'Worked on core programming concepts, data structures, and problem-solving techniques using C++.',
      achievements: [
        'Developed console-based applications using OOP principles',
        'Implemented data structures such as stacks, queues, and linked lists',
        'Solved 50+ algorithmic problems to improve logical thinking',
        'Improved code efficiency through optimization techniques'
      ],
      technologies: ['C++', 'OOP', 'Data Structures', 'STL', 'Git'],
      projects: [
        {
          name: 'Student Management System',
          description: 'Console-based application for managing student records using file handling.',
          impact: 'Automated record management and reduced manual errors.'
        },
        {
          name: 'Banking Console Application',
          description: 'Menu-driven banking system using object-oriented programming.',
          impact: 'Simulated real-world banking operations with secure transaction logic.'
        }
      ]
    }
  ];


  // const openSourceContributions = [
  //   {
  //     project: 'Spring Boot Starter',
  //     repository: 'spring-projects/spring-boot',
  //     contributions: '3 Pull Requests',
  //     description: 'Bug fixes and documentation improvements',
  //     technologies: ['Java', 'Spring Boot', 'Maven']
  //   },
  //   {
  //     project: 'React Components Library',
  //     repository: 'react-community/awesome-react',
  //     contributions: '2 Pull Requests',
  //     description: 'Added reusable components and examples',
  //     technologies: ['React.js', 'TypeScript', 'Storybook']
  //   }
  // ];

  const hackathons = [
    {
      name: 'Smart India Hackathon 2023',
      position: 'Winner - Problem Statement #123',
      date: 'August 2023',
      project: 'Smart Traffic Management System',
      description: 'AI-powered traffic optimization system using IoT sensors and machine learning',
      technologies: ['Python', 'TensorFlow', 'IoT', 'React.js'],
      achievement: 'Won ₹1,00,000 prize money and mentorship opportunity'
    },
    {
      name: 'HackIndia 2023',
      position: 'Top 10 Finalist',
      date: 'March 2023',
      project: 'HealthCare Connect',
      description: 'Telemedicine platform connecting rural patients with urban doctors',
      technologies: ['Java', 'Spring Boot', 'React.js', 'WebRTC'],
      achievement: 'Selected among top 10 teams from 500+ participants'
    }
  ];

  // const mentoring = [
  //   {
  //     role: 'Technical Mentor',
  //     organization: 'Coding Club, College',
  //     duration: 'Sep 2022 - Apr 2024',
  //     description: 'Mentored 20+ junior students in programming and web development',
  //     achievements: [
  //       'Conducted weekly coding sessions for beginners',
  //       'Helped 15+ students secure internships',
  //       'Organized college-wide coding competitions'
  //     ]
  //   },
  //   {
  //     role: 'Open Source Contributor',
  //     organization: 'Various Projects',
  //     duration: 'Jan 2023 - Present',
  //     description: 'Active contributor to open source projects with focus on Java and React ecosystems',
  //     achievements: [
  //       '5+ accepted pull requests',
  //       'Maintained personal projects with 100+ GitHub stars',
  //       'Regular participant in Hacktoberfest'
  //     ]
  //   }
  // ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Internship': return 'bg-accent/10 text-accent border-accent';
      case 'Freelance': return 'bg-primary/10 text-primary border-primary';
      case 'Full-time': return 'bg-dev-orange/10 text-dev-orange border-dev-orange';
      default: return 'bg-muted/10 text-muted-foreground border-muted-foreground';
    }
  };

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-code">
            <span className="text-accent">&lt;</span>Professional Experience<span className="text-accent">/&gt;</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            My journey in software development through internships, freelance work, and open source contributions
          </p>
        </div>

        {/* Work Experience */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-foreground mb-8 flex items-center">
            <Briefcase className="h-8 w-8 text-primary mr-3" />
            Work Experience
          </h3>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card key={index} className="hover-lift glass-card border border-dev-border">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <CardTitle className="text-2xl text-foreground">{exp.role}</CardTitle>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getTypeColor(exp.type)}`}>
                          {exp.type}
                        </span>
                      </div>
                      <p className="text-accent font-semibold text-lg mb-2">{exp.company}</p>
                      <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-4 text-muted-foreground">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          <span className="font-mono text-sm">{exp.duration}</span>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          <span className="text-sm">{exp.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">{exp.description}</p>

                  <div>
                    <h4 className="font-semibold text-foreground mb-3 flex items-center">
                      <TrendingUp className="h-4 w-4 mr-2 text-primary" />
                      Key Achievements
                    </h4>
                    <ul className="grid md:grid-cols-2 gap-2">
                      {exp.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <Award className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground text-sm">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-3 flex items-center">
                      <Code className="h-4 w-4 mr-2 text-accent" />
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, idx) => (
                        <span key={idx} className="text-sm bg-card border border-dev-border rounded-lg px-3 py-1 font-mono hover-glow">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Major Projects</h4>
                    <div className="space-y-3">
                      {exp.projects.map((project, idx) => (
                        <div key={idx} className="border-l-2 border-primary pl-4">
                          <h5 className="font-medium text-foreground">{project.name}</h5>
                          <p className="text-muted-foreground text-sm mb-1">{project.description}</p>
                          <p className="text-accent text-sm font-medium">Impact: {project.impact}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Hackathons & Competitions */}
        {/* <div className="mb-16">
          <h3 className="text-3xl font-bold text-foreground mb-8 flex items-center">
            <Award className="h-8 w-8 text-accent mr-3" />
            Hackathons & Competitions
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {hackathons.map((hackathon, index) => (
              <Card key={index} className="hover-lift glass-card border border-dev-border">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">{hackathon.name}</CardTitle>
                  <div className="flex items-center justify-between">
                    <p className="text-accent font-semibold">{hackathon.position}</p>
                    <span className="text-muted-foreground font-mono text-sm">{hackathon.date}</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{hackathon.project}</h4>
                    <p className="text-muted-foreground text-sm">{hackathon.description}</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {hackathon.technologies.map((tech, idx) => (
                      <span key={idx} className="text-xs bg-muted text-muted-foreground rounded px-2 py-1 font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="bg-primary/5 border border-primary/20 rounded-lg p-3">
                    <p className="text-primary text-sm font-medium">{hackathon.achievement}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div> */}

        {/* Open Source Contributions */}
        {/*  <div className="mb-16">
          <h3 className="text-3xl font-bold text-foreground mb-8 flex items-center">
            <Code className="h-8 w-8 text-primary mr-3" />
            Open Source Contributions
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {openSourceContributions.map((contrib, index) => (
              <Card key={index} className="hover-lift glass-card border border-dev-border">
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">{contrib.project}</CardTitle>
                  <div className="flex items-center space-x-2">
                    <span className="text-muted-foreground font-mono text-sm">{contrib.repository}</span>
                    <ExternalLink className="h-4 w-4 text-accent" />
                  </div>
                  <span className="text-accent font-medium">{contrib.contributions}</span>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-muted-foreground text-sm">{contrib.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {contrib.technologies.map((tech, idx) => (
                      <span key={idx} className="text-xs bg-card border border-dev-border rounded px-2 py-1 font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div> */}

        {/* Mentoring & Community */}
        {/* <div>
          <h3 className="text-3xl font-bold text-foreground mb-8 flex items-center">
            <Users className="h-8 w-8 text-accent mr-3" />
            Mentoring & Community Involvement
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {mentoring.map((mentor, index) => (
              <Card key={index} className="hover-lift glass-card border border-dev-border">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">{mentor.role}</CardTitle>
                  <p className="text-accent font-semibold">{mentor.organization}</p>
                  <span className="text-muted-foreground font-mono text-sm">{mentor.duration}</span>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{mentor.description}</p>
                  
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Key Contributions</h4>
                    <ul className="space-y-1">
                      {mentor.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <Award className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground text-sm">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div> */}

        {/* Experience Summary */}
        <div className="mt-16 text-center">
          <Card className="glass-card border border-dev-border max-w-4xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Professional Growth Journey
              </h3>

              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                As a Computer Science student specializing in Java and backend development,
                I have gained hands-on experience through internships and real-world projects.
                My focus is on building secure and scalable applications using Spring Boot,
                REST APIs, Docker, and modern development practices.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">1+</div>
                  <div className="text-muted-foreground text-sm">
                    Years of Practical Learning
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-3xl font-bold text-accent">8+</div>
                  <div className="text-muted-foreground text-sm">
                    Academic & Internship Projects
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-3xl font-bold text-dev-orange">4+</div>
                  <div className="text-muted-foreground text-sm">
                    NPTEL Certifications
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">2</div>
                  <div className="text-muted-foreground text-sm">
                    Technical Internships
                  </div>
                </div>
              </div>

              <a href="/public/resume.pdf" download>
                <Button
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-mono transition-all duration-300"
                >
                  Download Resume
                </Button>
              </a>
            </CardContent>
          </Card>
        </div>
        </div>
    </section>
  );
};

export default Experience;