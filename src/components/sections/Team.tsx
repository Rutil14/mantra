import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Instagram } from 'lucide-react'
import { teamMembers } from '@/config/salon'

gsap.registerPlugin(ScrollTrigger)

export function Team() {
  const sectionRef = useRef<HTMLElement>(null)
  const [hoveredMember, setHoveredMember] = useState<number | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.team-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.team-grid',
            start: 'top 80%',
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      id="team" 
      ref={sectionRef}
      className="relative py-24 md:py-32 lg:py-40 bg-secondary/30"
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold text-xs tracking-[0.4em] uppercase mb-4"
          >
            Our Team
          </motion.p>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-foreground mb-6"
          >
            Meet Our Artists
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-muted-foreground"
          >
            Our talented team of stylists brings years of experience and a passion 
            for beauty to every client interaction.
          </motion.p>
        </div>

        {/* Team Grid */}
        <div className="team-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              className="team-card group relative"
              onMouseEnter={() => setHoveredMember(index)}
              onMouseLeave={() => setHoveredMember(null)}
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden mb-6">
                <motion.img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                  animate={{
                    scale: hoveredMember === index ? 1.05 : 1,
                  }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
                
                {/* Overlay */}
                <motion.div
                  className="absolute inset-0 bg-charcoal/70 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredMember === index ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.a
                    href="#"
                    className="w-12 h-12 rounded-full bg-gold flex items-center justify-center text-charcoal"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Instagram className="w-5 h-5" />
                  </motion.a>
                </motion.div>

                {/* Experience Badge */}
                <div className="absolute bottom-4 left-4 px-3 py-1 bg-gold text-charcoal text-xs tracking-wider">
                  {member.experience}
                </div>
              </div>

              {/* Info */}
              <div className="text-center">
                <h3 className="font-serif text-xl text-foreground mb-1">
                  {member.name}
                </h3>
                <p className="text-sm text-gold mb-3">{member.position}</p>
                
                {/* Specialties */}
                <div className="flex flex-wrap justify-center gap-2">
                  {member.specialties.map((specialty, i) => (
                    <span 
                      key={i}
                      className="text-xs text-muted-foreground px-2 py-1 bg-muted rounded-full"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
