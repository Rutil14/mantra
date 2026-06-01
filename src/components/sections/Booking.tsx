import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Calendar, Clock, User, Phone, Check, Sparkles, ChevronRight, ChevronLeft, Mail, HeartHandshake } from 'lucide-react'
import { services, salonConfig, teamMembers } from '@/config/salon'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

const timeSlots = [
  '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM',
  '05:00 PM', '06:00 PM', '07:00 PM'
]

type StylistType = {
  name: string
  position: string
  image: string
  specialties: string[]
}

export function Booking() {
  const sectionRef = useRef<HTMLElement>(null)
  const [currentStep, setCurrentStep] = useState(1)
  
  const [formData, setFormData] = useState({
    service: null as typeof services[0] | null,
    stylist: null as StylistType | null | 'any',
    date: '',
    time: '',
    name: '',
    phone: '',
    email: '',
    notes: ''
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.booking-container',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleNextStep = () => {
    if (currentStep === 1 && !formData.service) return
    if (currentStep === 2 && !formData.stylist) return
    if (currentStep === 3 && (!formData.date || !formData.time)) return
    setCurrentStep((prev) => prev + 1)
  }

  const handlePrevStep = () => {
    setCurrentStep((prev) => prev - 1)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.phone) return
    setIsSubmitting(true)
    
    // Simulate booking confirmation
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleReset = () => {
    setIsSubmitted(false)
    setCurrentStep(1)
    setFormData({
      service: null,
      stylist: null,
      date: '',
      time: '',
      name: '',
      phone: '',
      email: '',
      notes: ''
    })
  }

  const steps = [
    { number: 1, label: 'Service' },
    { number: 2, label: 'Expert' },
    { number: 3, label: 'Schedule' },
    { number: 4, label: 'Details' }
  ]

  const inputClasses = "w-full px-4 py-3.5 bg-background border border-border text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none transition-colors"

  return (
    <section 
      id="booking" 
      ref={sectionRef}
      className="relative py-24 md:py-32 lg:py-40 bg-secondary/20 overflow-hidden"
    >
      <div className="container mx-auto px-6 relative">
        <div className="booking-container max-w-5xl mx-auto">
          
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Side: Dynamic Progress & Summary (4 cols) */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-8">
              <div>
                <span className="text-gold text-xs tracking-[0.4em] uppercase mb-4 block font-semibold">
                  Reserve
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground mb-4 leading-tight">
                  Book Your <br />
                  <span className="text-gold">Appointment</span>
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Embark on your journey towards sophisticated hair artistry. Guided step by step.
                </p>
              </div>

              {/* Step Progress Indicators */}
              <div className="flex flex-col gap-4 border-l border-border/40 pl-6 py-2">
                {steps.map((s) => (
                  <div key={s.number} className="flex items-center gap-4 group">
                    <div className={cn(
                      "w-7 h-7 rounded-full flex items-center justify-center text-xs border transition-all duration-300 font-medium",
                      currentStep === s.number 
                        ? "border-gold bg-gold text-charcoal shadow-md shadow-gold/10 scale-110" 
                        : currentStep > s.number 
                          ? "border-gold/50 bg-gold/10 text-gold" 
                          : "border-border text-muted-foreground"
                    )}>
                      {currentStep > s.number ? <Check className="w-3.5 h-3.5 stroke-[2.5]" /> : s.number}
                    </div>
                    <span className={cn(
                      "text-xs tracking-[0.2em] uppercase transition-colors duration-300",
                      currentStep === s.number ? "text-foreground font-semibold" : "text-muted-foreground"
                    )}>
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Live Receipt / Selection Preview Box */}
              {(formData.service || formData.stylist || formData.date) && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 bg-card border border-border/60 shadow-sm relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-full blur-2xl pointer-events-none" />
                  
                  <h4 className="text-[10px] tracking-[0.3em] uppercase text-gold font-semibold mb-4 border-b border-border/40 pb-2">
                    Booking Summary
                  </h4>
                  
                  <ul className="space-y-3.5 text-xs text-muted-foreground">
                    {formData.service && (
                      <li className="flex justify-between items-start gap-4">
                        <span className="shrink-0 text-[10px] tracking-wider uppercase text-muted-foreground/60">Service</span>
                        <div className="text-right">
                          <p className="text-foreground font-medium">{formData.service.name}</p>
                          <p className="text-[10px] text-gold mt-0.5">{formData.service.price} • {formData.service.duration}</p>
                        </div>
                      </li>
                    )}

                    {formData.stylist && (
                      <li className="flex justify-between items-start gap-4">
                        <span className="shrink-0 text-[10px] tracking-wider uppercase text-muted-foreground/60">Stylist</span>
                        <span className="text-foreground font-medium text-right">
                          {formData.stylist === 'any' ? 'Any Available Expert' : formData.stylist.name}
                        </span>
                      </li>
                    )}

                    {(formData.date || formData.time) && (
                      <li className="flex justify-between items-start gap-4">
                        <span className="shrink-0 text-[10px] tracking-wider uppercase text-muted-foreground/60">Schedule</span>
                        <div className="text-right">
                          {formData.date && <p className="text-foreground font-medium">{formData.date}</p>}
                          {formData.time && <p className="text-[10px] text-gold mt-0.5">{formData.time}</p>}
                        </div>
                      </li>
                    )}
                  </ul>
                </motion.div>
              )}
            </div>

            {/* Right Side: Step Wizard Form (8 cols) */}
            <div className="lg:col-span-8 bg-card border border-border p-6 md:p-10 shadow-sm relative min-h-[480px] flex flex-col justify-between">
              
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-grow flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-gold/15 flex items-center justify-center text-gold mb-6 shadow-md">
                      <Sparkles className="w-8 h-8 stroke-[1.5]" />
                    </div>
                    
                    <h3 className="font-serif text-3xl font-light text-foreground mb-4">
                      Booking Confirmed
                    </h3>
                    
                    <p className="text-muted-foreground text-sm max-w-md mx-auto mb-8 leading-relaxed">
                      Thank you, <strong className="text-foreground">{formData.name}</strong>. Your luxury hair experience has been scheduled. A confirmation receipt has been sent to your email.
                    </p>

                    {/* Receipt Details card */}
                    <div className="w-full max-w-sm p-6 border border-gold/20 bg-secondary/10 text-left space-y-3 mb-10 text-xs text-muted-foreground">
                      <div className="flex justify-between border-b border-border/40 pb-2">
                        <span className="uppercase text-[10px]">Service</span>
                        <span className="text-foreground font-semibold">{formData.service?.name}</span>
                      </div>
                      <div className="flex justify-between border-b border-border/40 pb-2">
                        <span className="uppercase text-[10px]">Expert</span>
                        <span className="text-foreground font-semibold">
                          {formData.stylist === 'any' ? 'Any Available Stylist' : formData.stylist?.name}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-border/40 pb-2">
                        <span className="uppercase text-[10px]">Date</span>
                        <span className="text-foreground font-semibold">{formData.date}</span>
                      </div>
                      <div className="flex justify-between border-b border-border/40 pb-2">
                        <span className="uppercase text-[10px]">Time Slot</span>
                        <span className="text-gold font-semibold">{formData.time}</span>
                      </div>
                      <div className="flex justify-between pt-1">
                        <span className="uppercase text-[10px]">Rate</span>
                        <span className="text-foreground font-bold text-sm">{formData.service?.price}</span>
                      </div>
                    </div>

                    <button
                      onClick={handleReset}
                      className="px-8 py-3.5 border border-foreground text-foreground text-xs tracking-widest uppercase hover:bg-foreground hover:text-background transition-all font-semibold"
                    >
                      Book Another Visit
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="flex-grow flex flex-col justify-between"
                  >
                    
                    {/* STEP 1: SERVICE SELECTION */}
                    {currentStep === 1 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-serif text-2xl font-light text-foreground mb-2">
                            Select Service
                          </h3>
                          <p className="text-muted-foreground text-xs leading-relaxed">
                            Choose from our signature couturier service menu.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[320px] overflow-y-auto pr-1">
                          {services.map((item) => (
                            <div
                              key={item.id}
                              onClick={() => setFormData({ ...formData, service: item })}
                              className={cn(
                                "p-5 border cursor-pointer transition-all duration-300 flex justify-between items-center text-left relative",
                                formData.service?.id === item.id 
                                  ? "border-gold bg-gold/5 shadow-sm" 
                                  : "border-border hover:border-gold/40 hover:bg-secondary/10"
                              )}
                            >
                              <div className="pr-4">
                                <h4 className="font-medium text-sm text-foreground mb-1">{item.name}</h4>
                                <span className="text-[10px] text-muted-foreground tracking-wider uppercase">{item.duration}</span>
                              </div>
                              <span className="text-gold text-sm font-bold tracking-tight shrink-0">{item.price}</span>
                              
                              {formData.service?.id === item.id && (
                                <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-gold flex items-center justify-center text-charcoal">
                                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* STEP 2: STYLIST / WORKER SELECTION */}
                    {currentStep === 2 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-serif text-2xl font-light text-foreground mb-2">
                            Choose Stylist
                          </h3>
                          <p className="text-muted-foreground text-xs leading-relaxed">
                            Select an elite artist to design your transformation.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {/* Any Stylist Option */}
                          <div
                            onClick={() => setFormData({ ...formData, stylist: 'any' })}
                            className={cn(
                              "p-4 border cursor-pointer transition-all duration-300 flex items-center gap-4 text-left relative",
                              formData.stylist === 'any'
                                ? "border-gold bg-gold/5 shadow-sm"
                                : "border-border hover:border-gold/40 hover:bg-secondary/10"
                            )}
                          >
                            <div className="w-12 h-12 rounded-full border border-border bg-muted flex items-center justify-center text-muted-foreground shrink-0">
                              <HeartHandshake className="w-6 h-6 stroke-[1.25] text-gold" />
                            </div>
                            <div>
                              <h4 className="font-medium text-sm text-foreground">Any Stylist</h4>
                              <p className="text-[10px] text-muted-foreground mt-0.5">Let us pair you with our best expert</p>
                            </div>
                            {formData.stylist === 'any' && (
                              <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-gold flex items-center justify-center text-charcoal">
                                <Check className="w-2.5 h-2.5 stroke-[3]" />
                              </div>
                            )}
                          </div>

                          {/* Team Members List */}
                          {teamMembers.map((member) => (
                            <div
                              key={member.name}
                              onClick={() => setFormData({ ...formData, stylist: member })}
                              className={cn(
                                "p-4 border cursor-pointer transition-all duration-300 flex items-center gap-4 text-left relative",
                                (formData.stylist !== 'any' && formData.stylist?.name === member.name)
                                  ? "border-gold bg-gold/5 shadow-sm"
                                  : "border-border hover:border-gold/40 hover:bg-secondary/10"
                              )}
                            >
                              <img
                                src={member.image}
                                alt={member.name}
                                className="w-12 h-12 rounded-full object-cover shrink-0 grayscale-[20%]"
                              />
                              <div>
                                <h4 className="font-medium text-sm text-foreground">{member.name}</h4>
                                <p className="text-[10px] text-gold tracking-wide mt-0.5">{member.position}</p>
                              </div>
                              
                              {(formData.stylist !== 'any' && formData.stylist?.name === member.name) && (
                                <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-gold flex items-center justify-center text-charcoal">
                                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* STEP 3: SCHEDULE DATE & TIME */}
                    {currentStep === 3 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-serif text-2xl font-light text-foreground mb-2">
                            Select Schedule
                          </h3>
                          <p className="text-muted-foreground text-xs leading-relaxed">
                            Pick a date and convenient daily session slot.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Date Input */}
                          <div>
                            <label className="block text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-2">
                              Choose Date *
                            </label>
                            <div className="relative">
                              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                              <input
                                type="date"
                                required
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                min={new Date().toISOString().split('T')[0]}
                                className={cn(inputClasses, "pl-11")}
                              />
                            </div>
                          </div>

                          {/* Time Slots Grid */}
                          <div>
                            <label className="block text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-2">
                              Available Time Slot *
                            </label>
                            <div className="grid grid-cols-3 gap-2 max-h-[220px] overflow-y-auto pr-1">
                              {timeSlots.map((time) => (
                                <button
                                  key={time}
                                  type="button"
                                  onClick={() => setFormData({ ...formData, time })}
                                  className={cn(
                                    "py-2 text-[10px] tracking-wide uppercase transition-all duration-300 text-center font-medium",
                                    formData.time === time
                                      ? "bg-gold text-charcoal shadow-sm"
                                      : "border border-border text-foreground hover:border-gold/50"
                                  )}
                                >
                                  {time.replace(':00', '')}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* STEP 4: DETAILS FORM & CONFIRMATION */}
                    {currentStep === 4 && (
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                          <h3 className="font-serif text-2xl font-light text-foreground mb-2">
                            Personal Details
                          </h3>
                          <p className="text-muted-foreground text-xs leading-relaxed">
                            Provide your coordinates to secure the booking.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {/* Full Name */}
                          <div className="sm:col-span-2">
                            <label className="block text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-2">
                              Full Name *
                            </label>
                            <div className="relative">
                              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                              <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="Enter your full name"
                                className={cn(inputClasses, "pl-11")}
                              />
                            </div>
                          </div>

                          {/* Phone */}
                          <div>
                            <label className="block text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-2">
                              Phone Number *
                            </label>
                            <div className="relative">
                              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                              <input
                                type="tel"
                                required
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                placeholder="Your mobile number"
                                className={cn(inputClasses, "pl-11")}
                              />
                            </div>
                          </div>

                          {/* Email */}
                          <div>
                            <label className="block text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-2">
                              Email Address
                            </label>
                            <div className="relative">
                              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                              <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                placeholder="Your email address"
                                className={cn(inputClasses, "pl-11")}
                              />
                            </div>
                          </div>

                          {/* Special Notes */}
                          <div className="sm:col-span-2">
                            <label className="block text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-2">
                              Special Requests
                            </label>
                            <textarea
                              rows={3}
                              value={formData.notes}
                              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                              placeholder="Any preferences or specific notes for your stylist..."
                              className={cn(inputClasses, "resize-none")}
                            />
                          </div>
                        </div>

                        {/* Hidden submit trigger button */}
                        <button type="submit" id="booking-submit-btn" className="hidden" />
                      </form>
                    )}

                    {/* Step Wizard Action Buttons */}
                    <div className="flex items-center justify-between border-t border-border/40 pt-6 mt-8">
                      {currentStep > 1 ? (
                        <button
                          type="button"
                          onClick={handlePrevStep}
                          className="flex items-center gap-2 text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors py-2 font-medium"
                        >
                          <ChevronLeft className="w-4 h-4" />
                          <span>Back</span>
                        </button>
                      ) : (
                        <div />
                      )}

                      {currentStep < 4 ? (
                        <button
                          type="button"
                          onClick={handleNextStep}
                          disabled={
                            (currentStep === 1 && !formData.service) ||
                            (currentStep === 2 && !formData.stylist) ||
                            (currentStep === 3 && (!formData.date || !formData.time))
                          }
                          className="flex items-center gap-2 px-6 py-3 bg-foreground text-background text-xs tracking-widest uppercase hover:bg-gold hover:text-charcoal transition-all font-semibold disabled:opacity-30 disabled:pointer-events-none"
                        >
                          <span>Next Step</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => document.getElementById('booking-submit-btn')?.click()}
                          disabled={isSubmitting || !formData.name || !formData.phone}
                          className="flex items-center gap-2 px-8 py-3.5 bg-gold text-charcoal text-xs tracking-widest uppercase hover:bg-gold-light transition-all font-semibold disabled:opacity-50 disabled:pointer-events-none"
                        >
                          <span>{isSubmitting ? 'Booking...' : 'Book Visit'}</span>
                          <Sparkles className="w-4 h-4 stroke-[1.5]" />
                        </button>
                      )}
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>
              
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}

