import { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  Instagram, 
  Facebook, 
  Twitter, 
  MapPin, 
  Phone, 
  Mail, 
  ChevronRight, 
  Star,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Categories', href: '#categories' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-4 md:py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center">
            <span className="font-serif text-2xl font-bold tracking-tighter text-brand-primary">
              MUKISA<span className="text-brand-secondary">.</span>
            </span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium hover:text-brand-primary transition-colors uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
            <button className="bg-brand-primary text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-opacity-90 transition-all shadow-md">
              Shop Now
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-brand-dark">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="block text-base font-medium text-gray-700 hover:text-brand-primary"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="w-full bg-brand-primary text-white px-6 py-3 rounded-xl text-center font-medium">
                Shop Now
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
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#FDF5F2] pt-32 md:pt-40 pb-20">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-primary/5 rounded-l-full -mr-24 transform rotate-12" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-secondary/10 rounded-full -ml-32 -mb-32 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid md:grid-cols-2 gap-12 md:gap-16 lg:gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold tracking-widest uppercase mb-6">
            Authentic Ugandan Beauty
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold leading-tight tracking-tight mb-8 text-brand-dark">
            Reveal Your <br />
            <span className="text-brand-primary italic">Natural Glow</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-600 mb-10 max-w-lg leading-relaxed">
            Mukisa Cosmetics brings you the finest selection of global and local beauty brands. 
            Curated for the modern Ugandan woman who values quality and authenticity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
            <button className="bg-brand-primary text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:shadow-xl transition-all group">
              Explore Collection <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border-2 border-brand-primary text-brand-primary px-8 py-4 rounded-full font-bold hover:bg-brand-primary hover:text-white transition-all">
              Our Story
            </button>
          </div>
          
          <div className="mt-10 md:mt-16 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                  <img src={`https://picsum.photos/seed/face${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
            <div>
              <div className="flex text-brand-secondary">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-xs text-gray-500 font-medium">Trusted by 5,000+ Ugandan Women</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden md:block"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
            <img 
              src="https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&q=80&w=800" 
              alt="Cosmetics Display" 
              className="w-full h-[600px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Floating elements */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 bg-white p-6 rounded-2xl shadow-xl z-20 max-w-[200px]"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                <CheckCircle2 size={20} />
              </div>
              <span className="text-sm font-bold">100% Original</span>
            </div>
            <p className="text-xs text-gray-500">Directly sourced from authorized distributors.</p>
          </motion.div>
          
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-secondary rounded-full flex items-center justify-center text-white font-serif text-center p-4 shadow-lg z-20">
            <span className="text-sm font-bold">Est. 2015 Kampala</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Categories = () => {
  const categories = [
    { name: 'Skincare', image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=400', count: '120+ Products' },
    { name: 'Makeup', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=400', count: '250+ Products' },
    { name: 'Haircare', image: 'https://images.unsplash.com/photo-1527799822394-46585d70393b?auto=format&fit=crop&q=80&w=400', count: '80+ Products' },
    { name: 'Fragrance', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=400', count: '45+ Products' },
  ];

  return (
    <section id="categories" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-serif font-bold text-brand-dark mb-4">Shop by Category</h2>
            <p className="text-gray-500 max-w-md">Find exactly what you need to complete your beauty routine.</p>
          </div>
          <button className="hidden sm:flex items-center gap-2 text-brand-primary font-bold hover:gap-3 transition-all">
            View All <ArrowRight size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.name}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="relative h-80 rounded-2xl overflow-hidden mb-4">
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
                  <p className="text-white/80 text-xs font-medium mb-1">{cat.count}</p>
                  <h3 className="text-white text-xl font-bold">{cat.name}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-brand-accent overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&q=80&w=400" 
                alt="Product" 
                className="rounded-2xl shadow-lg mt-12"
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=400" 
                alt="Product" 
                className="rounded-2xl shadow-lg"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-primary/5 rounded-full blur-3xl" />
          </div>
          
          <div>
            <h2 className="text-4xl font-serif font-bold text-brand-dark mb-6">Why Mukisa Cosmetics?</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Founded in the heart of Kampala, Mukisa Cosmetics was born from a passion to provide Ugandan women with access to high-quality, authentic beauty products. We believe that everyone deserves to feel confident in their own skin.
            </p>
            
            <div className="space-y-6">
              {[
                { title: 'Authenticity Guaranteed', desc: 'We only stock 100% original products from world-renowned brands.' },
                { title: 'Expert Advice', desc: 'Our beauty consultants are trained to help you find the perfect match for your skin type.' },
                { title: 'Local Roots', desc: 'Proudly Ugandan owned and operated, supporting our local community.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-primary">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-dark">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-dark rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid md:grid-cols-2">
            <div className="p-12 text-white">
              <h2 className="text-4xl font-serif font-bold mb-8">Visit Our Shop</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <MapPin className="text-brand-secondary mt-1" />
                  <div>
                    <h4 className="font-bold">Location</h4>
                    <p className="text-gray-400">Plot 45, Kampala Road, <br />Opposite City Square, Kampala, Uganda</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="text-brand-secondary mt-1" />
                  <div>
                    <h4 className="font-bold">Call Us</h4>
                    <p className="text-gray-400">+256 700 123 456 <br />+256 772 987 654</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="text-brand-secondary mt-1" />
                  <div>
                    <h4 className="font-bold">Email</h4>
                    <p className="text-gray-400">hello@mukisacosmetics.com</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-12 flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-secondary transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-secondary transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-secondary transition-colors">
                  <Twitter size={20} />
                </a>
              </div>
            </div>
            
            <div className="bg-brand-accent p-12">
              <h3 className="text-2xl font-serif font-bold text-brand-dark mb-6">Send us a message</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="First Name" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-primary/20" />
                  <input type="text" placeholder="Last Name" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-primary/20" />
                </div>
                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-primary/20" />
                <textarea placeholder="How can we help you?" rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-primary/20"></textarea>
                <button className="w-full bg-brand-primary text-white py-4 rounded-xl font-bold hover:shadow-lg transition-all">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-50 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <span className="font-serif text-2xl font-bold tracking-tighter text-brand-primary mb-6 block">
              MUKISA<span className="text-brand-secondary">.</span>
            </span>
            <p className="text-gray-500 text-sm leading-relaxed">
              Your premier destination for luxury beauty in Uganda. Authentic products, expert advice, and a community that celebrates your natural glow.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-brand-dark mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-brand-primary transition-colors">Home</a></li>
              <li><a href="#categories" className="hover:text-brand-primary transition-colors">Shop Categories</a></li>
              <li><a href="#about" className="hover:text-brand-primary transition-colors">Our Story</a></li>
              <li><a href="#contact" className="hover:text-brand-primary transition-colors">Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-brand-dark mb-6">Customer Care</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-brand-primary transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Returns & Refunds</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-brand-dark mb-6">Newsletter</h4>
            <p className="text-sm text-gray-500 mb-4">Subscribe to get special offers and beauty tips.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="flex-1 px-4 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none" />
              <button className="bg-brand-primary text-white px-4 py-2 rounded-lg text-sm font-bold">Join</button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">© 2026 Mukisa Cosmetics. All rights reserved. Designed for the Ugandan Beauty.</p>
          <div className="flex gap-6">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" alt="Visa" className="h-4 opacity-50 grayscale" referrerPolicy="no-referrer" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" alt="Mastercard" className="h-4 opacity-50 grayscale" referrerPolicy="no-referrer" />
            <div className="h-4 px-2 bg-yellow-400 rounded text-[8px] font-bold flex items-center text-black">MTN MoMo</div>
            <div className="h-4 px-2 bg-red-600 rounded text-[8px] font-bold flex items-center text-white">Airtel Money</div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
