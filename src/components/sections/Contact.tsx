import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react'
import { salonConfig } from '@/config/salon'

gsap.registerPlugin(ScrollTrigger)

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-item',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-grid',
            start: 'top 80%',
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      content: salonConfig.address,
      action: {
        label: 'Get Directions',
        href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(salonConfig.address)}`,
      }
    },
    {
      icon: Phone,
      title: 'Call Us',
      content: salonConfig.phone,
      action: {
        label: 'Call Now',
        href: `tel:${salonConfig.phone}`,
      }
    },
    {
      icon: Mail,
      title: 'Email Us',
      content: salonConfig.email,
      action: {
        label: 'Send Email',
        href: `mailto:${salonConfig.email}`,
      }
    },
  ]

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="relative py-24 md:py-32 lg:py-40"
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
            Find Us
          </motion.p>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-foreground mb-6"
          >
            Visit Our Studio
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-muted-foreground"
          >
            Located in the heart of Saiyed Vasna, Vadodara, our studio offers a tranquil escape 
            from the everyday.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[400px] bg-muted overflow-hidden group"
          >
            <iframe
              src={salonConfig.mapEmbed}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-500"
            />

            {/* Top-right "View on Google Maps" button */}
            <a 
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(salonConfig.fullName + ' ' + salonConfig.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-4 right-4 bg-background/90 hover:bg-background backdrop-blur-sm border border-border px-3 py-1.5 text-xs text-foreground font-medium flex items-center gap-1.5 shadow-md hover:border-gold hover:text-gold transition-all duration-300 z-10"
            >
              <MapPin className="w-3.5 h-3.5 text-gold animate-bounce" />
              <span>View Larger Map</span>
            </a>
            
            {/* Overlay with address */}
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(salonConfig.fullName + ' ' + salonConfig.address)}`}
              target="_blank"
              rel="noopener noreferrer" 
              className="absolute bottom-4 left-4 right-4 md:right-auto bg-card hover:bg-card/95 p-4 md:p-6 border border-border hover:border-gold transition-all duration-300 block cursor-pointer group/mapcard shadow-lg z-10"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center shrink-0 group-hover/mapcard:bg-gold/30 transition-colors">
                  <Navigation className="w-5 h-5 text-gold group-hover/mapcard:scale-110 transition-transform" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground mb-1 flex items-center gap-2">
                    {salonConfig.fullName}
                    <span className="text-[9px] bg-gold/25 text-gold px-1.5 py-0.5 rounded uppercase tracking-wider font-semibold">
                      Open Map
                    </span>
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {salonConfig.address}
                  </p>
                </div>
              </div>
            </a>
          </motion.div>

          {/* Contact Info & Hours */}
          <div className="contact-grid space-y-8">
            {/* Contact Cards */}
            {contactInfo.map((item, index) => (
              <motion.div
                key={item.title}
                className="contact-item flex items-start gap-4 p-6 bg-card border border-border hover:border-gold/50 transition-colors"
                whileHover={{ x: 4 }}
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-gold" />
                </div>
                <div className="flex-1">
                  <p className="text-xs tracking-[0.15em] uppercase text-muted-foreground mb-1">
                    {item.title}
                  </p>
                  <p className="text-foreground mb-2">{item.content}</p>
                  <a
                    href={item.action.href}
                    target={item.action.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.action.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-sm text-gold hover:underline"
                  >
                    {item.action.label}
                  </a>
                </div>
              </motion.div>
            ))}

            {/* Working Hours */}
            <motion.div
              className="contact-item p-6 bg-card border border-border"
              whileHover={{ x: 4 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-xs tracking-[0.15em] uppercase text-muted-foreground">
                    Opening Hours
                  </p>
                </div>
              </div>
              
              <div className="space-y-3">
                {salonConfig.hours.map((schedule, index) => (
                  <div 
                    key={schedule.day}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-muted-foreground">{schedule.day}</span>
                    <span className={schedule.time === 'Closed' ? 'text-muted-foreground' : 'text-foreground'}>
                      {schedule.time}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
