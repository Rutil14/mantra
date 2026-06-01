import { motion } from 'framer-motion'
import { Instagram, Facebook, MessageCircle, Star, MapPin, Phone, Mail, Clock } from 'lucide-react'
import { salonConfig } from '@/config/salon'
import { scrollToSection } from '@/hooks/useSmoothScroll'

const footerLinks = [
  {
    title: 'Services',
    links: [
      { name: 'Hair Cutting', href: 'services' },
      { name: 'Hair Color', href: 'services' },
      { name: 'Keratin Treatment', href: 'services' },
      { name: 'Bridal Styling', href: 'services' },
      { name: 'Makeup', href: 'services' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'About Us', href: 'about' },
      { name: 'Our Team', href: 'team' },
      { name: 'Gallery', href: 'gallery' },
      { name: 'Testimonials', href: 'testimonials' },
    ],
  },
]

const socialLinks = [
  { name: 'Instagram', icon: Instagram, href: salonConfig.social.instagram },
  { name: 'Facebook', icon: Facebook, href: salonConfig.social.facebook },
  { name: 'WhatsApp', icon: MessageCircle, href: salonConfig.social.whatsapp },
  { name: 'Google Reviews', icon: Star, href: salonConfig.social.googleReviews },
]

export function Footer() {
  const handleLinkClick = (href: string) => {
    scrollToSection(href)
  }

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <a href="#" className="flex items-baseline gap-1 mb-6">
              <span className="font-serif text-2xl font-light tracking-[0.2em]">
                {salonConfig.name}
              </span>
              <span className="text-gold text-xs tracking-[0.3em] uppercase">
                {salonConfig.tagline}
              </span>
            </a>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6">
              {salonConfig.description}. Experience the art of beauty in our luxury salon.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center text-primary-foreground/70 hover:bg-gold hover:text-primary transition-all"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links Columns */}
          {footerLinks.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <h4 className="text-xs tracking-[0.2em] uppercase mb-6 text-primary-foreground/50">
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => handleLinkClick(link.href)}
                      className="text-sm text-primary-foreground/70 hover:text-gold transition-colors"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Contact Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-xs tracking-[0.2em] uppercase mb-6 text-primary-foreground/50">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span className="text-sm text-primary-foreground/70">{salonConfig.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <a 
                  href={`tel:${salonConfig.phone}`}
                  className="text-sm text-primary-foreground/70 hover:text-gold transition-colors"
                >
                  {salonConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold shrink-0" />
                <a 
                  href={`mailto:${salonConfig.email}`}
                  className="text-sm text-primary-foreground/70 hover:text-gold transition-colors"
                >
                  {salonConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div className="text-sm text-primary-foreground/70">
                  <p>Mon - Fri: 9AM - 8PM</p>
                  <p>Sat: 10AM - 6PM</p>
                  <p>Sun: Closed</p>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-primary-foreground/50">
            &copy; {new Date().getFullYear()} {salonConfig.fullName}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <button className="text-xs text-primary-foreground/50 hover:text-gold transition-colors">
              Privacy Policy
            </button>
            <button className="text-xs text-primary-foreground/50 hover:text-gold transition-colors">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
