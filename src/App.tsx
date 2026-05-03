/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Clock, 
  Wallet, 
  ChefHat, 
  MapPin, 
  PhoneCall, 
  Star, 
  Instagram, 
  Menu as MenuIcon, 
  X,
  Coffee,
  Utensils,
  Beef,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Smooth scroll helper
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative w-full overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-beige/90 backdrop-blur-md border-b border-espresso/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 cursor-pointer" onClick={() => scrollTo('hero')}>
              <h1 className="text-2xl font-black text-espresso tracking-tighter">
                THE CAFE <span className="text-sage">ATICAS</span>
              </h1>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollTo('menu')} className="text-espresso hover:text-sage transition-colors font-medium">Menu</button>
              <button onClick={() => scrollTo('about')} className="text-espresso hover:text-sage transition-colors font-medium">About</button>
              <button onClick={() => scrollTo('location')} className="text-espresso hover:text-sage transition-colors font-medium">Location</button>
              <button 
                onClick={() => scrollTo('location')}
                className="bg-espresso text-beige px-6 py-2.5 rounded-full font-bold hover:bg-espresso-800 transition-colors shadow-sm"
              >
                Get Directions
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-espresso hover:text-sage focus:outline-none p-2"
              >
                {isMobileMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-beige pt-24 px-4 pb-6 md:hidden flex flex-col"
          >
            <div className="flex flex-col space-y-6 text-center text-xl font-sans mt-8">
              <button onClick={() => scrollTo('menu')} className="text-espresso font-semibold p-4 border-b border-espresso/10">Today's Menu</button>
              <button onClick={() => scrollTo('about')} className="text-espresso font-semibold p-4 border-b border-espresso/10">Our Story</button>
              <button onClick={() => scrollTo('location')} className="text-espresso font-semibold p-4 border-b border-espresso/10">Find Us</button>
              <button 
                onClick={() => scrollTo('location')}
                className="bg-espresso text-beige px-6 py-4 rounded-full font-bold mt-4 mx-4 shadow-md flex items-center justify-center gap-2"
              >
                <MapPin size={20} />
                Get Directions
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow pt-20">
        {/* HERO SECTION */}
        <section id="hero" className="relative h-[85vh] min-h-[600px] flex items-center w-full">
          <div className="absolute inset-0 z-0 selection:bg-transparent">
            {/* Dark overlay for text readability */}
            <div className="absolute inset-0 bg-espresso/60 mix-blend-multiply z-10" />
            <img 
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=2000" 
              alt="Warm interior of The Cafe Aticas" 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-2xl"
            >
              <span className="inline-block py-1 px-3 rounded-full bg-sage/90 text-espresso font-bold text-sm tracking-wider mb-6">
                JUJA'S FAVORITE SPOT
              </span>
              <h2 className="text-5xl md:text-7xl font-bold text-beige leading-tight mb-6">
                Your Daily <br/>Escape in Juja.
              </h2>
              <p className="text-xl md:text-2xl text-beige/90 mb-10 font-serif leading-relaxed">
                Freshly brewed coffee, home-style meals, and the warmest seat in town.
              </p>
              <button 
                onClick={() => scrollTo('menu')}
                className="bg-sage text-espresso hover:bg-beige hover:text-espresso px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg flex items-center gap-3 group"
              >
                View Today's Menu
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </section>

        {/* LIVE HOURS BANNER */}
        <div className="bg-sage text-espresso py-3 px-4 shadow-inner relative z-30 flex items-center justify-center">
          <div className="flex items-center gap-3 text-sm md:text-base font-bold tracking-wide">
            <div className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
            OPEN NOW UNTIL 12:00 AM
          </div>
        </div>

        {/* THE PROMISE */}
        <section className="py-20 bg-beige w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">
              <div className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-beige-dark transition-colors">
                <div className="w-16 h-16 bg-sage-50 rounded-full flex items-center justify-center mb-6 text-sage shadow-sm">
                  <Clock size={32} />
                </div>
                <h3 className="text-2xl mb-4 text-espresso">Quick Service</h3>
                <p className="text-espresso/70">Perfect for the student on the go or the traveler needing a rapid refresh.</p>
              </div>
              <div className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-beige-dark transition-colors">
                <div className="w-16 h-16 bg-sage-50 rounded-full flex items-center justify-center mb-6 text-sage shadow-sm">
                  <Wallet size={32} />
                </div>
                <h3 className="text-2xl mb-4 text-espresso">Affordable Quality</h3>
                <p className="text-espresso/70">Delicious meals and hot drinks that won't break the bank (Ksh 1 - 500).</p>
              </div>
              <div className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-beige-dark transition-colors">
                <div className="w-16 h-16 bg-sage-50 rounded-full flex items-center justify-center mb-6 text-sage shadow-sm">
                  <ChefHat size={32} />
                </div>
                <h3 className="text-2xl mb-4 text-espresso">Freshly Prepared</h3>
                <p className="text-espresso/70">From our kitchen to your table, everything is made fresh daily with local ingredients.</p>
              </div>
            </div>
          </div>
        </section>

        {/* MENU SECTION */}
        <section id="menu" className="py-24 bg-espresso text-beige w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Taste the Quality</h2>
              <p className="text-xl text-beige/70 max-w-2xl mx-auto">
                Our menu changes daily to ensure the freshest ingredients. Here is what you can expect when you walk through our doors.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Category 1 */}
              <div className="bg-espresso-800 rounded-3xl overflow-hidden shadow-xl border border-white/5 flex flex-col">
                <div className="h-48 overflow-hidden relative">
                  <img src="https://images.unsplash.com/photo-1533089859741-ac0a2bf405e6?auto=format&fit=crop&q=80&w=800" alt="Breakfast items" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 bg-beige text-espresso p-2 rounded-full shadow-md">
                    <Coffee size={24} />
                  </div>
                </div>
                <div className="p-8 flex-grow">
                  <h3 className="text-2xl font-bold mb-4">Breakfast Favorites</h3>
                  <ul className="space-y-4">
                    <li className="flex justify-between items-center border-b border-white/10 pb-2">
                      <span className="font-serif">House Coffee</span>
                      <span className="font-sans font-bold text-sage">Ksh 100</span>
                    </li>
                    <li className="flex justify-between items-center border-b border-white/10 pb-2">
                      <span className="font-serif">Spanish Omelette</span>
                      <span className="font-sans font-bold text-sage">From Ksh 150</span>
                    </li>
                    <li className="flex justify-between items-center border-b border-white/10 pb-2">
                      <span className="font-serif">Healthy Porridge</span>
                      <span className="font-sans font-bold text-sage"></span>
                    </li>
                    <li className="flex justify-between items-center border-b border-white/10 pb-2">
                      <span className="font-serif">Fresh Mandazi</span>
                      <span className="font-sans font-bold text-sage">Ksh 20</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Category 2 */}
              <div className="bg-espresso-800 rounded-3xl overflow-hidden shadow-xl border border-white/5 flex flex-col relative transform lg:-translate-y-4">
                <div className="absolute top-0 right-0 bg-sage text-espresso text-xs font-bold px-3 py-1 rounded-bl-lg z-10">BEST SELLER</div>
                <div className="h-48 overflow-hidden relative">
                  <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800" alt="Hearty meals" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 bg-beige text-espresso p-2 rounded-full shadow-md">
                    <Utensils size={24} />
                  </div>
                </div>
                <div className="p-8 flex-grow">
                  <h3 className="text-2xl font-bold mb-4">Main Meals</h3>
                  <p className="text-beige/70 text-sm mb-6 font-serif italic">Ask about our "Meal of the Day"</p>
                  <ul className="space-y-4">
                    <li className="flex justify-between items-center border-b border-white/10 pb-2">
                      <div className="flex flex-col">
                        <span className="font-serif">Pilau Chips</span>
                      </div>
                    </li>
                    <li className="flex justify-between items-center border-b border-white/10 pb-2">
                      <div className="flex flex-col">
                        <span className="font-serif">Beef Stew (Chapati/Ugali/Rice)</span>
                      </div>
                    </li>
                    <li className="flex justify-between items-center border-b border-white/10 pb-2">
                      <div className="flex flex-col">
                        <span className="font-serif">Chicken & French Fries</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Category 3 */}
              <div className="bg-espresso-800 rounded-3xl overflow-hidden shadow-xl border border-white/5 flex flex-col">
                <div className="h-48 overflow-hidden relative">
                  <img src="https://images.unsplash.com/photo-1603048297172-c92544798d5e?auto=format&fit=crop&q=80&w=800" alt="Fresh meat cuts" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 bg-beige text-espresso p-2 rounded-full shadow-md">
                    <Beef size={24} />
                  </div>
                </div>
                <div className="p-8 flex-grow">
                  <h3 className="text-2xl font-bold mb-4">The Butchery</h3>
                  <p className="text-beige/70 text-sm mb-6 font-serif italic">A unique offering at Aticas</p>
                  <ul className="space-y-4">
                    <li className="flex justify-between items-center border-b border-white/10 pb-2">
                      <span className="font-serif">Fresh Beef Cuts</span>
                      <span className="font-sans font-bold text-sage">Per Kg</span>
                    </li>
                    <li className="flex justify-between items-center border-b border-white/10 pb-2">
                      <span className="font-serif">Goat Meat (Mbuzi)</span>
                      <span className="font-sans font-bold text-sage">Per Kg</span>
                    </li>
                    <li className="mt-4 pt-2">
                      <p className="text-sm text-beige/80">Choose your cut and we can prepare it for you instantly, or pack it for home cooking.</p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* QR Promo - Digital Menu */}
            <div className="mt-16 bg-sage/10 border border-sage/30 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between">
              <div className="mb-6 md:mb-0 md:mr-8 text-center md:text-left">
                <h4 className="text-2xl font-bold text-sage mb-2">Already in the shop?</h4>
                <p className="text-beige/80">Scan the QR code on your table to see today's real-time specials and new additions.</p>
              </div>
              <div className="bg-white p-2 rounded-lg">
                {/* Simulated QR Code using a pattern image or simple CSS */}
                <div className="w-24 h-24 bg-espresso grid grid-cols-4 grid-rows-4 gap-1 p-1">
                  {Array.from({length: 16}).map((_, i) => (
                    <div key={i} className={`bg-white ${i%3===0 || i%5===0 ? 'opacity-0' : 'opacity-100'}`}></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT / STORY SECTION */}
        <section id="about" className="py-24 bg-beige text-espresso w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Our Story</h2>
              <div className="relative">
                <span className="absolute -top-10 -left-10 text-sage/30 text-9xl font-serif">"</span>
                <p className="text-xl md:text-2xl leading-relaxed font-serif relative z-10 italic text-espresso/80">
                  Located in the heart of Juja, The Cafe Aticas started with a simple mission: to provide a high-quality, hospitable space where a great meal doesn't break the bank. Whether you're a student looking for a quiet corner to study, or a traveler needing a refreshing stopover, our doors are open from sunrise to midnight.
                </p>
                <span className="absolute -bottom-16 -right-10 text-sage/30 text-9xl font-serif rotate-180">"</span>
              </div>
            </div>
          </div>
        </section>

        {/* LOCATION & VIBE */}
        <section id="location" className="py-0 relative w-full bg-espresso">
          <div className="flex flex-col md:flex-row">
            {/* Context/Info Side */}
            <div className="w-full md:w-1/2 p-12 md:p-20 lg:p-24 flex flex-col justify-center bg-beige-dark text-espresso">
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Find Us in Juja</h2>
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="bg-sage/20 p-3 rounded-full mr-6 text-sage mt-1">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Address</h4>
                    <p className="font-serif text-lg leading-relaxed text-espresso/80">
                      Thika Superhighway,<br/>
                      Near the Petrol Station (V2W7+VV2)<br/>
                      Juja, Kenya
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-sage/20 p-3 rounded-full mr-6 text-sage mt-1">
                    <PhoneCall size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Drive-In Convenience</h4>
                    <p className="font-serif text-lg leading-relaxed text-espresso/80 mb-4">
                      Traveling on the highway? Call ahead for quick curb-side pick-up or place an order.
                    </p>
                    <a href="tel:0786181670" className="inline-block font-sans font-bold text-sage underline underline-offset-4 decoration-2 hover:text-espresso transition-colors">
                      0786 181670
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="mt-12 text-center md:text-left">
                <a 
                  href="https://maps.google.com/?q=V2W7+VV2,+Juja" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-espresso text-beige hover:bg-sage hover:text-espresso px-8 py-4 rounded-full font-bold text-lg transition-all shadow-md group w-full md:w-auto"
                >
                  <MapPin size={20} className="mr-3" />
                  Get Directions on Maps
                </a>
              </div>
            </div>

            {/* Map Side placeholder - using static decorative image */}
            <div className="w-full md:w-1/2 min-h-[400px] bg-slate-200 relative group overflow-hidden">
               {/* Replace src with a real google map embed if available, using an image for now to represent location */}
               <img 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000" 
                  alt="Map Location" 
                  className="w-full h-full object-cover opacity-80 mix-blend-luminosity group-hover:mix-blend-normal group-hover:scale-105 transition-all duration-700"
               />
               <div className="absolute inset-0 bg-espresso/20 pointer-events-none" />
               
               {/* Center PIN overlay */}
               <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center drop-shadow-xl">
                 <div className="bg-sage text-espresso p-4 rounded-full shadow-2xl relative mb-2 animate-bounce">
                    <MapPin size={32} />
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-sage rotate-45" />
                 </div>
                 <div className="w-16 h-4 bg-black/30 rounded-full blur-md mt-2" />
               </div>
            </div>
          </div>
        </section>

        {/* SOCIAL PROOF */}
        <section className="py-24 bg-beige w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-espresso">What the Locals Say</h2>
              <div className="flex justify-center items-center gap-1 mb-4">
                {[1,2,3,4].map(i => <Star key={i} size={24} className="fill-sage text-sage" />)}
                <div className="relative">
                  <Star size={24} className="fill-sage/40 text-sage/40" />
                  <div className="absolute top-0 bottom-0 left-0 overflow-hidden w-1/2">
                    <Star size={24} className="fill-sage text-sage" />
                  </div>
                </div>
                <span className="ml-3 font-bold text-lg text-espresso/70">4.5 Average (173 Reviews on Google)</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Review 1 */}
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-black/5">
                <div className="flex mb-4">
                  {[1,2,3,4,5].map(i => <Star key={i} size={16} className="fill-sage text-sage" />)}
                </div>
                <p className="font-serif italic text-lg text-espresso/90 mb-6">"Best place to study in Juja. The coffee is strong, the Wi-Fi is reliable, and no one rushes you. A lifesaver during finals."</p>
                <div className="font-bold font-sans text-espresso">- JKUAT Engineering Student</div>
              </div>

              {/* Review 2 */}
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-black/5">
                <div className="flex mb-4">
                  {[1,2,3,4,5].map(i => <Star key={i} size={16} className="fill-sage text-sage" />)}
                </div>
                <p className="font-serif italic text-lg text-espresso/90 mb-6">"Stopped here on my way from Nairobi to Nyeri. Quick service, incredibly affordable breakfast, and the staff is wonderful."</p>
                <div className="font-bold font-sans text-espresso">- David M. (Traveler)</div>
              </div>
            </div>
            
            {/* Instagram Plug */}
            <div className="mt-20 text-center">
              <a href="#" className="inline-flex items-center text-espresso hover:text-sage font-bold text-xl transition-colors group">
                <Instagram size={28} className="mr-3 group-hover:-rotate-12 transition-transform" />
                #TheCafeAticas
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-espresso text-beige-dark py-12 border-t border-white/10 relative pb-28 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div>
            <h2 className="text-2xl font-black text-beige tracking-tighter mb-2">
              THE CAFE <span className="text-sage">ATICAS</span>
            </h2>
            <p className="font-serif text-sm opacity-70">Juja's favorite spot for food, coffee, and comfort.</p>
          </div>

          <div className="flex gap-6">
            <a href="#" className="hover:text-sage transition-colors"><Instagram size={24} /></a>
            <a href="#" className="hover:text-sage transition-colors"><PhoneCall size={24} /></a>
            <a href="#" className="hover:text-sage transition-colors"><MapPin size={24} /></a>
          </div>

          <div className="text-sm font-sans opacity-60">
            &copy; {new Date().getFullYear()} The Cafe Aticas. All rights reserved.
          </div>
        </div>
      </footer>

      {/* FLOATING MOBILE CTA */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-espresso to-transparent z-50 pointer-events-none">
        <div className="flex gap-2 pointer-events-auto">
          <a 
            href="tel:0786181670" 
            className="flex-1 bg-sage text-espresso py-3 rounded-xl font-bold shadow-lg flex items-center justify-center"
          >
            <PhoneCall size={18} className="mr-2" /> Call to Order
          </a>
          <a 
            href="https://maps.google.com/?q=V2W7+VV2,+Juja" target="_blank" rel="noreferrer"
            className="flex-1 bg-espresso border border-sage text-sage py-3 rounded-xl font-bold shadow-lg flex items-center justify-center"
          >
            <MapPin size={18} className="mr-2" /> Directions
          </a>
        </div>
      </div>

    </div>
  );
}
