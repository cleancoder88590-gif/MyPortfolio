import { useEffect, useRef } from 'react';
import Typewriter from '@/components/typewriter';
import ImageSlider from '@/components/image-slider';
import Timeline from '@/components/timeline';
import MagicDust from '@/components/magic-dust';
import ScrollToTop from '@/components/scroll-to-top';

export default function Home() {
  const observerRef = useRef<IntersectionObserver>();

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  const sliderImages = [
    {
      src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600",
      alt: "Blockchain Development Workspace"
    },
    {
      src: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600",
      alt: "DeFi Trading Interface"
    },
    {
      src: "https://images.unsplash.com/photo-1516245834210-c4c142787335?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600",
      alt: "Smart Contract Development"
    },
    {
      src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600",
      alt: "Modern Development Office"
    }
  ];

  const timelineItems = [
    {
      id: 'bitkub',
      title: 'Blockchain Developer',
      company: 'Bitkub',
      location: 'Bangkok, Thailand (Remote)',
      period: 'Jan 2021 – Dec 2023',
      description: [
        'Developed and deployed smart contracts on Bitkub Chain using Solidity and Hardhat',
        'Built Web3.js and Ethers.js frontend applications for dApps with responsive UI',
        'Implemented wallet integrations and token management features',
        'Collaborated with international teams on blockchain architecture'
      ],
      side: 'left' as const
    },
    {
      id: 'galionex',
      title: 'Founder & Blockchain Strategist',
      company: 'Galionex',
      location: 'Charleston, USA (Remote)',
      period: 'Jan 2019 – Dec 2020',
      description: [
        'Developed cryptocurrency investment platform with algorithmic trading',
        'Integrated DeFi protocols and blockchain-based transaction processing',
        'Created token contracts, staking mechanisms, and NFT marketplaces',
        'Provided strategic guidance on blockchain solutions for global users'
      ],
      side: 'right' as const
    },
    {
      id: 'upstream',
      title: 'Blockchain Developer',
      company: 'Upstream',
      location: 'Istanbul, Turkey',
      period: 'Jan 2018 – Dec 2018',
      description: [
        'Developed blockchain-based loyalty and reward systems for telecom clients',
        'Built smart contracts and integrated Ethereum-based token solutions',
        'Assisted in backend Node.js APIs and React frontends for dApp dashboards'
      ],
      side: 'left' as const
    },
    {
      id: 'innotech',
      title: 'Full-Stack Blockchain Developer',
      company: 'InnoTech',
      location: 'Istanbul, Turkey',
      period: 'Jan 2016 – Dec 2017',
      description: [
        'Developed decentralized applications for supply chain tracking using Ethereum',
        'Integrated NFT-based asset management and tokenized inventory tracking',
        'Implemented CI/CD pipelines and tested smart contracts for security'
      ],
      side: 'right' as const
    },
    {
      id: 'sdlc',
      title: 'Blockchain Game Developer',
      company: 'SDLC Corp',
      location: 'Istanbul, Turkey',
      period: 'Jul 2015 – Dec 2015',
      description: [
        'Developed blockchain-based games integrating Ethereum smart contracts',
        'Implemented NFT functionalities for in-game asset ownership and trading',
        'Managed backend services and APIs to support high-performance applications'
      ],
      side: 'left' as const
    }
  ];

  const skills = [
    {
      icon: 'fab fa-ethereum',
      title: 'Blockchain & Smart Contracts',
      color: 'primary',
      tags: ['Ethereum', 'Solidity', 'Web3.js', 'Hardhat', 'DeFi', 'NFT']
    },
    {
      icon: 'fab fa-react',
      title: 'Frontend Development',
      color: 'accent',
      tags: ['React.js', 'Angular', 'Vue.js', 'TypeScript', 'JavaScript']
    },
    {
      icon: 'fas fa-server',
      title: 'Backend & DevOps',
      color: 'primary',
      tags: ['Node.js', 'REST APIs', 'GraphQL', 'AWS', 'Docker']
    },
    {
      icon: 'fas fa-database',
      title: 'Databases & Tools',
      color: 'accent',
      tags: ['PostgreSQL', 'MongoDB', 'Redis', 'Git', 'Agile']
    }
  ];

  const projects = [
    {
      id: 'defi-platform',
      title: 'DeFi Trading Platform',
      description: 'Advanced cryptocurrency trading platform with algorithmic strategies and portfolio optimization built for Galionex.',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
      tags: ['Solidity', 'React'],
      link: '#'
    },
    {
      id: 'nft-marketplace',
      title: 'NFT Marketplace',
      description: 'Comprehensive NFT trading platform with smart contract integration, supporting ERC-721 and ERC-1155 standards.',
      image: 'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
      tags: ['Web3.js', 'IPFS'],
      link: '#'
    },
    {
      id: 'supply-chain',
      title: 'Supply Chain Tracker',
      description: 'Blockchain-based supply chain management system with real-time tracking and transparency for enterprise clients.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
      tags: ['Ethereum', 'Node.js'],
      link: '#'
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden relative">
      <MagicDust />
      
      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex flex-col justify-center items-center relative z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          {/* Animated Name */}
          <h1 className="text-6xl md:text-8xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            <Typewriter text="Emre Yılmaz" />
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto fade-in-up">
            Full-Stack Blockchain Developer specializing in decentralized applications, smart contracts, and Web3 solutions
          </p>

          {/* Image Slider */}
          <ImageSlider 
            images={sliderImages}
            className="max-w-4xl mx-auto mb-8 fade-in-up"
          />

          {/* Location & Contact */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-muted-foreground fade-in-up">
            <div className="flex items-center gap-2" data-testid="hero-location">
              <i className="fas fa-map-marker-alt text-accent"></i>
              <span>Istanbul, Turkey</span>
            </div>
            <div className="flex items-center gap-2" data-testid="hero-email">
              <i className="fas fa-envelope text-accent"></i>
              <span>seniordev8859@gmail.com</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-card/30 relative z-10">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 fade-in-up" data-testid="about-title">About Me</h2>
            <div className="bg-card rounded-xl p-8 shadow-xl fade-in-up">
              <p className="text-lg leading-relaxed text-center" data-testid="about-description">
                I am a passionate Full-Stack Blockchain Developer with over seven years of experience building cutting-edge decentralized applications, smart contracts, and blockchain-based solutions. I specialize in Ethereum ecosystem development, with deep expertise in Solidity, Web3.js, and cloud infrastructure. My focus is on creating secure, scalable, and high-performance solutions that drive innovation in DeFi, NFTs, gaming, and enterprise blockchain applications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="py-20 relative z-10">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 fade-in-up" data-testid="experience-title">Professional Journey</h2>
          <Timeline items={timelineItems} />
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-card/30 relative z-10">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 fade-in-up" data-testid="skills-title">Technical Expertise</h2>
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skills.map((skill, index) => (
              <div key={skill.title} className="bg-card rounded-xl p-6 shadow-xl fade-in-up" data-testid={`skill-${index}`}>
                <div className={`text-${skill.color} text-3xl mb-4`}>
                  <i className={skill.icon}></i>
                </div>
                <h3 className="text-xl font-bold mb-4">{skill.title}</h3>
                <div className="space-y-2 text-sm">
                  {skill.tags.map((tag) => (
                    <span 
                      key={tag}
                      className={`inline-block bg-${skill.color}/20 text-${skill.color} px-3 py-1 rounded-full mr-2 mb-2`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 relative z-10">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 fade-in-up" data-testid="projects-title">Featured Projects</h2>
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={project.id} className="project-card bg-card rounded-xl overflow-hidden shadow-xl fade-in-up" data-testid={`project-${index}`}>
                <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3" data-testid={`project-title-${index}`}>{project.title}</h3>
                  <p className="text-muted-foreground mb-4" data-testid={`project-description-${index}`}>{project.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-primary font-semibold cursor-pointer hover:text-accent transition-colors" data-testid={`project-link-${index}`}>
                      View Project →
                    </span>
                    <div className="flex gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="bg-primary/20 text-primary px-2 py-1 rounded text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section id="education" className="py-20 bg-card/30 relative z-10">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 fade-in-up" data-testid="education-title">Education & Certifications</h2>
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            <div className="bg-card rounded-xl p-8 shadow-xl fade-in-up" data-testid="education-section">
              <div className="text-primary text-4xl mb-4">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <h3 className="text-2xl font-bold mb-4">Education</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-semibold" data-testid="education-degree">Bachelor of Science in Computer Science</h4>
                  <p className="text-muted-foreground" data-testid="education-university">Boğaziçi University, Istanbul</p>
                  <p className="text-sm text-accent" data-testid="education-year">Graduated 2015</p>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-xl p-8 shadow-xl fade-in-up" data-testid="certifications-section">
              <div className="text-accent text-4xl mb-4">
                <i className="fas fa-certificate"></i>
              </div>
              <h3 className="text-2xl font-bold mb-4">Certifications</h3>
              <div className="space-y-4">
                <div data-testid="cert-ethereum">
                  <h4 className="text-lg font-semibold">Certified Ethereum Developer</h4>
                  <p className="text-muted-foreground">ConsenSys Academy</p>
                </div>
                <div data-testid="cert-blockchain">
                  <h4 className="text-lg font-semibold">Blockchain Specialization</h4>
                  <p className="text-muted-foreground">Coursera</p>
                </div>
                <div data-testid="cert-solidity">
                  <h4 className="text-lg font-semibold">Solidity Smart Contract Developer</h4>
                  <p className="text-muted-foreground">Udemy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 relative z-10">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 fade-in-up" data-testid="contact-title">Get In Touch</h2>
          <div className="max-w-4xl mx-auto">
            <div className="bg-card rounded-xl p-8 shadow-xl fade-in-up">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold mb-6" data-testid="contact-subtitle">Let's work together</h3>
                  <p className="text-muted-foreground mb-6" data-testid="contact-description">
                    I'm always open to discussing new opportunities, innovative projects, and collaborations in the blockchain space. Whether you're looking to build a DeFi platform, NFT marketplace, or enterprise blockchain solution, I'd love to hear from you.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4" data-testid="contact-email">
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                        <i className="fas fa-envelope text-primary-foreground"></i>
                      </div>
                      <div>
                        <p className="font-semibold">Email</p>
                        <p className="text-muted-foreground">seniordev8859@gmail.com</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4" data-testid="contact-location">
                      <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                        <i className="fas fa-map-marker-alt text-accent-foreground"></i>
                      </div>
                      <div>
                        <p className="font-semibold">Location</p>
                        <p className="text-muted-foreground">Istanbul, Turkey</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4" data-testid="contact-availability">
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                        <i className="fas fa-clock text-primary-foreground"></i>
                      </div>
                      <div>
                        <p className="font-semibold">Availability</p>
                        <p className="text-muted-foreground">Open to remote opportunities</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl p-8">
                    <div className="text-6xl mb-4">
                      <i className="fas fa-handshake text-primary"></i>
                    </div>
                    <h4 className="text-xl font-bold mb-4" data-testid="contact-cta-title">Ready to collaborate?</h4>
                    <p className="text-muted-foreground" data-testid="contact-cta-description">
                      Let's discuss how we can build the future of decentralized technology together.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ScrollToTop />
    </div>
  );
}
