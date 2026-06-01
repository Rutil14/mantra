// Salon Configuration - Easy to customize
export const salonConfig = {
  // Branding
  name: "AJ Makeover",
  tagline: "Hair & Beauty Salon",
  fullName: "AJ Makeover Hair & Beauty Salon",
  description: "Hair is not merely styled. It is thoughtfully designed.",
  heroDescription: "Experience the epitome of luxury hair and beauty services in an atmosphere designed to inspire and transform.",
  
  // Contact
  phone: "+91 7506632083",
  email: "hello@ajmakeoversalon.com",
  address: "no 6 Shop No.01, Kalyan Building, Shop No. 1, Ground Floor, 22/24B Eaarth Pillar, 134, Khadilkar Rd, Khotachiwadi, Ambewadi, Girgaon, Mumbai, Maharashtra 400004",
  
  // Social Media
  social: {
    instagram: "https://instagram.com/ajmakeoversalon",
    facebook: "https://facebook.com/ajmakeoversalon",
    whatsapp: "https://wa.me/917506632083",
    googleReviews: "https://g.page/ajmakeoversalon",
  },
  
  // Working Hours
  hours: [
    { day: "Monday", time: "10:00 AM - 8:00 PM" },
    { day: "Tuesday", time: "10:00 AM - 8:00 PM" },
    { day: "Wednesday", time: "10:00 AM - 8:00 PM" },
    { day: "Thursday", time: "10:00 AM - 8:00 PM" },
    { day: "Friday", time: "10:00 AM - 8:00 PM" },
    { day: "Saturday", time: "10:00 AM - 8:00 PM" },
    { day: "Sunday", time: "10:00 AM - 8:00 PM" },
  ],
  
  // Owner/Founder
  owner: {
    name: "Alexandra Chen",
    title: "Founder & Lead Stylist",
    experience: "15+ years",
    story: "With over 15 years of experience in the beauty industry and training from the world's most prestigious academies, Alexandra founded LUXE Studio with a singular vision: to create a sanctuary where artistry meets innovation. Her philosophy centers on enhancing each client's natural beauty while providing an experience that transcends the ordinary.",
    achievements: [
      "Celebrity Stylist for Vogue & Harper's Bazaar",
      "Trained at Vidal Sassoon Academy, London",
      "Winner of International Hair Awards 2023",
      "Featured in Elle, Cosmopolitan & InStyle"
    ],
  },
  
  // Map Embed (Mumbai, Girgaon coordinates)
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.9682701764654!2d72.8183204!3d18.9548975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7cf1cf305d4df%3A0xcbf78864700bead9!2sKhadilkar%20Rd%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
}

// Services Data
export const services = [
  {
    id: 1,
    name: "Signature Haircut",
    description: "Precision cutting tailored to your face shape and lifestyle, includes consultation and styling.",
    price: "₹1,200+",
    duration: "60 min",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=800&fit=crop",
    category: "Hair"
  },
  {
    id: 2,
    name: "Hair Color & Balayage",
    description: "Custom color formulation using premium products for dimensional, natural-looking results.",
    price: "₹4,500+",
    duration: "120 min",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=800&fit=crop",
    category: "Hair"
  },
  {
    id: 3,
    name: "Keratin Treatment",
    description: "Professional smoothing treatment that eliminates frizz and adds lasting shine.",
    price: "₹6,500+",
    duration: "180 min",
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=800&fit=crop",
    category: "Hair"
  },
  {
    id: 4,
    name: "Luxury Hair Spa",
    description: "Deep conditioning ritual with scalp massage and premium hair mask treatment.",
    price: "₹2,500+",
    duration: "90 min",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&h=800&fit=crop",
    category: "Hair"
  },
  {
    id: 5,
    name: "Bridal Styling",
    description: "Complete bridal hair and makeup with trial session and on-location service.",
    price: "₹15,000+",
    duration: "240 min",
    image: "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=600&h=800&fit=crop",
    category: "Bridal"
  },
  {
    id: 6,
    name: "Signature Facial",
    description: "Customized facial treatment addressing your specific skin concerns and goals.",
    price: "₹3,000+",
    duration: "75 min",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=800&fit=crop",
    category: "Skin"
  },
  {
    id: 7,
    name: "Makeup Artistry",
    description: "Professional makeup application for any occasion, from natural to glamorous.",
    price: "₹2,000+",
    duration: "60 min",
    image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&h=800&fit=crop",
    category: "Makeup"
  },
  {
    id: 8,
    name: "Extensions & Styling",
    description: "Premium hair extensions for added length and volume, expertly blended.",
    price: "₹8,500+",
    duration: "180 min",
    image: "https://images.unsplash.com/photo-1522337094846-8a818192de1f?w=600&h=800&fit=crop",
    category: "Hair"
  },
]

// Pricing Packages
export const pricingPackages = [
  {
    name: "Essential",
    description: "Perfect for maintaining your signature style",
    price: "$150",
    period: "per visit",
    features: [
      "Signature Haircut",
      "Blow Dry & Style",
      "Scalp Treatment",
      "Complimentary Beverage",
    ],
    popular: false,
  },
  {
    name: "Luxe",
    description: "Our most popular transformation package",
    price: "$350",
    period: "per visit",
    features: [
      "Everything in Essential",
      "Full Color Service",
      "Deep Conditioning Treatment",
      "Brow Shaping",
      "Express Makeup Touch-up",
    ],
    popular: true,
  },
  {
    name: "Prestige",
    description: "The ultimate indulgence experience",
    price: "$650",
    period: "per visit",
    features: [
      "Everything in Luxe",
      "Keratin or Balayage",
      "Luxury Facial",
      "Full Makeup Application",
      "Champagne Service",
      "VIP Lounge Access",
    ],
    popular: false,
  },
]

// Team Members
export const teamMembers = [
  {
    name: "Alexandra Chen",
    position: "Founder & Lead Stylist",
    experience: "15+ years",
    image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=500&fit=crop",
    specialties: ["Color Correction", "Bridal", "Editorial"],
  },
  {
    name: "Marcus Rivera",
    position: "Senior Colorist",
    experience: "12 years",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop",
    specialties: ["Balayage", "Vivid Colors", "Blonde Specialist"],
  },
  {
    name: "Sophia Laurent",
    position: "Makeup Artist",
    experience: "10 years",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop",
    specialties: ["Bridal", "Editorial", "Special Effects"],
  },
  {
    name: "James Kim",
    position: "Hair Stylist",
    experience: "8 years",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=500&fit=crop",
    specialties: ["Precision Cuts", "Men's Styling", "Textured Hair"],
  },
]

// Testimonials
export const testimonials = [
  {
    name: "Mehjabeen Shaikh",
    text: "I had such a great experience! The hair mask left my hair incredibly soft, smooth, and deeply nourished without feeling heavy. The serum was the perfect finishing touch—lightweight, shiny, and it really helped tame frizz and add a healthy shine.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    service: "Luxury Hair Spa",
  },
  {
    name: "Ayesha Shariff",
    text: "I recently visited them... A week back and I'm so grateful for the wonderful experience I had here. From the moment I walked in, I was welcomed with warm smiles that instantly put me at ease. The staff were incredibly friendly, attentive and professional.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    service: "Signature Haircut",
  },
  {
    name: "Shaikh Juveriya",
    text: "I had a wonderful experience at this beauty parlour. The staff is very polite and professional. They understand customer needs and give perfect service. I'm very satisfied.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    service: "Luxury Makeover",
  },
  {
    name: "Afreen Khan",
    text: "This salon truly gave me a fresh and hopeful feeling. The staff was kind, patient, and made me feel comfortable from the moment I walked in. The service was done with care and attention, and the results honestly lifted my mood. It felt like an absolute luxury.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    service: "Hair Styling",
  },
  {
    name: "Falak Shaikh",
    text: "Absolutely love the service at AJ Makeover Salon! 💇‍♀️ The staff is super friendly, skilled, and always makes sure you leave looking your best. They truly understand what the client wants and deliver it perfectly every time 🌸 professional and polite!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop",
    service: "Hair Color & Balayage",
  },
]

// Gallery Images
export const galleryImages = [
  { id: 1, url: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=1000&fit=crop", category: "Hair" },
  { id: 2, url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=600&fit=crop", category: "Color" },
  { id: 3, url: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=800&fit=crop", category: "Styling" },
  { id: 4, url: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&h=600&fit=crop", category: "Spa" },
  { id: 5, url: "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=600&h=800&fit=crop", category: "Bridal" },
  { id: 6, url: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&h=600&fit=crop", category: "Facial" },
  { id: 7, url: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&h=800&fit=crop", category: "Makeup" },
  { id: 8, url: "https://images.unsplash.com/photo-1522337094846-8a818192de1f?w=800&h=1000&fit=crop", category: "Hair" },
]

// Before/After Images
export const beforeAfterImages = [
  {
    id: 1,
    before: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&h=800&fit=crop",
    after: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=800&fit=crop",
    title: "Color Transformation",
    description: "From dull brunette to dimensional balayage"
  },
  {
    id: 2,
    before: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop",
    after: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&h=800&fit=crop",
    title: "Men's Transformation",
    description: "Modern cut with textured styling"
  },
  {
    id: 3,
    before: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&h=800&fit=crop",
    after: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=800&fit=crop",
    title: "Bridal Glam",
    description: "Complete wedding day transformation"
  },
]

// Available themes
export const themes = [
  { id: "default", name: "Luxury Black & Gold", class: "" },
  { id: "rose-gold", name: "Modern Rose Gold", class: "theme-rose-gold" },
  { id: "dark-premium", name: "Dark Premium", class: "theme-dark-premium" },
  { id: "feminine", name: "Feminine Beauty", class: "theme-feminine" },
]
