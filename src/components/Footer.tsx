import { Github, Linkedin, Mail, Heart, ChevronUp, Instagram } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, url: 'https://github.com/Riyaz082', label: 'GitHub' },
    { icon: Linkedin, url: 'https://www.linkedin.com/in/mohd-riyaz-aa016027b', label: 'LinkedIn' },
    { icon: Mail, url: 'mailto:mohdriyaz8209@gmail.com', label: 'Email' },
    { icon: Instagram, url: 'https://www.instagram.com/riyaz_008__?igsh=MWc3dXNzdXFuYmRqbA==', label: 'Instagram' },

  ];

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-primary text-primary-foreground">
      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-accent hover:bg-accent/90 text-white p-3 rounded-full shadow-lg hover-lift transition-all duration-300"
        aria-label="Back to top"
      >
        <ChevronUp size={24} />
      </button>

      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand & Description */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">Mohd Riyaz</h3>
            <p className="text-primary-foreground/80 leading-relaxed">
             “Passionate developer dedicated to crafting digital experiences that solve real-world problems and bring value to users.”
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/60 hover:text-accent transition-colors duration-300 hover-lift"
                  aria-label={social.label}
                >
                  <social.icon size={24} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-primary-foreground/80 hover:text-accent transition-colors duration-300 text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Get In Touch</h4>
            <div className="space-y-2 text-primary-foreground/80">
              <p>Jaipur, Rajasthan</p>
              <p>mohdriyaz8209@gmail.com</p>
              <p>+91 8209711034</p>
            </div>
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-accent/20 rounded-full">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm">Available for new projects</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 text-primary-foreground/80">
            <span>© {currentYear} Mohd Riyaz </span>
            {/* <Heart size={16} className="text-red-400 fill-current" /> */}
            <span>All Right Resolve</span>
          </div>
          <div className="mt-4 md:mt-0 text-sm text-primary-foreground/60">
            {/* Built with React, TypeScript & Tailwind CSS */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;