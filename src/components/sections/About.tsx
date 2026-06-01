import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Award, Sparkles, Users, Calendar } from 'lucide-react'
import { salonConfig } from '@/config/salon'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { icon: Calendar, value: '15+', label: 'Years Experience' },
  { icon: Users, value: '10K+', label: 'Happy Clients' },
  { icon: Award, value: '25+', label: 'Awards Won' },
  { icon: Sparkles, value: '100%', label: 'Satisfaction' },
]

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['5%', '-5%'])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text reveal animation
      gsap.fromTo(
        '.about-text-reveal',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          }
        }
      )

      // Stats card zoom-in fade-in animation
      gsap.fromTo(
        '.stat-item',
        { scale: 0.9, opacity: 0, y: 30 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: 'back.out(1.5)',
          scrollTrigger: {
            trigger: '.stats-container',
            start: 'top 85%',
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden bg-background"
    >
      {/* Editorial Decorative Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]">
        <div className="absolute -left-20 top-20 text-[12vw] font-serif font-light tracking-[0.2em] uppercase select-none">
          Artistry
        </div>
      </div>

      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Image Side - 5 cols */}
          <motion.div 
            ref={imageRef}
            className="relative lg:col-span-5 order-2 lg:order-1"
            style={{ y: imageY }}
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-muted">
              <motion.img
                src="https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&h=1000&fit=crop"
                alt="Luxury Hair Craft"
                className="w-full h-full object-cover filter brightness-[0.95]"
                initial={{ scale: 1.15 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            
            {/* Decorative Minimal Line Frame */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-gold/20 -z-10" />
            
            {/* Minimal Luxury Stamp */}
            <div className="absolute bottom-6 left-6 bg-background/95 backdrop-blur px-6 py-4 border border-border/50 shadow-sm hidden sm:block">
              <p className="text-[10px] tracking-[0.3em] uppercase text-gold">Est. 2011</p>
              <p className="font-serif text-sm tracking-wider text-foreground mt-0.5">{salonConfig.fullName}</p>
            </div>
          </motion.div>

          {/* Content Side - 7 cols */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
            <p className="about-text-reveal text-gold text-xs tracking-[0.4em] uppercase mb-4 font-medium">
              Philosophy
            </p>
            
            <h2 className="about-text-reveal font-serif text-4xl md:text-5xl lg:text-6xl font-light text-foreground mb-6 leading-[1.1] tracking-tight">
              Our Craft & Philosophy
            </h2>

            <p className="about-text-reveal font-serif text-xl md:text-2xl font-light text-foreground/90 italic mb-8 leading-relaxed border-l border-gold pl-6 max-w-2xl">
              &ldquo;{salonConfig.description}&rdquo;
            </p>

            <p className="about-text-reveal text-muted-foreground text-base md:text-lg leading-relaxed mb-10 max-w-xl">
              At {salonConfig.fullName}, every transformation begins with understanding individuality. 
              We blend precision techniques, premium products, and modern artistry to create 
              looks that feel effortless, elegant, and uniquely personal.
            </p>

            {/* Minimal Editorial Callout */}
            <div className="about-text-reveal flex items-center gap-4 text-xs tracking-[0.25em] uppercase text-foreground/80 font-medium">
              <span className="h-px w-8 bg-gold"></span>
              <span>Couture Hair Artistry</span>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-container grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 pt-16 border-t border-border/40">
          {stats.map((stat, i) => (
            <div key={i} className="stat-item text-center group">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold/5 text-gold mb-4 group-hover:bg-gold/10 transition-colors duration-300">
                <stat.icon className="w-5 h-5 stroke-[1.25]" />
              </div>
              <p className="font-serif text-3xl md:text-4xl font-light text-foreground mb-1">
                {stat.value}
              </p>
              <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

