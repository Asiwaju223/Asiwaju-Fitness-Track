import React, { useState } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/hooks/use-toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import NotFound from "@/pages/not-found";
import logoImg from "@assets/27B75C10-D1B5-4C92-818B-CF7D750D06D7_1781226784791.png";

const queryClient = new QueryClient();

// Smooth scroll utility
const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
};

const SectionHeader = ({ eyebrow, title, description, center = false }: { eyebrow: string, title: string, description?: string, center?: boolean }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6 }}
    className={`mb-12 ${center ? "text-center" : ""}`}
  >
    <div className="text-[11px] tracking-[4px] uppercase text-[var(--gold)] font-semibold mb-3">{eyebrow}</div>
    <h2 className="font-['Bebas_Neue'] text-[clamp(40px,5vw,64px)] tracking-[2px] leading-[1.05] mb-4">{title}</h2>
    {description && (
      <p className={`text-[16px] font-light text-[var(--silver)] leading-[1.7] max-w-[540px] ${center ? "mx-auto" : ""}`}>
        {description}
      </p>
    )}
  </motion.div>
);

function Home() {
  const [cartCount, setCartCount] = useState(0);
  const [filter, setFilter] = useState("All");
  const { toast } = useToast();

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
    toast({
      title: "Added to cart!",
      description: "Item has been added to your shopping cart.",
      className: "bg-[var(--gold)] text-[var(--black)] border-none font-semibold",
    });
  };

  const handleBookClass = () => {
    toast({
      title: "Class booked!",
      description: "Check your email for confirmation.",
      className: "bg-[var(--gold)] text-[var(--black)] border-none font-semibold",
    });
  };

  const handlePlanSelect = () => {
    toast({
      title: "Plan selected!",
      description: "Welcome to Asiwaju Fitness.",
      className: "bg-[var(--gold)] text-[var(--black)] border-none font-semibold",
    });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message sent!",
      description: "We'll get back to you shortly.",
      className: "bg-[var(--gold)] text-[var(--black)] border-none font-semibold",
    });
  };

  const equipment = [
    { name: "Pro Treadmill T500", cat: "Cardio", icon: "🏃‍♂️", spec: "Commercial Grade", price: "₦320K", oldPrice: null, badge: null },
    { name: "Commercial Rowing Machine", cat: "Cardio", icon: "🚣", spec: "Air Resistance", price: "₦185K", oldPrice: "₦240K", badge: "SALE" },
    { name: "Assault Air Bike", cat: "Cardio", icon: "🚲", spec: "Heavy Duty", price: "₦95K", oldPrice: null, badge: "NEW" },
    { name: "Olympic Barbell Set 120kg", cat: "Strength", icon: "🏋️‍♂️", spec: "Competition Spec", price: "₦145K", oldPrice: null, badge: null },
    { name: "Power Rack Pro", cat: "Strength", icon: "🏗️", spec: "With Lat Pulldown", price: "₦280K", oldPrice: null, badge: "NEW" },
    { name: "Adjustable Dumbbells Set", cat: "Strength", icon: "💪", spec: "2kg - 32kg", price: "₦78K", oldPrice: null, badge: null },
    { name: "Resistance Band Set", cat: "Accessories", icon: "🪢", spec: "5 Levels", price: "₦12K", oldPrice: null, badge: null },
    { name: "Pull-up Bar Wall Mount", cat: "Accessories", icon: "🚪", spec: "Heavy Duty Steel", price: "₦22K", oldPrice: null, badge: null },
  ];

  const filteredEquipment = filter === "All" ? equipment : equipment.filter(e => e.cat === filter);

  return (
    <div className="min-h-[100dvh] w-full bg-[var(--black)] text-[var(--white)] font-['Barlow'] overflow-x-hidden selection:bg-[var(--gold)] selection:text-[var(--black)]">
      
      {/* NAVIGATION */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[rgba(10,10,10,0.92)] backdrop-blur-[12px] border-b border-[rgba(201,168,76,0.2)] px-8 h-[64px] flex items-center justify-between">
        <a href="#hero" onClick={(e) => { e.preventDefault(); scrollTo('hero'); }} className="flex items-center gap-3 no-underline cursor-pointer group" data-testid="link-home">
          <img src={logoImg} alt="Asiwaju Fitness logo" className="w-[44px] h-[44px] rounded-lg object-cover" />
          <div className="flex flex-col leading-none">
            <span className="font-['Bebas_Neue'] text-[16px] tracking-[3px] text-[var(--gold)]">ASIWAJU FITNESS</span>
            <span className="text-[9px] tracking-[2px] uppercase text-[var(--silver)] font-light">Service Centre</span>
          </div>
        </a>
        <ul className="hidden md:flex items-center gap-8 list-none m-0 p-0">
          {["Services", "Equipment", "Home Service", "Health Shop", "Membership"].map(item => (
            <li key={item}>
              <a 
                onClick={() => scrollTo(item.toLowerCase().replace(' ', '-'))}
                className="text-[var(--silver)] text-[13px] font-medium tracking-[1.5px] uppercase cursor-pointer hover:text-[var(--gold)] transition-colors"
                data-testid={`link-nav-${item}`}
              >
                {item}
              </a>
            </li>
          ))}
          <li>
            <button 
              onClick={() => scrollTo('contact')}
              className="bg-[var(--gold)] text-[var(--black)] px-5 py-2 rounded font-bold text-[13px] tracking-[1.5px] uppercase hover:bg-[var(--gold-light)] transition-colors"
              data-testid="button-nav-cta"
            >
              Get Started
            </button>
          </li>
        </ul>
        <div className="relative cursor-pointer flex items-center" onClick={() => scrollTo('equipment')} data-testid="cart-icon">
          <ShoppingCart className="text-[var(--white)] hover:text-[var(--gold)] transition-colors" size={24} />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-[var(--gold)] text-[var(--black)] w-[18px] h-[18px] rounded-full text-[10px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </div>
      </nav>

      {/* HERO */}
      <section id="hero" className="min-h-screen flex flex-col justify-center px-[5vw] pt-[120px] pb-[80px] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_70%_50%,rgba(201,168,76,0.07)_0%,transparent_70%),radial-gradient(ellipse_40%_60%_at_20%_80%,rgba(192,57,43,0.05)_0%,transparent_60%),var(--black)]" />
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(var(--gold) 1px, transparent 1px), linear-gradient(90deg, var(--gold) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        
        <div className="relative z-10 max-w-[900px]">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 border border-[rgba(201,168,76,0.4)] px-3.5 py-1.5 rounded-full text-[11px] tracking-[3px] uppercase text-[var(--gold)] font-semibold mb-8"
          >
            <span className="w-1.5 h-1.5 bg-[var(--gold)] rounded-full animate-[pulse_2s_infinite]" />
            Now Accepting New Members · Lagos, Nigeria
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-['Bebas_Neue'] text-[clamp(64px,12vw,130px)] leading-[0.92] tracking-[2px] mb-6"
          >
            <span className="block text-[var(--white)]">FORGE YOUR</span>
            <span className="block text-[var(--gold)]">STRONGEST</span>
            <span className="block text-[var(--white)]">BODY</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-[17px] font-light leading-[1.7] text-[var(--silver)] max-w-[520px] mb-10"
          >
            Premium fitness facility, professional equipment sales, and expert coaching. We build champions inside our walls and deliver elite fitness experiences directly to your home.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <button onClick={() => scrollTo('membership')} className="bg-[var(--gold)] text-[var(--black)] border-none cursor-pointer px-8 py-3.5 rounded font-['Barlow'] text-[14px] font-bold tracking-[1.5px] uppercase hover:bg-[var(--gold-light)] hover:-translate-y-0.5 transition-all" data-testid="button-hero-join">
              Join Today
            </button>
            <button onClick={() => scrollTo('equipment')} className="bg-transparent text-[var(--white)] border border-[rgba(255,255,255,0.25)] cursor-pointer px-8 py-3.5 rounded font-['Barlow'] text-[14px] font-semibold tracking-[1.5px] uppercase hover:border-[var(--gold)] hover:text-[var(--gold)] transition-all" data-testid="button-hero-shop">
              Shop Equipment
            </button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-wrap gap-8 md:gap-12 mt-16 pt-8 border-t border-[rgba(255,255,255,0.08)]"
          >
            {[
              { num: "12+", label: "Years Active" },
              { num: "5K+", label: "Members Trained" },
              { num: "300+", label: "Equipment Models" },
              { num: "98%", label: "Client Satisfaction" }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col gap-1">
                <span className="font-['Bebas_Neue'] text-[40px] tracking-[2px] text-[var(--gold)] leading-none">{stat.num}</span>
                <span className="text-[11px] tracking-[2px] uppercase text-[var(--ash)]">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* GOLD DIVIDER */}
      <div className="h-[1px] bg-[linear-gradient(90deg,transparent,rgba(201,168,76,0.3),transparent)] w-full" />

      {/* SERVICES */}
      <section id="services" className="bg-[var(--charcoal)] py-[100px] px-[5vw]">
        <SectionHeader eyebrow="What We Offer" title="OUR SERVICES" description="Comprehensive fitness solutions tailored to your lifestyle, whether you train at our facility or in the comfort of your own home." />
        
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-[1.5px] bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.1)]">
          {[
            { icon: "🏋️‍♂️", title: "Gym Training", desc: "Access to our premium 10,000 sq ft facility with top-tier equipment and climate control." },
            { icon: "🛒", title: "Equipment Sales", desc: "Commercial and home-grade fitness equipment from globally recognized brands." },
            { icon: "🏠", title: "Home Gym Setup", desc: "End-to-end design, delivery, and installation of your custom home training space." },
            { icon: "💊", title: "Health Products", desc: "Curated selection of supplements, proteins, and wellness accessories." },
            { icon: "🔧", title: "Maintenance & Repair", desc: "Professional servicing for all types of fitness machines and gym hardware." },
            { icon: "🥗", title: "Nutrition Coaching", desc: "Personalized meal planning and macro tracking by certified nutritionists." }
          ].map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[var(--charcoal)] p-10 relative overflow-hidden group cursor-pointer hover:bg-[var(--carbon)] transition-colors duration-200"
              data-testid={`card-service-${i}`}
            >
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[var(--gold)] to-transparent scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />
              <span className="text-[36px] block mb-5">{service.icon}</span>
              <h3 className="font-['Barlow_Condensed'] text-[22px] font-bold tracking-[1px] mb-3">{service.title}</h3>
              <p className="text-[14px] text-[var(--silver)] font-light leading-[1.6]">{service.desc}</p>
              <span className="inline-block mt-5 text-[10px] tracking-[2px] uppercase text-[var(--gold)] font-semibold">→ Explore {service.title}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* EQUIPMENT FOR SALE */}
      <section id="equipment" className="bg-[var(--black)] py-[100px] px-[5vw]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div>
            <div className="text-[11px] tracking-[4px] uppercase text-[var(--gold)] font-semibold mb-3">For Sale</div>
            <h2 className="font-['Bebas_Neue'] text-[clamp(40px,5vw,64px)] tracking-[2px] leading-[1.05]">GYM EQUIPMENT</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {["All", "Cardio", "Strength", "Accessories"].map(tab => (
              <button 
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-[18px] py-[8px] rounded-[2px] text-[12px] font-semibold tracking-[1.5px] uppercase cursor-pointer border transition-all ${filter === tab ? 'bg-[var(--gold)] text-[var(--black)] border-[var(--gold)]' : 'bg-transparent text-[var(--silver)] border-[rgba(255,255,255,0.1)] hover:bg-[var(--gold)] hover:text-[var(--black)] hover:border-[var(--gold)]'}`}
                data-testid={`tab-filter-${tab}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-6">
          {filteredEquipment.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="bg-[var(--carbon)] border border-[rgba(255,255,255,0.05)] rounded-[4px] overflow-hidden cursor-pointer hover:-translate-y-1 hover:border-[rgba(201,168,76,0.3)] transition-all duration-200"
              data-testid={`card-equipment-${i}`}
            >
              <div className="h-[180px] flex items-center justify-center text-[64px] bg-gradient-to-br from-[var(--steel)] to-[var(--carbon)] relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(201,168,76,0.08),transparent_70%)]" />
                {item.badge && (
                  <span className={`absolute top-3 right-3 text-[10px] font-bold tracking-[1px] px-2.5 py-1 rounded-[2px] uppercase ${item.badge === 'SALE' ? 'bg-[var(--red-accent)] text-[var(--white)]' : 'bg-[var(--gold)] text-[var(--black)]'}`}>
                    {item.badge}
                  </span>
                )}
                {item.icon}
              </div>
              <div className="p-5">
                <div className="text-[10px] tracking-[2px] uppercase text-[var(--gold)] font-semibold mb-1.5">{item.cat}</div>
                <h3 className="font-['Barlow_Condensed'] text-[18px] font-bold mb-1">{item.name}</h3>
                <p className="text-[12px] text-[var(--ash)] mb-4">{item.spec}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-['Bebas_Neue'] text-[24px] text-[var(--gold)]">{item.price}</span>
                    {item.oldPrice && <span className="text-[13px] text-[var(--ash)] line-through ml-1.5">{item.oldPrice}</span>}
                  </div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleAddToCart(); }}
                    className="bg-[var(--gold)] text-[var(--black)] border-none cursor-pointer w-[34px] h-[34px] rounded-[4px] text-[18px] font-bold hover:bg-[var(--gold-light)] transition-colors"
                    data-testid={`button-add-cart-${i}`}
                  >
                    +
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <button className="bg-transparent text-[var(--white)] border border-[rgba(255,255,255,0.25)] cursor-pointer px-8 py-3.5 rounded font-['Barlow'] text-[14px] font-semibold tracking-[1.5px] uppercase hover:border-[var(--gold)] hover:text-[var(--gold)] transition-all">
            View Full Catalogue
          </button>
        </div>
      </section>

      {/* HOME GYM SERVICES */}
      <section id="home-service" className="bg-[var(--charcoal)] py-[100px] px-[5vw]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[3rem] md:gap-[5rem] items-center">
          <div>
            <SectionHeader eyebrow="Doorstep Fitness" title="HOME GYM SERVICES" description="Transform any spare room into a professional training space. From initial measurement to final installation, we handle everything." />
            
            <ul className="list-none flex flex-col gap-5 mb-8">
              {[
                { icon: "📐", title: "Space Assessment", desc: "Professional measurement and 3D layout planning for optimal flow." },
                { icon: "🚛", title: "Delivery & Assembly", desc: "White-glove delivery and secure installation of all equipment." },
                { icon: "🔧", title: "Ongoing Maintenance", desc: "Quarterly servicing to ensure your machines perform perfectly." },
                { icon: "🎓", title: "Training Sessions at Home", desc: "Our elite coaches come to you for personalized training." }
              ].map((feat, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <div className="w-[44px] h-[44px] shrink-0 bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.2)] rounded-lg flex items-center justify-center text-[20px]">
                    {feat.icon}
                  </div>
                  <div>
                    <h4 className="text-[15px] font-semibold mb-[3px]">{feat.title}</h4>
                    <p className="text-[13px] text-[var(--silver)] font-light leading-[1.5]">{feat.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
            
            <button className="bg-[var(--gold)] text-[var(--black)] border-none cursor-pointer px-8 py-3.5 rounded font-['Barlow'] text-[14px] font-bold tracking-[1.5px] uppercase hover:bg-[var(--gold-light)] hover:-translate-y-0.5 transition-all">
              Book a Home Consultation
            </button>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[var(--carbon)] border border-[rgba(201,168,76,0.15)] rounded-lg p-10 relative"
          >
            <h3 className="font-['Barlow_Condensed'] text-[13px] font-semibold tracking-[2px] uppercase text-[var(--gold)] mb-6">Today's Training Schedule</h3>
            
            <div className="flex flex-col">
              {[
                { time: "6:00", name: "Morning HIIT Blast", trainer: "Coach Adeyemi Rasheed", status: "FULL" },
                { time: "8:30", name: "Strength & Conditioning", trainer: "Coach Funmi Oladele", status: "4 spots" },
                { time: "11:00", name: "Yoga & Recovery", trainer: "Instructor Blessing Nwosu", status: "Open" },
                { time: "16:00", name: "Body Sculpting", trainer: "Coach Emmanuel Obi", status: "2 spots" },
                { time: "18:30", name: "Boxing Fundamentals", trainer: "Coach Tobi Alade", status: "Open" }
              ].map((cls, i) => (
                <div key={i} className="flex items-center gap-4 py-3.5 border-b border-[rgba(255,255,255,0.05)] last:border-0">
                  <div className="font-['Bebas_Neue'] text-[20px] text-[var(--gold)] min-w-[70px]">{cls.time}</div>
                  <div className="flex-1">
                    <div className="text-[14px] font-semibold mb-0.5">{cls.name}</div>
                    <div className="text-[12px] text-[var(--ash)]">{cls.trainer}</div>
                  </div>
                  <div className={`text-[11px] font-semibold px-2.5 py-1 rounded-[2px] whitespace-nowrap ${cls.status === 'FULL' ? 'text-[var(--red-accent)] bg-[rgba(192,57,43,0.1)]' : 'text-[var(--gold)] bg-[rgba(201,168,76,0.1)]'}`}>
                    {cls.status}
                  </div>
                </div>
              ))}
            </div>
            
            <button 
              onClick={handleBookClass}
              className="w-full mt-6 bg-[var(--gold)] text-[var(--black)] border-none cursor-pointer py-3.5 rounded font-['Barlow'] text-[14px] font-bold tracking-[1.5px] uppercase hover:bg-[var(--gold-light)] transition-colors"
              data-testid="button-book-class"
            >
              Book a Class
            </button>
          </motion.div>
        </div>
      </section>

      {/* HEALTH PRODUCTS */}
      <section id="products" className="bg-[var(--black)] py-[100px] px-[5vw]">
        <SectionHeader eyebrow="Health & Wellness" title="HEALTH PRODUCTS" description="Fuel your progress with our curated selection of premium supplements and recovery gear." center />
        
        <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-6 mt-12">
          {[
            { icon: "🥛", cat: "Protein", name: "Whey Protein 2kg", desc: "Fast-absorbing premium isolate", price: "₦28K" },
            { icon: "⚡", cat: "Strength", name: "Creatine Monohydrate", desc: "Pure micronized creatine", price: "₦15K" },
            { icon: "🔥", cat: "Energy", name: "Pre-Workout Blend", desc: "Explosive energy & focus", price: "₦18K" },
            { icon: "🧬", cat: "Recovery", name: "BCAAs Recovery", desc: "Intra-workout hydration", price: "₦14K" },
            { icon: "🐟", cat: "Wellness", name: "Omega-3 Fish Oil", desc: "Joint & heart support", price: "₦8K" },
            { icon: "💆", cat: "Recovery", name: "Foam Roller Pro", desc: "Deep tissue massage", price: "₦12K" },
            { icon: "🎗️", cat: "Accessories", name: "Resistance Bands Pack", desc: "Glute & hip activation", price: "₦7K" },
            { icon: "🧤", cat: "Accessories", name: "Gym Gloves Premium", desc: "Wrist support & grip", price: "₦6K" }
          ].map((prod, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              onClick={handleAddToCart}
              className="bg-[var(--carbon)] border border-[rgba(255,255,255,0.05)] rounded-[4px] p-6 text-center cursor-pointer hover:border-[rgba(201,168,76,0.3)] hover:-translate-y-1 transition-all duration-200"
              data-testid={`card-product-${i}`}
            >
              <span className="text-[48px] mb-4 block">{prod.icon}</span>
              <div className="text-[10px] tracking-[2px] uppercase text-[var(--gold)] mb-1.5">{prod.cat}</div>
              <h3 className="text-[15px] font-semibold mb-1">{prod.name}</h3>
              <p className="text-[12px] text-[var(--ash)] mb-4 leading-[1.5]">{prod.desc}</p>
              <div className="font-['Bebas_Neue'] text-[22px] text-[var(--gold)]">{prod.price}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* MEMBERSHIP PLANS */}
      <section id="membership" className="bg-[var(--charcoal)] py-[100px] px-[5vw]">
        <SectionHeader eyebrow="Pricing" title="MEMBERSHIP PLANS" description="Choose the perfect plan for your goals. No hidden fees, cancel anytime." center />
        
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6 mt-12">
          {[
            { name: "STARTER", price: "₦15K", features: ["Full gym floor access", "4 group classes/month", "Locker access", "Basic nutrition guide"], isFeatured: false },
            { name: "ELITE", price: "₦35K", features: ["Unlimited gym access", "Unlimited group classes", "2 PT sessions/month", "Nutrition coaching", "10% shop discount", "Body composition scans"], isFeatured: true },
            { name: "CHAMPION", price: "₦65K", features: ["Everything in Elite +", "8 PT sessions/month", "Home training visits", "Monthly supplements", "20% shop discount", "Priority class booking", "Dedicated locker"], isFeatured: false }
          ].map((plan, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`bg-[var(--carbon)] border ${plan.isFeatured ? 'border-[var(--gold)] bg-[linear-gradient(160deg,rgba(201,168,76,0.07),var(--carbon))]' : 'border-[rgba(255,255,255,0.05)]'} rounded-lg p-8 relative overflow-hidden hover:-translate-y-1 transition-transform duration-200`}
              data-testid={`card-plan-${plan.name.toLowerCase()}`}
            >
              {plan.isFeatured && (
                <div className="absolute top-4 -right-7 bg-[var(--gold)] text-[var(--black)] text-[9px] font-bold tracking-[1.5px] px-10 py-1.5 rotate-45">MOST POPULAR</div>
              )}
              <h3 className="font-['Barlow_Condensed'] text-[22px] font-bold tracking-[1px] mb-1">{plan.name}</h3>
              <div className="my-5">
                <span className="font-['Bebas_Neue'] text-[52px] text-[var(--gold)] leading-none">{plan.price}</span>
                <span className="text-[12px] text-[var(--ash)]">/month</span>
              </div>
              <ul className="list-none my-6 flex flex-col gap-3">
                {plan.features.map((feat, fi) => (
                  <li key={fi} className="text-[13px] text-[var(--silver)] flex items-center gap-2.5">
                    <span className="text-[var(--gold)] font-bold">✓</span> {feat}
                  </li>
                ))}
              </ul>
              <button 
                onClick={handlePlanSelect}
                className={`w-full py-3.5 rounded font-['Barlow'] text-[14px] font-bold tracking-[1.5px] uppercase transition-all ${plan.isFeatured ? 'bg-[var(--gold)] text-[var(--black)] hover:bg-[var(--gold-light)]' : 'bg-transparent text-[var(--white)] border border-[rgba(255,255,255,0.25)] hover:border-[var(--gold)] hover:text-[var(--gold)]'}`}
              >
                Select Plan
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="bg-[var(--black)] py-[100px] px-[5vw]">
        <SectionHeader eyebrow="Client Stories" title="REAL RESULTS" center />
        
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6 mt-12">
          {[
            { quote: "The home gym setup was seamless. They turned my spare bedroom into a world-class training facility in under two days. The equipment quality is unmatched in Lagos.", author: "Taiwo Adeleke", role: "Home Gym Client, Victoria Island", initial: "T" },
            { quote: "I've been to many gyms, but the atmosphere and coaching at Asiwaju Fitness are on another level. My strength has doubled in just 5 months of joining the Elite plan.", author: "Chidinma Okafor", role: "Elite Member, 5 months", initial: "C" },
            { quote: "We purchased their commercial equipment for our office gym. The installation was professional, and their quarterly maintenance ensures everything runs perfectly.", author: "Babajide Fasanya", role: "Corporate Client, Ikeja", initial: "B" }
          ].map((test, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[var(--carbon)] border border-[rgba(255,255,255,0.05)] rounded-lg p-8"
            >
              <div className="text-[var(--gold)] text-[14px] tracking-[2px] mb-4">★★★★★</div>
              <p className="text-[14px] leading-[1.7] text-[var(--silver)] mb-6 italic">"{test.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-[40px] h-[40px] rounded-full bg-gradient-to-br from-[var(--gold)] to-[var(--gold-dim)] flex items-center justify-center font-bold text-[16px] text-[var(--black)] shrink-0">
                  {test.initial}
                </div>
                <div>
                  <div className="text-[14px] font-semibold">{test.author}</div>
                  <div className="text-[11px] text-[var(--ash)]">{test.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA / CONTACT */}
      <section id="contact" className="bg-gradient-to-br from-[var(--charcoal)] to-[var(--carbon)] text-center py-[100px] px-[5vw] border-y border-[rgba(201,168,76,0.15)]">
        <div className="text-[11px] tracking-[4px] uppercase text-[var(--gold)] font-semibold mb-3">Get In Touch</div>
        <h2 className="font-['Bebas_Neue'] text-[clamp(36px,6vw,72px)] tracking-[2px] leading-[1.05] mb-4">START YOUR FITNESS JOURNEY</h2>
        <p className="text-[16px] font-light text-[var(--silver)] leading-[1.7] max-w-[540px] mx-auto">
          Ready to commit? Send us a message or visit our facility. Our team is ready to help you achieve your goals.
        </p>
        
        <form onSubmit={handleContactSubmit} className="flex gap-4 justify-center mt-10 flex-wrap max-w-[560px] mx-auto" data-testid="form-contact">
          <input 
            type="email" 
            placeholder="Email Address" 
            required
            className="flex-1 min-w-[200px] bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.15)] rounded px-[18px] py-[14px] text-[var(--white)] font-['Barlow'] text-[14px] outline-none focus:border-[var(--gold)] transition-colors"
          />
          <input 
            type="tel" 
            placeholder="Phone Number" 
            required
            className="flex-1 min-w-[200px] bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.15)] rounded px-[18px] py-[14px] text-[var(--white)] font-['Barlow'] text-[14px] outline-none focus:border-[var(--gold)] transition-colors"
          />
          <button type="submit" className="bg-[var(--gold)] text-[var(--black)] border-none cursor-pointer px-8 py-[14px] rounded font-['Barlow'] text-[14px] font-bold tracking-[1.5px] uppercase hover:bg-[var(--gold-light)] transition-colors w-full md:w-auto">
            Send Message
          </button>
        </form>
        
        <div className="mt-12 text-[14px] text-[var(--silver)] flex flex-wrap justify-center gap-4">
          <span>📍 Lagos, Nigeria</span>
          <span className="hidden sm:inline">·</span>
          <span>📞 +2349037968366</span>
          <span className="hidden sm:inline">·</span>
          <span>📧 admin@asiwaju.name.ng</span>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[var(--charcoal)] pt-[60px] pb-[32px] px-[5vw]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-12">
          <div>
            <img src={logoImg} alt="Asiwaju Fitness logo" className="w-[48px] h-[48px] rounded-lg object-cover mb-3" />
            <div className="font-['Bebas_Neue'] text-[24px] tracking-[4px] text-[var(--gold)] mb-1">ASIWAJU FITNESS</div>
            <p className="text-[12px] text-[var(--ash)] leading-[1.5] mb-6 max-w-[240px]">
              Premium fitness facility, professional equipment sales, and expert coaching.
            </p>
            <div className="flex gap-3">
              {['IG', 'X', 'FB', 'WA'].map(social => (
                <button key={social} className="w-[36px] h-[36px] bg-[var(--steel)] rounded flex items-center justify-center text-[14px] cursor-pointer text-[var(--white)] border-none hover:bg-[var(--gold)] hover:text-[var(--black)] transition-colors">
                  {social}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <h5 className="text-[11px] tracking-[3px] uppercase text-[var(--gold)] mb-5">Quick Links</h5>
            <ul className="list-none flex flex-col gap-2.5">
              {["Home", "Services", "Equipment", "Health Shop", "Membership"].map(link => (
                <li key={link}>
                  <a onClick={() => scrollTo(link === 'Home' ? 'hero' : link.toLowerCase().replace(' ', '-'))} className="text-[var(--ash)] text-[13px] cursor-pointer hover:text-[var(--gold)] transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-[11px] tracking-[3px] uppercase text-[var(--gold)] mb-5">Services</h5>
            <ul className="list-none flex flex-col gap-2.5 text-[13px] text-[var(--ash)]">
              <li>Gym Training</li>
              <li>Home Gym Setup</li>
              <li>Equipment Sales</li>
              <li>Maintenance</li>
              <li>Nutrition</li>
            </ul>
          </div>

          <div>
            <h5 className="text-[11px] tracking-[3px] uppercase text-[var(--gold)] mb-5">Contact</h5>
            <ul className="list-none flex flex-col gap-2.5 text-[13px] text-[var(--ash)]">
              <li>+2349037968366</li>
              <li>admin@asiwaju.name.ng</li>
              <li>Victoria Island, Lagos</li>
              <li className="mt-2 text-[var(--gold)]">Mon - Sat: 5AM - 10PM</li>
              <li className="text-[var(--gold)]">Sun: 7AM - 8PM</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[rgba(255,255,255,0.06)] flex flex-wrap justify-between items-center gap-4">
          <div className="text-[12px] text-[var(--ash)]">© 2025 Asiwaju Fitness Service Centre. Lagos, Nigeria.</div>
          <div className="flex gap-6">
            <a href="#" className="text-[12px] text-[var(--ash)] no-underline hover:text-[var(--gold)]">Privacy Policy</a>
            <a href="#" className="text-[12px] text-[var(--ash)] no-underline hover:text-[var(--gold)]">Terms</a>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href="https://wa.me/2349037968366"
        target="_blank"
        rel="noopener noreferrer"
        data-testid="button-whatsapp"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-[56px] h-[56px] rounded-full shadow-xl transition-transform hover:scale-110 active:scale-95"
        style={{ background: "#25D366" }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="30" height="30" fill="white">
          <path d="M16 2C8.268 2 2 8.268 2 16c0 2.492.651 4.833 1.792 6.858L2 30l7.347-1.766A13.94 13.94 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.6a11.56 11.56 0 0 1-5.893-1.612l-.423-.252-4.36 1.048 1.08-4.244-.277-.437A11.534 11.534 0 0 1 4.4 16C4.4 9.593 9.593 4.4 16 4.4S27.6 9.593 27.6 16 22.407 27.6 16 27.6zm6.33-8.55c-.347-.173-2.054-1.013-2.374-1.129-.32-.115-.552-.173-.784.173-.232.347-.9 1.129-1.103 1.36-.203.232-.405.26-.752.087-.347-.174-1.464-.54-2.789-1.72-1.031-.92-1.726-2.057-1.928-2.404-.203-.347-.022-.534.152-.707.157-.155.347-.405.52-.608.174-.202.232-.347.347-.578.115-.232.058-.434-.029-.608-.087-.173-.784-1.89-1.074-2.59-.283-.68-.57-.588-.784-.598l-.667-.012a1.28 1.28 0 0 0-.926.434c-.32.347-1.217 1.188-1.217 2.898s1.245 3.363 1.418 3.596c.174.232 2.45 3.74 5.937 5.245.83.358 1.477.572 1.982.731.833.265 1.591.228 2.19.138.668-.1 2.054-.84 2.345-1.652.29-.811.29-1.507.203-1.652-.086-.145-.318-.232-.665-.405z" />
        </svg>
      </a>

    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
