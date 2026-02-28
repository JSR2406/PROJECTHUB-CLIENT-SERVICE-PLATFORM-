'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Zap, ArrowRight, Check, Star, Globe, ShoppingCart,
  Calendar, Palette, Code, Shield, Clock, Users,
  ChevronDown, Sparkles, Phone, Mail, MapPin,
  MessageSquare, CheckCircle, TrendingUp, Award,
  ExternalLink, Github
} from 'lucide-react';
import styles from './home.module.css';

const SERVICES = [
  { icon: Globe, title: 'Business Websites', desc: 'Professional websites that convert visitors into customers', price: 'From ₹6,000' },
  { icon: ShoppingCart, title: 'E-Commerce Stores', desc: 'Full-featured online stores with payment integration', price: 'From ₹15,000' },
  { icon: Calendar, title: 'Booking Systems', desc: 'Smart appointment scheduling with reminders', price: 'From ₹8,000' },
  { icon: Palette, title: 'Portfolio Sites', desc: 'Stunning showcases for creatives and freelancers', price: 'From ₹5,000' },
  { icon: Code, title: 'Custom Web Apps', desc: 'Tailored solutions built to your exact needs', price: 'From ₹25,000' },
  { icon: MessageSquare, title: 'WhatsApp Integration', desc: 'Reach customers on their favorite platform', price: 'Included' },
];

const STATS = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '40+', label: 'Happy Clients' },
  { value: '4.9', label: 'Average Rating' },
  { value: '3-5', label: 'Day Delivery' },
];

const TESTIMONIALS = [
  { name: 'Rajesh Sharma', company: 'Sharma Electronics', text: 'ProjectHub delivered our e-commerce store in just 5 days. The quality and attention to detail exceeded our expectations!', rating: 5 },
  { name: 'Dr. Priya Patel', company: 'Patel Dental Clinic', text: 'The appointment system has transformed how we manage patient bookings. Highly recommend!', rating: 5 },
  { name: 'Vikram Gupta', company: 'Gupta Construction', text: 'Professional, fast, and affordable. Our website looks incredible and drives real business results.', rating: 5 },
];

const PORTFOLIO_PROJECTS = [
  {
    title: 'E-Commerce Store',
    category: 'Online Shopping',
    image: '/projects/ecommerce.png',
    github: 'https://github.com/JSR2406/E-commerce-store-',
    demo: 'https://ecommerce-store-invicis-projects.vercel.app',
  },
  {
    title: 'Doctor Clinic Appointment',
    category: 'Healthcare Booking',
    image: '/projects/clinic.png',
    github: 'https://github.com/JSR2406/DOCTOR-CLINIC-APPOINTMENT-WEBSITE-',
    demo: 'https://clinic-pwa-invicis-projects.vercel.app',
  },
  {
    title: 'Roomfinder Website',
    category: 'Real Estate Platform',
    image: '/projects/roomfinder.png',
    github: 'https://github.com/JSR2406/Roomfinder-Website',
    demo: null,
  }
];

const CHATBOT_PROJECTS = [
  {
    title: 'Student Query Chatbot',
    category: 'AI Assistant',
    image: '/projects/chatbot.png',
    github: 'https://github.com/JSR2406/Student-Query-Chatbot-',
    demo: null,
  }
];

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <div className={styles.home}>
      {/* Navbar */}
      <nav className={`${styles.navbar} ${scrolled ? styles.navScrolled : ''}`}>
        <div className={styles.navContent}>
          <div className={styles.navBrand}>
            <div className={styles.logoIcon}><Zap size={20} /></div>
            <span className={styles.logoText}>ProjectHub</span>
          </div>
          <div className={styles.navLinks}>
            <a href="#services" className={styles.navLink}>Services</a>
            <a href="#portfolio" className={styles.navLink}>Portfolio</a>
            <a href="#chatbots" className={styles.navLink}>Chatbots</a>
            <a href="#process" className={styles.navLink}>Process</a>
            <a href="#testimonials" className={styles.navLink}>Reviews</a>
            <a href="#contact" className={styles.navLink}>Contact</a>
          </div>
          <div className={styles.navActions}>
            <Link href="/portal" className="btn btn-primary">
              Client Portal <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <div className={styles.heroGlow1} />
          <div className={styles.heroGlow2} />
          <div className={styles.heroGrid} />
        </div>
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <Sparkles size={14} />
            <span>Web Development Agency for Indian SMBs</span>
          </div>
          <h1 className={styles.heroTitle}>
            Build Your Dream<br />
            <span className="gradient-text">Website Today</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Professional websites, e-commerce stores, and web applications
            built with modern technologies. Fast delivery, affordable prices,
            and 100% client satisfaction.
          </p>
          <div className={styles.heroActions}>
            <Link href="/portal/new-project" className={`btn btn-primary btn-lg ${styles.heroCta}`}>
              Start Your Project <ArrowRight size={16} />
            </Link>
            <a href="#services" className="btn btn-secondary btn-lg">
              Our Services <ChevronDown size={16} />
            </a>
          </div>
          <div className={styles.heroStats}>
            {STATS.map((stat) => (
              <div key={stat.label} className={styles.heroStat}>
                <span className={styles.heroStatValue}>{stat.value}</span>
                <span className={styles.heroStatLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>Our Services</span>
            <h2 className={styles.sectionTitle}>Everything You Need to <span className="gradient-text">Go Online</span></h2>
            <p className={styles.sectionDesc}>From simple landing pages to complex web applications, we have you covered.</p>
          </div>
          <div className={styles.servicesGrid}>
            {SERVICES.map((service, i) => (
              <div key={service.title} className={styles.serviceCard} style={{ animationDelay: `${i * 100}ms` }}>
                <div className={styles.serviceIconWrap}>
                  <service.icon size={28} />
                </div>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceDesc}>{service.desc}</p>
                <span className={styles.servicePrice}>{service.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className={styles.section} style={{ background: 'var(--bg-card)' }}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>Our Work</span>
            <h2 className={styles.sectionTitle}>Featured <span className="gradient-text">Web Projects</span></h2>
            <p className={styles.sectionDesc}>Explore some of our recent web applications and platforms built with modern technologies.</p>
          </div>
          <div className={styles.portfolioGrid}>
            {PORTFOLIO_PROJECTS.map((project, i) => (
              <div key={project.title} className={styles.portfolioCard} style={{ animationDelay: `${i * 150}ms` }}>
                <div className={styles.portfolioImageWrap}>
                  <Image src={project.image} alt={project.title} fill className={styles.portfolioImage} />
                  <div className={styles.portfolioOverlay}>
                    <div className={styles.portfolioActions}>
                      {project.demo && (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" className={styles.portfolioActionBtn} title="Live Demo">
                          <ExternalLink size={20} />
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className={styles.portfolioActionBtn} title="Source Code">
                          <Github size={20} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                <div className={styles.portfolioContent}>
                  <span className={styles.portfolioCategory}>{project.category}</span>
                  <h3 className={styles.portfolioTitle}>{project.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chatbots */}
      <section id="chatbots" className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>AI & Automations</span>
            <h2 className={styles.sectionTitle}>Custom <span className="gradient-text">Chatbots</span></h2>
            <p className={styles.sectionDesc}>Intelligent autonomous conversational agents designed to improve engagement and support.</p>
          </div>
          <div className={styles.portfolioGrid}>
            {CHATBOT_PROJECTS.map((project, i) => (
              <div key={project.title} className={styles.portfolioCard} style={{ animationDelay: `${i * 150}ms` }}>
                <div className={styles.portfolioImageWrap}>
                  <Image src={project.image} alt={project.title} fill className={styles.portfolioImage} />
                  <div className={styles.portfolioOverlay}>
                    <div className={styles.portfolioActions}>
                      {project.demo && (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" className={styles.portfolioActionBtn} title="Live Demo">
                          <ExternalLink size={20} />
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className={styles.portfolioActionBtn} title="Source Code">
                          <Github size={20} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                <div className={styles.portfolioContent}>
                  <span className={styles.portfolioCategory}>{project.category}</span>
                  <h3 className={styles.portfolioTitle}>{project.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className={styles.section} style={{ background: 'rgba(139,92,246,0.03)' }}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>How It Works</span>
            <h2 className={styles.sectionTitle}>Simple <span className="gradient-text">4-Step Process</span></h2>
          </div>
          <div className={styles.processGrid}>
            {[
              { num: '01', title: 'Choose Service', desc: 'Select the type of website or app you need', icon: CheckCircle },
              { num: '02', title: 'Share Requirements', desc: 'Tell us about your business and preferences', icon: MessageSquare },
              { num: '03', title: 'We Build', desc: 'Our team creates your project with care', icon: Code },
              { num: '04', title: 'Go Live', desc: 'Review, approve, and launch your website', icon: TrendingUp },
            ].map((step, i) => (
              <div key={step.num} className={styles.processStep} style={{ animationDelay: `${i * 150}ms` }}>
                <div className={styles.processNum}>{step.num}</div>
                <div className={styles.processIcon}><step.icon size={24} /></div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>Why ProjectHub</span>
            <h2 className={styles.sectionTitle}>Built for <span className="gradient-text">Indian Businesses</span></h2>
          </div>
          <div className={styles.featuresGrid}>
            {[
              { icon: Clock, title: 'Fast Delivery', desc: 'Most projects delivered in 3-7 days' },
              { icon: Shield, title: 'Quality Guaranteed', desc: 'Free revisions until you are 100% satisfied' },
              { icon: Users, title: 'Dedicated Support', desc: 'WhatsApp and email support throughout' },
              { icon: Award, title: 'Modern Tech', desc: 'Built with React, Next.js, and best practices' },
            ].map((feat) => (
              <div key={feat.title} className={styles.featureCard}>
                <div className={styles.featureIcon}><feat.icon size={24} /></div>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className={styles.section} style={{ background: 'rgba(6,182,212,0.03)' }}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>Testimonials</span>
            <h2 className={styles.sectionTitle}>Trusted by <span className="gradient-text">Happy Clients</span></h2>
          </div>
          <div className={styles.testimonialGrid}>
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className={styles.testimonialCard}>
                <div className={styles.testimonialStars}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={16} fill="#F59E0B" color="#F59E0B" />
                  ))}
                </div>
                <p className={styles.testimonialText}>&ldquo;{t.text}&rdquo;</p>
                <div className={styles.testimonialAuthor}>
                  <div className={styles.testimonialAvatar}>{t.name.charAt(0)}</div>
                  <div>
                    <span className={styles.testimonialName}>{t.name}</span>
                    <span className={styles.testimonialCompany}>{t.company}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaInner}>
          <h2>Ready to Build Your Dream Website?</h2>
          <p>Get started in 5 minutes. No commitment required.</p>
          <Link href="/portal/new-project" className={`btn btn-primary btn-lg ${styles.ctaBtn}`}>
            Start Your Project <Zap size={16} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <div className={styles.footerLogo}>
              <div className={styles.logoIcon}><Zap size={18} /></div>
              <span className={styles.logoText}>ProjectHub</span>
            </div>
            <p>Modern web development for Indian SMBs.</p>
          </div>
          <div className={styles.footerLinks}>
            <h4>Services</h4>
            <a href="#">Business Websites</a>
            <a href="#">E-Commerce Stores</a>
            <a href="#">Booking Systems</a>
            <a href="#">Custom Web Apps</a>
          </div>
          <div className={styles.footerLinks}>
            <h4>Company</h4>
            <a href="#">About</a>
            <a href="#">Portfolio</a>
            <a href="#">Contact</a>
            <a href="#">Privacy</a>
          </div>
          <div className={styles.footerLinks}>
            <h4>Contact</h4>
            <a href="#"><Mail size={14} /> hello@projecthub.in</a>
            <a href="#"><Phone size={14} /> +91 76973 47683</a>
            <a href="#"><MapPin size={14} /> India</a>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>© 2026 ProjectHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
