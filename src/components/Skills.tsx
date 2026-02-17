import { Code, Palette, Database, Globe, Smartphone, Zap, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Skills = () => {
  const skillCategories = [
  {
    icon: Code,
    title: 'Frontend Development',
    description: 'Building modern and responsive user interfaces',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'React',
      'Tailwind CSS',
      'Bootstrap'
    ],
    color: 'text-blue-500'
  },
  {
    icon: Database,
    title: 'Backend Development',
    description: 'Developing secure and scalable server-side applications',
    skills: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'Hibernate / JPA',
      'REST APIs',
      'Microservices Architecture'
    ],
    color: 'text-green-500'
  },
  {
    icon: Globe,
    title: 'Databases & Caching',
    description: 'Working with relational and NoSQL databases',
    skills: [
      'MySQL',
      'PostgreSQL',
      'MongoDB',
      'Redis'
    ],
    color: 'text-orange-500'
  },
  {
    icon: Smartphone,
    title: 'DevOps & Cloud',
    description: 'Containerization, orchestration and deployment',
    skills: [
      'Docker',
      'Kubernetes',
      'CI/CD',
      'GitHub Actions',
      'AWS (Basics)'
    ],
    color: 'text-pink-500'
  },
  {
    icon: Zap,
    title: 'Tools & Practices',
    description: 'Development tools and methodologies',
    skills: [
      'Git & GitHub',
      'Maven',
      'Postman',
      'JUnit',
      'Agile / Scrum'
    ],
    color: 'text-yellow-500'
  },
  {
  icon: Shield,
  title: 'Security & Authentication',
  description: 'Implementing secure authentication and authorization mechanisms',
  skills: [
    'Spring Security',
    'JWT Authentication',
    'OAuth2',
    'Role-Based Access Control (RBAC)',
    'Password Encryption (BCrypt)'
  ],
  color: 'text-red-500'
}
];

  // const techStack = [
  //   { name: 'JavaScript', level: 95 },
  //   { name: 'React', level: 90 },
  //   { name: 'TypeScript', level: 85 },
  //   { name: 'Node.js', level: 80 },
  //   { name: 'Python', level: 75 },
  //   { name: 'PostgreSQL', level: 85 }
  // ];

  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Skills
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            I offer a comprehensive range of development services using cutting-edge technologies
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <Card key={index} className="hover-lift group cursor-pointer border-0 shadow-lg">
              <CardHeader className="text-center pb-4">
                <category.icon 
                  size={48} 
                  className={`mx-auto mb-4 ${category.color} group-hover:scale-110 transition-transform duration-300`} 
                />
                <CardTitle className="text-xl font-bold text-primary">
                  {category.title}
                </CardTitle>
                <p className="text-muted-foreground text-sm">
                  {category.description}
                </p>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span 
                      key={skillIndex}
                      className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Technology Proficiency */}
        {/* <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-primary text-center mb-12">
            Technology Proficiency
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {techStack.map((tech, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-foreground">{tech.name}</span>
                  <span className="text-muted-foreground">{tech.level}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-3">
                  <div 
                    className="bg-accent h-3 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${tech.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default Skills;