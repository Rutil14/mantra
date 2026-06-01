import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Star, Quote } from 'lucide-react'
import { testimonials } from '@/config/salon'

gsap.registerPlugin(ScrollTrigger)

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.testimonials-header',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Duplicate testimonials multiple times to create a seamless infinite marquee effect
  const marqueeItems = [...testimonials, ...testimonials, ...testimonials, ...testimonials]

  return (
    <section 
      id="testimonials" 
      ref={sectionRef}
      className="relative py-24 md:py-32 lg:py-40 bg-secondary/10 overflow-hidden"
    >
      {/* Background Gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="relative">
        {/* Header */}
        <div className="testimonials-header text-center mb-16 px-6">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold text-xs tracking-[0.4em] uppercase mb-4 font-semibold"
          >
            Client Stories
          </motion.p>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-foreground mb-6"
          >
            What Our Clients Say
          </motion.h2>
        </div>

        {/* Continuous Horizontal Marquee Container */}
        <div className="marquee-container py-4 relative mask-image-linear">
          {/* Subtle fading edge overlay for luxury look */}
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none hidden md:block" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none hidden md:block" />

          {/* Scrolling Marquee Content */}
          <div className="marquee-content px-4">
            {marqueeItems.map((testimonial, index) => (
              <div
                key={index}
                className="w-[300px] sm:w-[360px] md:w-[420px] shrink-0 p-8 bg-card border border-border/40 shadow-sm flex flex-col justify-between transition-all duration-300 hover:border-gold/30 hover:shadow-md select-none"
              >
                <div>
                  {/* Quote Icon & Rating */}
                  <div className="flex items-center justify-between mb-6">
                    <Quote className="w-8 h-8 text-gold/20" />
                    <div className="flex gap-0.5">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                      ))}
                    </div>
                  </div>

                  {/* Testimonial Text */}
                  <p className="font-serif text-base md:text-lg text-foreground italic leading-relaxed mb-6 font-light">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-4 mt-auto pt-6 border-t border-border/20">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="text-left">
                    <p className="text-sm font-semibold text-foreground tracking-wide">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-gold uppercase tracking-[0.1em] mt-0.5">
                      {testimonial.service}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

