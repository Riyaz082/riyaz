import React, { useState, useEffect } from 'react';
import {
  Github,
  Linkedin,
  Instagram,
  Code2,
  Terminal
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [matrixColumns, setMatrixColumns] = useState<
    Array<{ id: number; left: number; delay: number }>
  >([]);

  const tagline = 'Building scalable solutions with clean code';
  const name = "Hi, I'm Mohd Riyaz";
  const title = 'Software Engineer';

  const techStack = [
    { name: 'Java', icon: '☕' },
    { name: 'Spring Boot', icon: '🍃' },
    { name: 'C++', icon: '⚙️' },
    { name: 'React', icon: '⚛️' },
    { name: 'Spring Security', icon: '🔐' },
    { name: 'MySQL', icon: '🗄️' }
  ];

  useEffect(() => {
    setIsVisible(true);

    const columns = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5
    }));
    setMatrixColumns(columns);
  }, []);

  useEffect(() => {
    if (currentIndex < tagline.length) {
      const timer = setTimeout(() => {
        setTypedText(tagline.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, tagline]);

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const MatrixRain = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {matrixColumns.map((column) => (
        <div
          key={column.id}
          className="absolute text-green-500 text-xs animate-fall"
          style={{
            left: `${column.left}%`,
            animationDelay: `${column.delay}s`,
            animationDuration: `${8 + Math.random() * 4}s`
          }}
        >
          {Array.from({ length: 15 }, (_, i) => (
            <div key={i} style={{ opacity: 1 - i * 0.1 }}>
              {String.fromCharCode(0x30a0 + Math.random() * 96)}
            </div>
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#020617]"
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

      {/* Matrix Effect */}
      <MatrixRain />

      {/* Main Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div
          className={`transition-all duration-1000 ${
            isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="text-center max-w-4xl mx-auto">

            {/* Name */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white mb-4">
              {name.split('Mohd Riyaz')[0]}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent animate-pulse">
                Mohd Riyaz
              </span>
            </h1>

            {/* Title */}
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-cyan-400 mb-6">
              {title}
            </h2>

            {/* Tagline */}
            <p className="text-base sm:text-lg text-gray-400 font-mono min-h-[1.5rem] mb-8">
              <span className="border-r-2 border-cyan-400 animate-pulse">
                {typedText}
              </span>
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap justify-center gap-8 mb-10">
              {techStack.map((tech, index) => (
                <div
                  key={tech.name}
                  className="flex flex-col items-center hover:scale-110 transition-transform duration-300 cursor-pointer"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="text-4xl drop-shadow-lg">
                    {tech.icon}
                  </div>
                  <span className="text-sm mt-2 text-gray-400 font-mono">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <Button
                onClick={scrollToProjects}
                size="lg"
                className="px-8 py-3 text-lg font-semibold rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 transition-transform duration-300"
              >
                <Code2 className="w-5 h-5 mr-2" />
                View Projects
              </Button>

              <Button
                onClick={scrollToContact}
                variant="outline"
                size="lg"
                className="px-8 py-3 text-lg font-semibold rounded-xl border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300"
              >
                <Terminal className="w-5 h-5 mr-2" />
                Contact Me
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex justify-center space-x-6">
              <a
                href="https://github.com/Riyaz082"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cyan-400 transition duration-300 hover:scale-125"
              >
                <Github size={30} />
              </a>

              <a
                href="https://www.linkedin.com/in/mohd-riyaz-aa016027b"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cyan-400 transition duration-300 hover:scale-125"
              >
                <Linkedin size={30} />
              </a>

              <a
                href="https://www.instagram.com/riyaz_008__"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cyan-400 transition duration-300 hover:scale-125"
              >
                <Instagram size={30} />
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
