import {
  CheckCircle,
  Download,
  Award,
  Users,
  Coffee,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import profilePhoto from "@/assets/profile-photo.jpg";

const About = () => {
  const stats = [
    // { icon: Award, value: '50+', label: 'Projects Completed' },
    // { icon: Users, value: '30+', label: 'Happy Clients' },
    // { icon: Coffee, value: '1000+', label: 'Cups of Coffee' },
    // { icon: Clock, value: '3+', label: 'Years Experience' },
  ];

  const skills = [
    "Java & Spring Boot",
    "C & C++",
    "Python",
    "Database",
    "API Development",
    "Responsive Design",
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            ✨ "Driven by curiosity, learning every day, and building a future
            in tech." ✨
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Left side - Image */}
          <div className="text-center md:text-left">
            <img
              src={profilePhoto}
              alt="About me"
              className="w-80 h-80 rounded-2xl mx-auto md:mx-0 shadow-2xl hover-lift object-cover"
            />
          </div>

          {/* Right side - Content */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-primary">
              ✨ "Curiosity drives me, coding defines me." ✨
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I am Mohd Riyaz, who is an emotional learner and aspiring software
              developer from Jaipur. Currently, while chasing my B.Tech in
              Computer Science and Engineering in Arya College of Engineering, I
              enjoy discovering new ideas, solving problems and constantly
              improving myself.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Beyond academics, I like to travel and search for new places,
              which inspires creativity and fresh approach in my journey. With
              dedication and a positive mentality, my purpose is to develop both
              individual and professional, making meaningful contributions to
              the technical world.
            </p>

            {/* Skills List */}
            <div className="grid grid-cols-2 gap-3 mt-6">
              {skills.map((skill, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle size={20} className="text-accent" />
                  <span className="text-foreground">{skill}</span>
                </div>
              ))}
            </div>

            {/* Download Resume Button */}
            <a href="/public/resume.pdf" download>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground mt-6"
              >
                <Download size={20} className="mr-2" />
                Download Resume
              </Button>
            </a>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center hover-lift">
              <CardContent className="p-6">
                <stat.icon size={48} className="text-accent mx-auto mb-4" />
                <div className="text-3xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
