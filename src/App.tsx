/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Cloud, 
  Code, 
  Database, 
  Cpu, 
  CheckCircle2, 
  Globe2, 
  Users2, 
  History, 
  ShieldCheck,
  ArrowRight,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Approach', href: '#approach' },
    { name: 'Global Presence', href: '#global' },
    { name: 'About', href: '#about' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-ibm-blue flex items-center justify-center">
            <Cloud className="text-white w-5 h-5" />
          </div>
          <span className={`font-bold text-xl tracking-tight ${!isScrolled ? 'text-ibm-dark' : 'text-ibm-dark'}`}>
            Cloud Tech <span className="text-ibm-blue font-light">International</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium hover:text-ibm-blue transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-ibm-blue text-white px-6 py-2 text-sm font-medium hover:bg-blue-700 transition-all">
            Contact Us
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-ibm-dark"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl md:hidden border-t border-gray-100"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-medium py-2 border-b border-gray-50"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-ibm-blue text-white w-full py-4 font-medium mt-4">
                Contact Us
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-light leading-tight mb-6">
              Accelerating <span className="font-semibold text-ibm-blue">Digital Evolution</span> for Global Enterprise
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-lg leading-relaxed">
              Cloud Tech International delivers high-performance Software Development, Cloud, Data, and AI solutions with a legacy of excellence and a 99.5% SLA guarantee.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-ibm-blue text-white px-8 py-4 text-lg font-medium flex items-center gap-2 hover:bg-blue-700 transition-all group">
                Explore Services <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border border-ibm-dark text-ibm-dark px-8 py-4 text-lg font-medium hover:bg-ibm-dark hover:text-white transition-all">
                Our Legacy
              </button>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden md:block relative"
          >
            <div className="aspect-square bg-ibm-gray rounded-sm relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000" 
                alt="Technology background" 
                className="object-cover w-full h-full opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-ibm-blue/20 to-transparent"></div>
            </div>
            {/* Floating Stat Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 shadow-2xl border-l-4 border-ibm-blue">
              <div className="text-4xl font-bold text-ibm-blue">99.5%</div>
              <div className="text-sm uppercase tracking-widest font-semibold text-gray-500">SLA Guarantee</div>
            </div>
          </motion.div>
        </div>
      </div>
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-ibm-gray -z-0 hidden lg:block"></div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: 'Years of Legacy', value: '5+', icon: History },
    { label: 'Happy Customers', value: '100+', icon: Users2 },
    { label: 'Global Presence', value: '6', icon: Globe2 },
    { label: 'Service SLA', value: '99.5%', icon: ShieldCheck },
  ];

  return (
    <section className="bg-ibm-dark text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="text-center lg:text-left"
            >
              <stat.icon className="w-6 h-6 text-ibm-blue mb-4 mx-auto lg:mx-0" />
              <div className="text-4xl md:text-5xl font-light mb-2">{stat.value}</div>
              <div className="text-sm text-gray-400 uppercase tracking-widest font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: 'Software Development',
      description: 'Custom enterprise applications built with modern architectures and scalable frameworks.',
      icon: Code,
      color: 'bg-blue-50'
    },
    {
      title: 'Cloud & DevOps',
      description: 'Seamless migration, infrastructure automation, and 24/7 managed cloud services.',
      icon: Cloud,
      color: 'bg-indigo-50'
    },
    {
      title: 'Data Engineering',
      description: 'Robust data pipelines, warehousing, and real-time analytics for data-driven decisions.',
      icon: Database,
      color: 'bg-cyan-50'
    },
    {
      title: 'Artificial Intelligence',
      description: 'Advanced ML models, generative AI, and cognitive automation to transform operations.',
      icon: Cpu,
      color: 'bg-violet-50'
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-sm font-semibold text-ibm-blue uppercase tracking-[0.3em] mb-4">Core Capabilities</h2>
          <h3 className="text-4xl md:text-5xl font-light">Our Specialized <span className="font-semibold">Services</span></h3>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200 border border-gray-200">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white p-10 hover:bg-ibm-gray transition-colors group cursor-pointer">
              <service.icon className="w-10 h-10 text-ibm-blue mb-8 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl font-semibold mb-4">{service.title}</h4>
              <p className="text-gray-600 mb-8 leading-relaxed">
                {service.description}
              </p>
              <div className="flex items-center text-ibm-blue font-medium text-sm group-hover:translate-x-2 transition-transform">
                Learn more <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Approach = () => {
  const steps = [
    { name: 'Assess', desc: 'Thorough evaluation of current infrastructure and business goals.' },
    { name: 'Recommend', desc: 'Strategic roadmap and technology selection tailored to your needs.' },
    { name: 'Implement', desc: 'Agile execution and seamless integration of solutions.' },
    { name: 'Maintain', desc: 'Continuous optimization and 24/7 support with 99.5% SLA.' },
  ];

  return (
    <section id="approach" className="py-24 bg-ibm-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-semibold text-ibm-blue uppercase tracking-[0.3em] mb-4">Our Methodology</h2>
            <h3 className="text-4xl md:text-5xl font-light mb-8">The <span className="font-semibold">Success Framework</span></h3>
            <p className="text-lg text-gray-600 mb-12">
              We follow a rigorous, client-centric approach to ensure every project delivers maximum value and long-term stability.
            </p>
            <div className="space-y-8">
              {steps.map((step, idx) => (
                <div key={idx} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-white border border-gray-200 flex items-center justify-center font-bold text-ibm-blue">
                    0{idx + 1}
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2">{step.name}</h4>
                    <p className="text-gray-600">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000" 
              alt="Team working" 
              className="rounded-sm shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -right-8 bg-ibm-blue text-white p-10 max-w-xs hidden md:block">
              <p className="text-2xl font-light italic">"Excellence is not an act, but a habit."</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const GlobalPresence = () => {
  const countries = ['USA', 'Singapore', 'France', 'UK', 'Italy', 'India'];

  return (
    <section id="global" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-ibm-blue uppercase tracking-[0.3em] mb-4">Global Network</h2>
          <h3 className="text-4xl md:text-5xl font-light">Serving Clients in <span className="font-semibold">5+ Countries</span></h3>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          {countries.map((country, idx) => (
            <motion.div 
              key={country}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="px-8 py-6 bg-ibm-gray border border-gray-100 rounded-sm flex items-center gap-3 group hover:bg-ibm-blue hover:text-white transition-all cursor-default"
            >
              <Globe2 className="w-5 h-5 text-ibm-blue group-hover:text-white" />
              <span className="text-lg font-medium">{country}</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-12 bg-ibm-dark text-white relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <h4 className="text-3xl font-light mb-2">Ready to scale your <span className="text-ibm-blue font-semibold">global operations?</span></h4>
              <p className="text-gray-400">Join 100+ happy customers who trust Cloud Tech International.</p>
            </div>
            <button className="bg-ibm-blue text-white px-10 py-4 font-semibold hover:bg-blue-700 transition-all whitespace-nowrap">
              Get Started Now
            </button>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-ibm-blue/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-ibm-gray pt-20 pb-10 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-ibm-blue flex items-center justify-center">
                <Cloud className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight text-ibm-dark">
                Cloud Tech <span className="text-ibm-blue font-light">International</span>
              </span>
            </div>
            <p className="text-gray-600 leading-relaxed mb-6 max-w-sm">
              Empowering enterprises with cutting-edge technology solutions since 2021. Your partner in digital transformation.
            </p>
          </div>
          
          <div>
            <h5 className="font-bold mb-6 uppercase text-xs tracking-widest text-gray-400">Services</h5>
            <ul className="space-y-4 text-sm text-gray-600">
              <li><a href="#" className="hover:text-ibm-blue transition-colors">Software Development</a></li>
              <li><a href="#" className="hover:text-ibm-blue transition-colors">Cloud & DevOps</a></li>
              <li><a href="#" className="hover:text-ibm-blue transition-colors">Data Engineering</a></li>
              <li><a href="#" className="hover:text-ibm-blue transition-colors">Artificial Intelligence</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold mb-6 uppercase text-xs tracking-widest text-gray-400">Company</h5>
            <ul className="space-y-4 text-sm text-gray-600">
              <li><a href="#" className="hover:text-ibm-blue transition-colors">Our Legacy</a></li>
              <li><a href="#" className="hover:text-ibm-blue transition-colors">Success Stories</a></li>
              <li><a href="#" className="hover:text-ibm-blue transition-colors">Global Presence</a></li>
              <li><a href="#" className="hover:text-ibm-blue transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold mb-6 uppercase text-xs tracking-widest text-gray-400">Contact</h5>
            <ul className="space-y-4 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-ibm-blue" />
                Global Headquarters
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-ibm-blue" />
                99.5% SLA Verified
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-medium uppercase tracking-widest">
          <p>© 2026 Cloud Tech International. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-ibm-blue">Privacy Policy</a>
            <a href="#" className="hover:text-ibm-blue">Terms of Service</a>
            <a href="#" className="hover:text-ibm-blue">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-ibm-blue selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Approach />
        <GlobalPresence />
      </main>
      <Footer />
    </div>
  );
}
