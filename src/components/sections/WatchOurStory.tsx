import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, X } from 'lucide-react'
import { salonConfig } from '@/config/salon'

export function WatchOurStory() {
  const [isOpen, setIsOpen] = useState(false)

  // Premium, atmospheric hair salon & fashion b-roll
  const videoUrl = "https://www.youtube.com/embed/T5Z_Mh46-Q4?autoplay=1&mute=1&loop=1&playlist=T5Z_Mh46-Q4"

  return (
    <section 
      id="story" 
      className="relative py-24 md:py-32 bg-secondary/20 overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Side: Cinematic Video Thumbnail (7 cols) */}
          <div className="lg:col-span-7 relative group cursor-pointer" onClick={() => setIsOpen(true)}>
            <div className="relative aspect-[16/9] overflow-hidden bg-charcoal">
              <motion.img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&h=675&fit=crop"
                alt="Cinematic Story Thumbnail"
                className="w-full h-full object-cover filter brightness-[0.7] group-hover:brightness-[0.6] transition-all duration-700"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              />
              
              {/* Play Button Overlay with luxury ripple animation */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative flex items-center justify-center">
                  <div className="absolute w-24 h-24 bg-gold/20 rounded-full animate-ping pointer-events-none" style={{ animationDuration: '3s' }} />
                  <div className="absolute w-28 h-28 bg-gold/10 rounded-full animate-pulse pointer-events-none" />
                  
                  {/* Main Circle */}
                  <motion.div 
                    className="w-16 h-16 rounded-full bg-background border border-gold flex items-center justify-center text-gold shadow-2xl relative z-10"
                    whileHover={{ scale: 1.1, backgroundColor: 'var(--gold)', color: 'var(--charcoal)' }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Play className="w-6 h-6 fill-current translate-x-0.5" />
                  </motion.div>
                </div>
              </div>

              {/* Bottom Subtle Overlay Bar */}
              <div className="absolute bottom-4 left-6 right-6 flex justify-between text-[10px] tracking-[0.25em] text-cream/70 uppercase">
                <span>{salonConfig.fullName} Experience</span>
                <span>02:15</span>
              </div>
            </div>
            
            {/* Elegant Background Shadow Border */}
            <div className="absolute -bottom-3 -right-3 w-full h-full border border-gold/15 -z-10 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-500" />
          </div>

          {/* Right Side: Editorial Content (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-gold text-xs tracking-[0.4em] uppercase mb-4 font-medium">
              The Film
            </span>
            
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-foreground mb-6 leading-tight tracking-tight">
              Watch Our Story
            </h2>
            
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
              Discover the artistry, passion, and transformation journey behind {salonConfig.fullName}. 
              Every service is crafted to enhance confidence and celebrate individuality.
            </p>

            <div>
              <motion.button
                onClick={() => setIsOpen(true)}
                className="inline-flex items-center gap-3 group text-xs tracking-[0.3em] uppercase text-foreground hover:text-gold transition-colors font-semibold relative py-2"
                whileHover={{ x: 5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <span>▶ Watch Film</span>
                <span className="absolute bottom-0 left-0 w-8 h-[2px] bg-gold group-hover:w-full transition-all duration-300" />
              </motion.button>
            </div>
          </div>

        </div>
      </div>

      {/* Luxury Video Modal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 backdrop-blur-md p-4"
          >
            {/* Close gesture handler area / click backdrop to close */}
            <div className="absolute inset-0" onClick={() => setIsOpen(false)} />
            
            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-5xl aspect-[16/9] bg-black border border-gold/20 shadow-2xl z-10"
            >
              {/* Close Button */}
              <motion.button
                onClick={() => setIsOpen(false)}
                className="absolute -top-12 right-0 text-cream/80 hover:text-gold flex items-center gap-2 text-xs tracking-widest uppercase transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                <span>Close</span>
                <X className="w-5 h-5" />
              </motion.button>

              {/* Video Iframe Container */}
              <div className="w-full h-full">
                <iframe
                  src={videoUrl}
                  title={`${salonConfig.fullName} Story`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
