import React from 'react';
import { GraduationCap, Award, CheckCircle, ExternalLink, Star, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Education = () => {
  const education = [
    {
      degree: 'Bachelor of Technology in Computer Science',
      institution: 'Arya College of Engineering',
      year: '2023 - Present',
      gpa: '8.5/10',
      relevantCourses: [
        'Data Structures & Algorithms',
        'Database Management Systems',
        'Software Engineering',
        'Computer Networks',
        'Operating Systems',
        'Web Technologies'
      ],
      achievements: [
        'Dean\'s List for 6 consecutive semesters',
        'Led development team for final year project',
        'Active member of Coding Club'
      ]
    }
  ];

  const certifications = [
    {
      name: <a href="https://archive.nptel.ac.in/content/noc/NOC25/SEM2/Ecertificates/106/noc25-cs110/Course/NPTEL25CS110S35860173210651431.pdf" target="_blank">Programming in Java</a>,
      issuer: 'NPTEL',
      status: 'Completed',
      expectedDate: 'Jul-Oct 2025',
      description: 'Completed a comprehensive course on core Java programming focusing on object-oriented principles and application development.',
      skills: ['Core Java','Object-Oriented Programming (OOP)','Exception Handling','Multithreading','Collections Framework','File Handling'],
      priority: 'high'
    },
    {
      name: <a href="https://archive.nptel.ac.in/content/noc/NOC25/SEM1/Ecertificates/106/noc25-cs34/Course/NPTEL25CS34S54740100504309945.pdf" target="_blank">Fundamentals of Object Oriented Programming</a>,
      issuer: 'NPTEL',
      status: 'Completed',
      expectedDate: 'Jan-Apr 2025',
      description: 'Built a strong foundation in object-oriented programming concepts including class design, abstraction, and reusable software development.',
      skills: ['OOP Principles', 'Classes & Objects', 'Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction'],
      priority: 'high'
    },
    {
      name: <a href="https://archive.nptel.ac.in/content/noc/NOC25/SEM2/Ecertificates/106/noc25-cs145/Course/NPTEL25CS145S53740103809171028.pdf" target="_blank">Data Base Management System</a>,
      issuer: 'NPTEL',
      status: 'Completed', 
      expectedDate: 'Jul-Sep 2025',
      description: 'Developed a solid understanding of database design, normalization, and efficient data management using relational database concepts.',
      skills: ['SQL', 'Relational Databases', 'Normalization', 'ER Modeling', 'Transactions & Concurrency Control', 'Indexing'],
      priority: 'high'
    },
    {
      name: <a href="https://archive.nptel.ac.in/content/noc/NOC24/SEM1/Ecertificates/106/noc24-cs42/Course/NPTEL24CS42S55780021130588215.pdf" target="_blank">Problem Solving through Programming In C</a>,
      issuer: 'NPTEL',
      status: 'Completed', 
      expectedDate: 'Jan-Apr 2024',
      description: 'Strengthened logical thinking and problem-solving skills through structured programming concepts using C language.',
      skills: ['C Programming', 'Data Types & Operators', 'Control Structures', 'Functions', 'Arrays & Pointers', 'Problem Solving Techniques'],
      priority: 'high'
    }
  ];

  const onlineCourses = [
    {
      name: 'Complete Java Masterclass',
      platform: 'NPTEL',
      status: 'Completed',
      rating: 5,
      skills: ['Core Java', 'Advanced Java', 'JDBC', 'JPA/Hibernate']
    },
    {
      name: 'Spring Boot & Spring Framework',
      platform: 'Coursera',
      status: 'Completed',
      rating: 5,
      skills: ['Spring Boot', 'RESTful APIs', 'Spring Security', 'Testing']
    },
    {
      name: 'System Design Interview',
      platform: 'Educative',
      status: 'In Progress',
      rating: 4,
      skills: ['System Architecture', 'Scalability', 'Database Design', 'Caching']
    }
  ];

  // const gatePreparation = {
  //   examYear: '2023',
  //   score: 'AIR 2847',
  //   subjects: [
  //     'Programming & Data Structures',
  //     'Algorithms',
  //     'Theory of Computation',
  //     'Compiler Design',
  //     'Operating Systems',
  //     'Database Management Systems',
  //     'Computer Networks'
  //   ],
  //   preparation: 'Self-study with online resources and mock tests'
  // };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-primary bg-primary/5';
      case 'medium': return 'border-l-accent bg-accent/5';
      default: return 'border-l-muted-foreground bg-muted/5';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'text-primary bg-primary/10';
      case 'In Progress': return 'text-accent bg-accent/10';
      case 'Planned': return 'text-muted-foreground bg-muted/10';
      default: return 'text-muted-foreground bg-muted/10';
    }
  };

  return (
    <section id="education" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-code">
            <span className="text-accent">&lt;</span>Education & Certifications<span className="text-accent">/&gt;</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Continuous learning and academic excellence in computer science and software engineering
          </p>
        </div>

        {/* Formal Education */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-foreground mb-8 flex items-center">
            <GraduationCap className="h-8 w-8 text-primary mr-3" />
            Academic Background
          </h3>
          
          {education.map((edu, index) => (
            <Card key={index} className="hover-lift glass-card border border-dev-border">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <CardTitle className="text-2xl text-foreground mb-2">{edu.degree}</CardTitle>
                    <p className="text-accent font-semibold text-lg">{edu.institution}</p>
                  </div>
                  <div className="text-right mt-4 md:mt-0">
                    <div className="text-muted-foreground font-mono">{edu.year}</div>
                    <div className="text-primary font-bold">GPA: {edu.gpa}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Relevant Coursework</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {edu.relevantCourses.map((course, idx) => (
                      <span key={idx} className="text-sm bg-card border border-dev-border rounded-lg px-3 py-1 font-mono">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Key Achievements</h4>
                  <ul className="space-y-2">
                    {edu.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* GATE Preparation
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-foreground mb-8 flex items-center">
            <Award className="h-8 w-8 text-accent mr-3" />
            GATE Examination
          </h3>
          
          <Card className="hover-lift glass-card border border-dev-border">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground">
                Graduate Aptitude Test in Engineering (GATE) {gatePreparation.examYear}
              </CardTitle>
              <p className="text-accent font-bold text-lg">All India Rank: {gatePreparation.score}</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-semibold text-foreground mb-3">Subjects Covered</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {gatePreparation.subjects.map((subject, idx) => (
                    <span key={idx} className="text-sm bg-card border border-dev-border rounded-lg px-3 py-1 font-mono">
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Preparation Strategy</h4>
                <p className="text-muted-foreground">{gatePreparation.preparation}</p>
              </div>
            </CardContent>
          </Card>
        </div> */}

        {/* Professional Certifications */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-foreground mb-8 flex items-center">
            <Award className="h-8 w-8 text-primary mr-3" />
            Professional Certifications
          </h3>
          
          <div className="grid md:grid-cols-1 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className={`hover-lift glass-card border-l-4 ${getPriorityColor(cert.priority)}`}>
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div>
                      <CardTitle className="text-xl text-foreground mb-2">{cert.name}</CardTitle>
                      <p className="text-accent font-semibold">{cert.issuer}</p>
                    </div>
                    <div className="flex flex-col items-end mt-4 md:mt-0 space-y-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(cert.status)}`}>
                        {cert.status}
                      </span>
                      <div className="flex items-center text-muted-foreground font-mono text-sm">
                        <Calendar className="h-4 w-4 mr-1" />
                        {cert.expectedDate}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{cert.description}</p>
                  
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Key Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {cert.skills.map((skill, idx) => (
                        <span key={idx} className="text-sm bg-primary/10 text-primary rounded-lg px-3 py-1 font-mono">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Online Courses */}
        {/* <div>
          <h3 className="text-3xl font-bold text-foreground mb-8 flex items-center">
            <ExternalLink className="h-8 w-8 text-accent mr-3" />
            Online Learning & Courses
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {onlineCourses.map((course, index) => (
              <Card key={index} className="hover-lift glass-card border border-dev-border">
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">{course.name}</CardTitle>
                  <div className="flex items-center justify-between">
                    <p className="text-accent font-medium">{course.platform}</p>
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-4 w-4 ${i < course.rating ? 'text-yellow-400 fill-current' : 'text-muted-foreground'}`} 
                        />
                      ))}
                    </div>
                  </div>
                  <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${getStatusColor(course.status)}`}>
                    {course.status}
                  </span>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1">
                    {course.skills.map((skill, idx) => (
                      <span key={idx} className="text-xs bg-muted text-muted-foreground rounded px-2 py-1 font-mono">
                        {skill}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div> */}

        {/* Learning Philosophy */}
        <div className="mt-16 text-center">
          {/* <Card className="glass-card border border-dev-border max-w-4xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">Continuous Learning Philosophy</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                In the rapidly evolving field of software development, I believe in continuous learning and 
                staying updated with the latest technologies. My goal is to combine strong academic foundation 
                with industry-relevant certifications and practical experience to deliver exceptional software solutions.
              </p>
              <div className="mt-6">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-mono">
                  View All Certificates
                </Button>
              </div>
            </CardContent>
          </Card> */}
        </div>
      </div>
    </section>
  );
};

export default Education;