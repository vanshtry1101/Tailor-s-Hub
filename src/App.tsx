import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Menu, Phone, MapPin, Clock, Star,
  MessageCircle, Instagram, Facebook, ExternalLink,
  Scissors, Gem, Youtube, Heart, Award, Users
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const mainRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  // Navigation scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setNavVisible(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hero entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance animation
      const heroTl = gsap.timeline({ delay: 0.3 });
      
      heroTl.fromTo('.hero-bg', 
        { opacity: 0, scale: 1.1 },
        { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' }
      );
      
      heroTl.fromTo('.hero-line',
        { scaleY: 0 },
        { scaleY: 1, duration: 0.8, ease: 'power2.out' },
        '-=0.8'
      );
      
      heroTl.fromTo('.hero-headline-line',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' },
        '-=0.5'
      );
      
      heroTl.fromTo('.hero-subtext',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
        '-=0.3'
      );
      
      heroTl.fromTo('.hero-cta',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
        '-=0.2'
      );

      // Scroll-driven animations for sections
      const sections = gsap.utils.toArray<HTMLElement>('.animate-section');
      sections.forEach((section) => {
        gsap.fromTo(section.querySelectorAll('.animate-item'),
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 75%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });

    }, mainRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  // Handle form submission
  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('sending');
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    try {
      // Using Formspree for email functionality
      const response = await fetch('https://formspree.io/f/tailorshubindia@gmail.com', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setFormStatus('sent');
        form.reset();
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      setFormStatus('error');
    }
  };

  // Updated services with correct pricing
  const services = [
    { name: 'Pant Stitching', price: '₹550', time: '2-3 days', image: '/images/service_pant.jpg', note: 'Price may vary based on style' },
    { name: 'Shirt Stitching', price: '₹400', time: '2-3 days', image: '/images/service_shirt.jpg', note: 'Price may vary based on style' },
    { name: 'Kurta Stitching', price: '₹500', time: '2-4 days', image: '/images/service_kurta.jpg', note: 'Price may vary based on style' },
    { name: 'Blazer Stitching', price: '₹3,000', time: '5-7 days', image: '/images/service_blazer.jpg', note: 'Price may vary based on style' },
    { name: 'Stand Koti Stitching', price: '₹1,700', time: '3-5 days', image: '/images/service_standkoti.jpg', note: 'Price may vary based on style' },
    { name: 'V-Neck Koti Stitching', price: '₹1,500', time: '3-5 days', image: '/images/service_vneckkoti.jpg', note: 'Price may vary based on style' },
    { name: 'Indo-Western Stitching', price: '₹3,500', time: '5-7 days', image: '/images/service_indowestern.jpg', note: 'Price may vary based on style' },
    { name: 'Servani Stitching', price: '₹4,000', time: '7-10 days', image: '/images/service_servani.jpg', note: 'Price may vary based on style' },
    { name: 'Safari Stitching', price: '₹1,500', time: '4-6 days', image: '/images/service_safari.jpg', note: 'Price may vary based on style' },
  ];

  // Cloth categories
  const clothCategories = [
    { 
      name: 'Suiting', 
      description: 'Premium wool, polyester, and blended fabrics for suits, blazers, and formal wear. Available in various weights and textures.',
      image: '/images/suiting_cloth.jpg',
      types: ['Wool', 'Polyester Blend', 'Terry Rayon', 'Italian Fabric']
    },
    { 
      name: 'Shirting', 
      description: 'High-quality cotton, linen, and blended fabrics for shirts. From formal to casual, we have it all.',
      image: '/images/shirting_cloth.jpg',
      types: ['Cotton', 'Linen', 'Oxford', 'Poplin', 'Check & Stripe']
    },
    { 
      name: 'Traditional', 
      description: 'Exquisite silk, brocade, and ethnic fabrics for weddings and special occasions.',
      image: '/images/traditional_cloth.jpg',
      types: ['Banarasi Silk', 'Brocade', 'Jacquard', 'Raw Silk', 'Velvet']
    },
  ];

  const testimonials = [
    { name: 'Rajesh Patel', text: 'Exceptional craftsmanship! My wedding sherwani was perfectly fitted.', rating: 5 },
    { name: 'Amit Shah', text: 'Best tailor in Kalol. Professional service and quick delivery.', rating: 5 },
    { name: 'Vikram Mehta', text: 'They transformed my old suit into a modern masterpiece.', rating: 5 },
  ];

  const faqs = [
    { q: 'How long does a typical suit take?', a: 'A standard suit takes 5-7 days. Wedding wear may take 7-10 days depending on complexity.' },
    { q: 'Do you offer alterations?', a: 'Yes, we provide alteration services for all garments stitched by us.' },
    { q: 'What fabrics do you use?', a: 'We use premium fabrics including cotton, silk, linen, and imported materials.' },
    { q: 'Can I book an appointment online?', a: 'Yes, you can book through our website or call us directly at +91 9974625747.' },
  ];

  return (
    <div ref={mainRef} className="relative bg-tailor-dark min-h-screen">
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navVisible ? 'bg-tailor-dark/90 backdrop-blur-md py-4' : 'py-6'}`}>
        <div className="w-full px-6 lg:px-12 flex items-center justify-between">
          <button onClick={() => scrollToSection('hero')} className="flex items-center gap-3">
            <img src="/images/logo.jpg" alt="Tailor's Hub" className="h-10 w-auto" />
            <span className="font-display text-lg lg:text-xl font-semibold text-tailor-light hidden sm:block">TAILOR'S HUB</span>
          </button>
          
          <div className="hidden lg:flex items-center gap-6">
            <button onClick={() => scrollToSection('about')} className="text-sm text-tailor-light/80 hover:text-tailor-light transition-colors">About Us</button>
            <button onClick={() => scrollToSection('services')} className="text-sm text-tailor-light/80 hover:text-tailor-light transition-colors">Services</button>
            <button onClick={() => scrollToSection('cloth')} className="text-sm text-tailor-light/80 hover:text-tailor-light transition-colors">Fabrics</button>
            <button onClick={() => scrollToSection('wedding')} className="text-sm text-tailor-light/80 hover:text-tailor-light transition-colors">Wedding Collection</button>
            <button onClick={() => scrollToSection('gallery')} className="text-sm text-tailor-light/80 hover:text-tailor-light transition-colors">Gallery</button>
            <button onClick={() => scrollToSection('contact')} className="btn-primary">Contact Us</button>
          </div>
          
          <button onClick={() => setMenuOpen(true)} className="lg:hidden text-tailor-light">
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
        <DialogContent className="bg-tailor-dark border-tailor-light/10 max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-tailor-light font-display">Menu</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 mt-4">
            <button onClick={() => scrollToSection('about')} className="text-left text-tailor-light/80 hover:text-tailor-light py-2">About Us</button>
            <button onClick={() => scrollToSection('services')} className="text-left text-tailor-light/80 hover:text-tailor-light py-2">Services</button>
            <button onClick={() => scrollToSection('cloth')} className="text-left text-tailor-light/80 hover:text-tailor-light py-2">Fabrics</button>
            <button onClick={() => scrollToSection('wedding')} className="text-left text-tailor-light/80 hover:text-tailor-light py-2">Wedding Collection</button>
            <button onClick={() => scrollToSection('gallery')} className="text-left text-tailor-light/80 hover:text-tailor-light py-2">Gallery</button>
            <button onClick={() => scrollToSection('contact')} className="btn-primary mt-4">Contact Us</button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Hero Section */}
      <section id="hero" ref={heroRef} className="relative w-screen h-screen overflow-hidden">
        <div className="hero-bg absolute inset-0">
          <img 
            src="/images/hero_portrait.jpg" 
            alt="Tailor's Hub" 
            className="w-full h-full object-cover"
          />
          <div className="vignette-overlay" />
          <div className="absolute inset-0 bg-gradient-to-r from-tailor-dark/80 via-tailor-dark/40 to-transparent" />
        </div>
        
        <div className="relative z-10 h-full flex flex-col justify-center px-6 lg:px-16">
          <div className="flex items-start gap-6">
            <div className="hero-line red-accent-line w-[3px] h-[200px] origin-top hidden lg:block" />
            <div className="max-w-3xl">
              <h1 className="hero-headline font-display text-tailor-light text-shadow-hero">
                <span className="hero-headline-line block">TAILORED</span>
                <span className="hero-headline-line block">FOR THE</span>
                <span className="hero-headline-line block">MOMENT</span>
              </h1>
              <p className="hero-subtext mt-8 text-lg lg:text-xl text-tailor-light/80 max-w-md leading-relaxed">
                Tailor's Hub Stitch & Cloth — Premium tailoring for men, custom fits, contemporary & wedding wear in Kalol, Gandhinagar.
              </p>
              <div className="hero-cta mt-8 flex flex-wrap gap-4">
                <button onClick={() => scrollToSection('services')} className="btn-primary">
                  Explore Services
                </button>
                <a href="https://wa.me/919974625747" target="_blank" rel="noopener noreferrer" className="btn-secondary flex items-center gap-2">
                  <MessageCircle size={18} /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-8 right-8 text-right hidden lg:block">
          <p className="micro-label text-tailor-light/60">Private fittings • Premium fabrics</p>
          <p className="micro-label text-tailor-light/60">Hand-finished details</p>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="animate-section relative w-full py-24 bg-tailor-light">
        <div className="px-6 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="animate-item section-headline font-display text-tailor-dark">
              ABOUT US
            </h2>
            <div className="animate-item w-20 h-[3px] red-accent-line mx-auto mt-6" />
            <p className="animate-item mt-4 text-tailor-red font-display text-xl">Since 2015</p>
            <p className="animate-item mt-4 text-tailor-dark/70 max-w-2xl mx-auto">
              Crafting perfection for over 9 years. Your trusted tailoring partner in Kalol.
            </p>
          </div>
          
          <div className="lg:flex lg:gap-12 max-w-6xl mx-auto">
            {/* Shop Image */}
            <div className="animate-item lg:w-1/2 mb-8 lg:mb-0">
              <img 
                src="/images/about_shop.jpg" 
                alt="Tailor's Hub Shop" 
                className="w-full h-[400px] object-cover rounded-lg shadow-xl"
              />
            </div>
            
            {/* Shop Details */}
            <div className="lg:w-1/2">
              <div className="animate-item mb-8">
                <h3 className="font-display text-2xl text-tailor-dark mb-4">Our Story</h3>
                <p className="text-tailor-dark/70 leading-relaxed">
                  Tailor's Hub Stitch & Cloth is your premier destination for bespoke tailoring in Kalol, Gandhinagar. 
                  We specialize in creating perfectly fitted garments for every occasion — from everyday 
                  wear to grand weddings. Our master craftsmen bring years of experience and an eye 
                  for detail to every stitch.
                </p>
              </div>
              
              {/* Taglines */}
              <div className="animate-item grid grid-cols-2 gap-4 mb-8">
                <div className="bg-tailor-dark/5 p-4 rounded-lg">
                  <Scissors className="text-tailor-red mb-2" size={24} />
                  <p className="font-medium text-tailor-dark">Precision Cutting</p>
                </div>
                <div className="bg-tailor-dark/5 p-4 rounded-lg">
                  <Gem className="text-tailor-red mb-2" size={24} />
                  <p className="font-medium text-tailor-dark">Premium Quality</p>
                </div>
                <div className="bg-tailor-dark/5 p-4 rounded-lg">
                  <Heart className="text-tailor-red mb-2" size={24} />
                  <p className="font-medium text-tailor-dark">Best Customer Satisfaction</p>
                </div>
                <div className="bg-tailor-dark/5 p-4 rounded-lg">
                  <Award className="text-tailor-red mb-2" size={24} />
                  <p className="font-medium text-tailor-dark">Excellent Experience</p>
                </div>
                <div className="bg-tailor-dark/5 p-4 rounded-lg col-span-2">
                  <Users className="text-tailor-red mb-2" size={24} />
                  <p className="font-medium text-tailor-dark">All Working Brilliant Staff</p>
                </div>
              </div>
              
              {/* Addresses with Map */}
              <div className="animate-item space-y-6">
                <h3 className="font-display text-xl text-tailor-dark">Our Locations</h3>
                
                {/* Location 1 */}
                <div className="bg-white border border-tailor-dark/10 rounded-lg overflow-hidden">
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=BTMall+Navjivan+Mill+Compound+Kalol+Gandhinagar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block relative h-[150px] bg-gray-200 group"
                  >
                    <img 
                      src="/images/shop1.jpg"
                      alt="Map Location 1"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-white flex items-center gap-2">
                        <ExternalLink size={16} /> Open in Google Maps
                      </span>
                    </div>
                  </a>
                  <div className="p-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="text-tailor-red mt-1 flex-shrink-0" size={18} />
                      <div>
                        <p className="font-medium text-tailor-dark">Shop No. 6-7, First Floor</p>
                        <p className="text-tailor-dark/70 text-sm">BTMall Navjivan Mill Compound, Kalol, Gandhinagar – 382721</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Location 2 */}
                <div className="bg-white border border-tailor-dark/10 rounded-lg overflow-hidden">
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=Panchratna+Complex+Vepari+Jn+Kalol+Gandhinagar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block relative h-[150px] bg-gray-200 group"
                  >
                    <img 
                      src="/images/shop2.jpg"
                      alt="Map Location 2"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-white flex items-center gap-2">
                        <ExternalLink size={16} /> Open in Google Maps
                      </span>
                    </div>
                  </a>
                  <div className="p-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="text-tailor-red mt-1 flex-shrink-0" size={18} />
                      <div>
                        <p className="font-medium text-tailor-dark">Shop No. 14</p>
                        <p className="text-tailor-dark/70 text-sm">Panchratna Complex, Vepari Jn., Kalol, Gandhinagar – 382721</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="animate-section relative w-full py-24 bg-tailor-dark">
        <div className="px-6 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="animate-item section-headline font-display text-tailor-light">
              OUR SERVICES
            </h2>
            <div className="animate-item w-20 h-[3px] red-accent-line mx-auto mt-6" />
            <p className="animate-item mt-6 text-tailor-light/70 max-w-2xl mx-auto">
              From everyday wear to special occasions, we craft garments that fit you perfectly.
              Prices may vary based on style and fabric selection.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div key={index} className="animate-item group relative bg-tailor-dark border border-tailor-light/10 overflow-hidden hover:border-tailor-red/50 transition-all duration-300">
                <div className="aspect-[3/4] overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl text-tailor-light">{service.name}</h3>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-tailor-red font-semibold text-lg">{service.price}</span>
                    <span className="text-tailor-light/60 text-sm flex items-center gap-1">
                      <Clock size={14} /> {service.time}
                    </span>
                  </div>
                  <p className="text-tailor-light/50 text-xs mt-2">{service.note}</p>
                  <button onClick={() => scrollToSection('contact')} className="w-full mt-4 py-2 border border-tailor-light/20 text-tailor-light text-sm hover:bg-tailor-red hover:border-tailor-red transition-all duration-300">
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cloth/Fabrics Section */}
      <section id="cloth" className="animate-section relative w-full py-24 bg-tailor-light">
        <div className="px-6 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="animate-item section-headline font-display text-tailor-dark">
              PREMIUM FABRICS
            </h2>
            <div className="animate-item w-20 h-[3px] red-accent-line mx-auto mt-6" />
            <p className="animate-item mt-6 text-tailor-dark/70 max-w-2xl mx-auto">
              Explore our extensive collection of premium fabrics sourced from the finest mills.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {clothCategories.map((category, index) => (
              <div key={index} className="animate-item group">
                <div className="relative overflow-hidden rounded-lg mb-6">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-[300px] object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-tailor-dark/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <h3 className="font-display text-2xl text-white">{category.name}</h3>
                  </div>
                </div>
                <p className="text-tailor-dark/70 mb-4">{category.description}</p>
                <div className="flex flex-wrap gap-2">
                  {category.types.map((type, i) => (
                    <span key={i} className="px-3 py-1 bg-tailor-dark/10 text-tailor-dark text-sm rounded-full">
                      {type}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="animate-item text-center mt-12">
            <button onClick={() => scrollToSection('contact')} className="btn-primary">
              Visit Our Shop to Explore More
            </button>
          </div>
        </div>
      </section>

      {/* Craft Section */}
      <section className="animate-section relative w-screen min-h-screen py-24 lg:py-0 lg:h-screen overflow-hidden flex items-center">
        <div className="absolute inset-0">
          <img src="/images/craft_closeup.jpg" alt="Craftsmanship" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-tailor-dark/60" />
        </div>
        
        <div className="relative z-10 w-full px-6 lg:px-16">
          <div className="lg:text-right lg:ml-auto lg:max-w-2xl">
            <h2 className="animate-item section-headline font-display text-tailor-light text-shadow-hero">
              <span className="block">PRECISION</span>
              <span className="block">IN EVERY</span>
              <span className="block">STITCH</span>
            </h2>
            <p className="animate-item mt-8 text-lg text-tailor-light/80 leading-relaxed">
              We measure twice, cut once, and finish by hand—so your suit feels like a second skin. 
              Our master tailors bring decades of experience to every garment.
            </p>
            <button onClick={() => scrollToSection('process')} className="animate-item btn-primary mt-8">
              See Our Process
            </button>
          </div>
        </div>
      </section>

      {/* Wedding Collection Section */}
      <section id="wedding" className="animate-section relative w-screen min-h-screen py-24 lg:py-0 lg:h-screen overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0">
          <img src="/images/wedding_scene.jpg" alt="Wedding Collection" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-tailor-dark/50" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h2 className="animate-item section-headline font-display text-tailor-light text-shadow-hero">
            <span className="block">WEDDING</span>
            <span className="block">COLLECTION</span>
          </h2>
          <div className="animate-item w-24 h-[3px] red-accent-line mx-auto mt-6" />
          <p className="animate-item mt-8 text-lg lg:text-xl text-tailor-light/80 leading-relaxed">
            From intimate ceremonies to grand celebrations—designed around you. 
            Make your special day unforgettable with our bespoke wedding collection.
          </p>
          <div className="animate-item mt-10 flex flex-wrap justify-center gap-4">
            <button onClick={() => scrollToSection('contact')} className="btn-primary">
              Book Wedding Consultation
            </button>
            <button onClick={() => scrollToSection('gallery')} className="btn-secondary">
              View Lookbook
            </button>
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section className="animate-section relative w-screen min-h-screen py-24 lg:py-0 lg:h-screen overflow-hidden">
        <div className="lg:flex lg:h-full">
          <div className="animate-item lg:w-1/2 h-[50vh] lg:h-full">
            <img src="/images/detail_accessories.jpg" alt="Details" className="w-full h-full object-cover" />
          </div>
          <div className="lg:w-1/2 bg-tailor-dark flex items-center px-6 lg:px-16 py-12 lg:py-0">
            <div className="relative">
              <div className="absolute -left-8 top-0 w-[3px] h-[120px] red-accent-line hidden lg:block" />
              <h2 className="animate-item section-headline font-display text-tailor-light">
                <span className="block">DETAILS</span>
                <span className="block">THAT SPEAK</span>
              </h2>
              <p className="animate-item mt-8 text-lg text-tailor-light/80 leading-relaxed max-w-md">
                Linings, lapels, buttons, pockets—every choice is intentional. 
                We help you build a suit that feels unmistakably yours.
              </p>
              <button onClick={() => scrollToSection('contact')} className="animate-item btn-primary mt-8">
                Customize Your Suit
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="animate-section relative w-full py-24 bg-tailor-dark">
        <div className="px-6 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="animate-item section-headline font-display text-tailor-light">
              FROM SKETCH TO SUIT
            </h2>
            <div className="animate-item w-20 h-[3px] red-accent-line mx-auto mt-6" />
            <p className="animate-item mt-6 text-tailor-light/70 max-w-2xl mx-auto">
              A simple, transparent process—built around your schedule.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            {[
              { step: '01', title: 'Consultation', desc: 'We discuss your needs, style preferences, and timeline. Bring your ideas or let us guide you.' },
              { step: '02', title: 'Measurements', desc: 'Precise measurements and a prototype fitting to ensure perfect fit.' },
              { step: '03', title: 'Construction', desc: 'Hand-finished with premium fabrics by our master tailors.' },
              { step: '04', title: 'Delivery', desc: 'Final fitting and delivery—ready to wear with confidence.' },
            ].map((item, index) => (
              <div key={index} className="animate-item flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-tailor-red flex items-center justify-center text-white font-mono font-bold">
                    {item.step}
                  </div>
                  {index < 3 && <div className="w-[2px] flex-1 bg-tailor-light/20 mt-2" />}
                </div>
                <div className="pb-8">
                  <h3 className="font-display text-2xl text-tailor-light mb-2">{item.title}</h3>
                  <p className="text-tailor-light/70 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="animate-section relative w-full py-24 bg-tailor-light">
        <div className="px-6 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="animate-item section-headline font-display text-tailor-dark">
              OUR GALLERY
            </h2>
            <div className="animate-item w-20 h-[3px] red-accent-line mx-auto mt-6" />
            <p className="animate-item mt-6 text-tailor-dark/70 max-w-2xl mx-auto">
              Take a look inside our shop and the craftsmanship that defines us.
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              '/images/shop1.jpg',
              '/images/shop2.jpg',
              '/images/shop3.jpg',
              '/images/shop4.jpg',
              '/images/studio1.jpg',
              '/images/owner.jpg',
              '/images/collection_accessories.jpg',
              '/images/about_shop.jpg',
            ].map((img, index) => (
              <div key={index} className="animate-item aspect-square overflow-hidden group">
                <img 
                  src={img} 
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="animate-section relative w-full py-24 bg-tailor-dark">
        <div className="px-6 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="animate-item section-headline font-display text-tailor-light">
              WHAT CLIENTS SAY
            </h2>
            <div className="animate-item w-20 h-[3px] red-accent-line mx-auto mt-6" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {testimonials.map((item, index) => (
              <div key={index} className="animate-item bg-tailor-dark border border-tailor-light/10 p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-tailor-red text-tailor-red" />
                  ))}
                </div>
                <p className="text-tailor-light/80 italic mb-6">"{item.text}"</p>
                <p className="text-tailor-light font-medium">— {item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="animate-section relative w-full py-24 bg-tailor-dark">
        <div className="px-6 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="animate-item section-headline font-display text-tailor-light">
              FAQ
            </h2>
            <div className="animate-item w-20 h-[3px] red-accent-line mx-auto mt-6" />
          </div>
          
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="animate-item border border-tailor-light/10 p-6">
                <h3 className="font-display text-lg text-tailor-light mb-2">{faq.q}</h3>
                <p className="text-tailor-light/70">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section id="contact" className="animate-section relative w-full py-24 bg-tailor-light">
        <div className="px-6 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="animate-item section-headline font-display text-tailor-dark">
              CONTACT US
            </h2>
            <div className="animate-item w-20 h-[3px] red-accent-line mx-auto mt-6" />
            <p className="animate-item mt-6 text-tailor-dark/70 max-w-2xl mx-auto">
              Get in touch with us. We'd love to hear from you!
            </p>
          </div>
          
          <div className="lg:flex lg:gap-16 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="lg:w-1/2 mb-12 lg:mb-0">
              <div className="animate-item space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-tailor-red mt-1" size={20} />
                  <div>
                    <p className="font-medium text-tailor-dark">Shop 1</p>
                    <p className="text-tailor-dark/70 text-sm">Shop No. 6-7, First Floor, BTMall Navjivan Mill Compound, Kalol, Gandhinagar – 382721</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="text-tailor-red mt-1" size={20} />
                  <div>
                    <p className="font-medium text-tailor-dark">Shop 2</p>
                    <p className="text-tailor-dark/70 text-sm">Shop No. 14, Panchratna Complex, Vepari Jn., Kalol, Gandhinagar – 382721</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="text-tailor-red" size={20} />
                  <a href="tel:+919974625747" className="text-tailor-dark hover:text-tailor-red transition-colors">
                    +91 99746 25747
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <Clock className="text-tailor-red" size={20} />
                  <p className="text-tailor-dark/70">Mon - Sat: 10:00 AM - 8:00 PM</p>
                </div>
              </div>
              
              {/* Social Media Buttons */}
              <div className="animate-item mt-8">
                <p className="font-medium text-tailor-dark mb-4">Follow Us</p>
                <div className="flex gap-4">
                  <a 
                    href="https://wa.me/919974625747" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                  >
                    <MessageCircle size={24} />
                  </a>
                  <a 
                    href="https://www.instagram.com/tailorshubkalol" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-12 h-12 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                  >
                    <Instagram size={24} />
                  </a>
                  <a 
                    href="https://www.facebook.com/share/1BqbDHHgYT/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                  >
                    <Facebook size={24} />
                  </a>
                  <a 
                    href="https://youtube.com/@tailorshub475?si=yTnxyc2gIkOJ-VVO" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                  >
                    <Youtube size={24} />
                  </a>
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className="lg:w-1/2">
              <form onSubmit={handleFormSubmit} className="animate-item space-y-6">
                <input type="hidden" name="_to" value="tailorshubindia@gmail.com" />
                <div>
                  <Label htmlFor="name" className="text-tailor-dark">Name</Label>
                  <Input id="name" name="name" placeholder="Your name" className="bg-white border-tailor-dark/20 text-tailor-dark" required />
                </div>
                <div>
                  <Label htmlFor="email" className="text-tailor-dark">Email</Label>
                  <Input id="email" name="email" type="email" placeholder="Your email" className="bg-white border-tailor-dark/20 text-tailor-dark" required />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-tailor-dark">Phone</Label>
                  <Input id="phone" name="phone" placeholder="Your phone number" className="bg-white border-tailor-dark/20 text-tailor-dark" required />
                </div>
                <div>
                  <Label htmlFor="service" className="text-tailor-dark">Service Required</Label>
                  <Select name="service">
                    <SelectTrigger className="bg-white border-tailor-dark/20 text-tailor-dark">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pant">Pant Stitching (₹550)</SelectItem>
                      <SelectItem value="shirt">Shirt Stitching (₹400)</SelectItem>
                      <SelectItem value="kurta">Kurta Stitching (₹500)</SelectItem>
                      <SelectItem value="blazer">Blazer Stitching (₹3,000)</SelectItem>
                      <SelectItem value="standkoti">Stand Koti (₹1,700)</SelectItem>
                      <SelectItem value="vneckkoti">V-Neck Koti (₹1,500)</SelectItem>
                      <SelectItem value="indowestern">Indo-Western (₹3,500)</SelectItem>
                      <SelectItem value="servani">Servani (₹4,000)</SelectItem>
                      <SelectItem value="safari">Safari (₹1,500)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="message" className="text-tailor-dark">Message</Label>
                  <Textarea id="message" name="message" placeholder="Any specific requirements..." className="bg-white border-tailor-dark/20 text-tailor-dark" />
                </div>
                <button 
                  type="submit" 
                  className="w-full btn-primary"
                  disabled={formStatus === 'sending'}
                >
                  {formStatus === 'sending' ? 'Sending...' : formStatus === 'sent' ? 'Message Sent!' : formStatus === 'error' ? 'Error! Try Again' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative w-full py-16 bg-tailor-dark border-t border-tailor-light/10">
        <div className="px-6 lg:px-16">
          <div className="max-w-6xl mx-auto">
            <div className="w-full h-[2px] red-accent-line mb-12" />
            
            <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
              <div className="flex items-center gap-3">
                <img src="/images/logo.jpg" alt="Tailor's Hub" className="h-12 w-auto" />
                <div>
                  <span className="font-display text-xl font-semibold text-tailor-light block">TAILOR'S HUB</span>
                  <span className="text-tailor-light/60 text-sm">Stitch & Cloth</span>
                </div>
              </div>
              
              <div className="flex flex-wrap justify-center gap-6">
                <button onClick={() => scrollToSection('about')} className="text-tailor-light/70 hover:text-tailor-light transition-colors">About Us</button>
                <button onClick={() => scrollToSection('services')} className="text-tailor-light/70 hover:text-tailor-light transition-colors">Services</button>
                <button onClick={() => scrollToSection('cloth')} className="text-tailor-light/70 hover:text-tailor-light transition-colors">Fabrics</button>
                <button onClick={() => scrollToSection('gallery')} className="text-tailor-light/70 hover:text-tailor-light transition-colors">Gallery</button>
                <button onClick={() => scrollToSection('contact')} className="text-tailor-light/70 hover:text-tailor-light transition-colors">Contact Us</button>
              </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-tailor-light/10 text-center">
              <p className="text-tailor-light/50 text-sm">
                © 2024 Tailor's Hub Stitch & Cloth. All rights reserved. Premium Tailoring in Kalol, Gandhinagar.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/919974625747" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-600 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}

export default App;
