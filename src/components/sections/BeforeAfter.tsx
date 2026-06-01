import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { beforeAfterImages } from '@/config/salon'

gsap.registerPlugin(ScrollTrigger)

interface ComparisonSliderProps {
  before: string
  after: string
  title: string
  description: string
}

function ComparisonSlider({ before, after, title, description }: ComparisonSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)

  const handleMove = (clientX: number) => {
    if (!containerRef.current || !isDragging.current) return
    
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100)
    setSliderPosition(percentage)
  }

  const handleMouseDown = () => {
    isDragging.current = true
  }

  const handleMouseUp = () => {
    isDragging.current = false
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    handleMove(e.clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX)
  }

  useEffect(() => {
    document.addEventListener('mouseup', handleMouseUp)
    return () => document.removeEventListener('mouseup', handleMouseUp)
  }, [])

  return (
    <div className="relative">
      <div
        ref={containerRef}
        className="relative aspect-[3/4] overflow-hidden cursor-ew-resize select-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onTouchStart={handleMouseDown}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
      >
        {/* After Image (Background) */}
        <img
          src={after}
          alt="After"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Before Image (Clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img
            src={before}
            alt="Before"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Slider Line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-cream z-10"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Slider Handle */}
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 bg-gold rounded-full flex items-center justify-center shadow-lg">
            <ChevronLeft className="w-4 h-4 text-charcoal" />
            <ChevronRight className="w-4 h-4 text-charcoal" />
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-4 left-4 px-3 py-1 bg-charcoal/80 text-cream text-xs tracking-wider uppercase">
          Before
        </div>
        <div className="absolute top-4 right-4 px-3 py-1 bg-gold text-charcoal text-xs tracking-wider uppercase">
          After
        </div>
      </div>

      {/* Info */}
      <div className="mt-6 text-center">
        <h4 className="font-serif text-xl text-foreground mb-2">{title}</h4>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}

export function BeforeAfter() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.comparison-slider',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.2,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.comparison-grid',
            start: 'top 80%',
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      id="before-after" 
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
            Transformations
          </motion.p>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-foreground mb-6"
          >
            Before & After
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-muted-foreground"
          >
            Drag the slider to reveal the stunning transformations our skilled 
            stylists create every day.
          </motion.p>
        </div>

        {/* Mobile: Single Slider with Navigation */}
        <div className="md:hidden">
          <div className="comparison-slider">
            <ComparisonSlider
              before={beforeAfterImages[activeIndex].before}
              after={beforeAfterImages[activeIndex].after}
              title={beforeAfterImages[activeIndex].title}
              description={beforeAfterImages[activeIndex].description}
            />
          </div>
          
          {/* Mobile Navigation Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {beforeAfterImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === activeIndex ? 'bg-gold w-6' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop: Grid of Sliders */}
        <div className="comparison-grid hidden md:grid grid-cols-1 lg:grid-cols-3 gap-8">
          {beforeAfterImages.map((item) => (
            <div key={item.id} className="comparison-slider">
              <ComparisonSlider
                before={item.before}
                after={item.after}
                title={item.title}
                description={item.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
