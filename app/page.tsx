"use client"
import React from "react"
import Link from "next/link"
import { CheckCircle, Phone, Video, MessageCircle, ShieldCheck, Smartphone, Star, ArrowRight } from "lucide-react"
import { Button } from "../components/ui/button"
import { Avatar, AvatarImage, AvatarFallback } from "../components/ui/avatar"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "../components/ui/accordion"

const doctors = [
  { name: "Dr. Sarah Lee", role: "Family Physician", img: "https://randomuser.me/api/portraits/women/44.jpg" },
  { name: "Dr. John Patel", role: "Pediatrician", img: "https://randomuser.me/api/portraits/men/46.jpg" },
  { name: "Dr. Emily Wu", role: "Dermatologist", img: "https://randomuser.me/api/portraits/women/65.jpg" },
]
const valueProps = [
  {
    title: "Instant & Secure Care",
    description: "See a doctor online quickly from anywhere. All communication is HIPAA-compliant and encrypted.",
    icon: <ShieldCheck className="w-7 h-7 text-green-600" aria-hidden="true" />,
  },
  {
    title: "Flexible Consultations",
    description: "Choose video, chat, or phone for your consultation. Whatever fits your comfort.",
    icon: <Smartphone className="w-7 h-7 text-blue-500" aria-hidden="true" />,
  },
  {
    title: "Licensed Professionals",
    description: "All CareLink doctors are board certified and prescreened.",
    icon: <CheckCircle className="w-7 h-7 text-green-700" aria-hidden="true" />,
  },
  {
    title: "24/7 Appointments",
    description: "Book with a licensed provider anytime—care is always available.",
    icon: <Video className="w-7 h-7 text-blue-600" aria-hidden="true" />,
  },
]
const testimonials = [
  {
    name: "Jessica M.",
    role: "Patient",
    text: "CareLink made it so simple to see a doctor and I felt truly cared for from home! The platform is clean and secure.",
    img: "https://randomuser.me/api/portraits/women/32.jpg",
    stars: 5,
  },
  {
    name: "Dr. Ahmed R.",
    role: "CareLink Physician",
    text: "I love being able to support patients flexibly. The platform makes everything seamless and professional.",
    img: "https://randomuser.me/api/portraits/men/52.jpg",
    stars: 5,
  },
]
const faqs = [
  {
    q: "Is my health information safe?",
    a: "Yes. CareLink is HIPAA-compliant and uses advanced encryption to protect all data.",
  },
  {
    q: "Who are the doctors on CareLink?",
    a: "All providers are board-certified, background-checked, and have years of clinical experience.",
  },
  {
    q: "Can I get a prescription after my consult?",
    a: "In many cases, yes. Our doctors can prescribe medication when appropriate.",
  },
  {
    q: "How do I pay for a visit?",
    a: "We accept major credit cards and offer receipts for insurance reimbursement, where available.",
  },
]
const trustBadges = [
  { label: "HIPAA Compliant", icon: <ShieldCheck className="w-5 h-5 text-green-500" aria-hidden="true" /> },
  { label: "Board-Certified Doctors", icon: <CheckCircle className="w-5 h-5 text-blue-500" aria-hidden="true" /> },
  { label: "24/7 Access", icon: <Phone className="w-5 h-5 text-blue-600" aria-hidden="true" /> },
]

export default function Landing() {
  return (
    <main className="font-sans bg-gradient-to-tr from-blue-100 via-green-50 to-blue-50 dark:from-blue-900 dark:via-green-900 dark:to-blue-950 min-h-screen text-gray-900 dark:text-white">
      {/* SEO Meta */}
      <head>
        <title>CareLink – Connecting You to Care, Anytime, Anywhere</title>
        <meta name="description" content="CareLink: Secure online healthcare with instant video, chat, and phone doctor consults." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      {/* Navbar */}
      <nav role="navigation" aria-label="Main Navigation" className="flex items-center justify-between max-w-7xl mx-auto px-6 py-5 mb-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center text-2xl font-bold text-blue-700"><span className="sr-only">CareLink Home</span><Video className="w-8 h-8 mr-1 text-green-600" aria-hidden="true" />Care<Link href="/" className="text-green-500">Link</Link></span>
        </div>
        <div className="flex gap-4">
          <Link href="/signin" className="text-blue-700 hover:text-green-500 transition-colors font-semibold">Sign In</Link>
          <Button asChild size="lg" className="bg-green-500 hover:bg-blue-700 text-white shadow-lg font-semibold transition-colors focus:ring-2 focus:ring-green-200 focus:outline-none rounded-full px-6">
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>
      </nav>
      {/* Hero Section */}
      <section aria-label="Welcome to CareLink" className="w-full max-w-7xl mx-auto rounded-3xl bg-gradient-to-br from-blue-50 via-green-100 to-white dark:from-blue-950 dark:via-green-900 dark:to-blue-950 shadow-2xl px-6 py-16 mt-1 flex flex-col-reverse lg:flex-row items-center gap-12 animate-fade-in">
        {/* Left Text */}
        <div className="flex-1 min-w-[280px]">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-blue-900 dark:text-blue-200 mb-6">
            Connecting You to Care,<br className="hidden md:inline" />
            <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent"> Anytime, Anywhere</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-900 dark:text-gray-200 mb-7 max-w-xl">
            CareLink is a secure digital platform that connects patients with licensed doctors for <span className="font-semibold">video</span>, <span className="font-semibold">chat</span>, or <span className="font-semibold">phone</span> consultations—making healthcare accessible from home, whenever you need it.
          </p>
          <div className="flex items-center gap-4 flex-wrap mb-8">
            {trustBadges.map((b,i) => (
              <div key={i} className="flex items-center gap-2 bg-white/70 dark:bg-blue-900/60 px-3 py-1 rounded-full shadow-sm border border-blue-200 dark:border-blue-800 text-xs font-semibold backdrop-blur">
                {b.icon} {b.label}
              </div>
            ))}
          </div>
          <Button asChild size="xl" className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-blue-600 hover:to-green-500 text-white text-lg px-8 rounded-full shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-green-300">
            <Link href="/signup" aria-label="Book a Consultation">
              Book a Consultation <ArrowRight className="inline ml-1 w-5 h-5" aria-hidden="true" />
            </Link>
          </Button>
        </div>
        {/* Right visual: smiling doctor */}
        <div className="flex-1 flex justify-center min-w-[250px]">
          <div className="relative">
            {/* Doctor photo hovering over a card */}
            <div className="rounded-full shadow-lg ring-4 ring-green-300 dark:ring-green-700 overflow-hidden w-40 h-40 sm:w-56 sm:h-56 mx-auto bg-white animate-float-up">
              <img
                src="https://randomuser.me/api/portraits/women/65.jpg"
                alt="Smiling doctor in medical attire"
                className="object-cover w-full h-full"
                loading="eager"
              />
            </div>
            {/* Subtle glow or shadow */}
            <div className="absolute -inset-2 rounded-full bg-green-400/20 blur-2xl animate-pulse -z-10"></div>
          </div>
        </div>
      </section>
      {/* Features Section & How It Works Combined */}
      <section aria-label="Benefits and How It Works" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 dark:text-blue-200 mb-3">How CareLink Works & Key Benefits</h2>
          <p className="text-lg text-gray-700 dark:text-gray-200 max-w-2xl mx-auto">Book a consult in three simple steps, and enjoy best-in-class health features.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {valueProps.map((feat, i) => (
            <div key={i} className="rounded-2xl bg-white/80 dark:bg-blue-900/30 shadow-md py-7 px-6 flex flex-col items-center text-center transition-transform hover:scale-105 focus-within:scale-105 focus-within:ring-2 focus-within:ring-green-400">
              <span className="mb-4 flex items-center justify-center">{feat.icon}</span>
              <h3 className="text-lg font-semibold mb-2 text-blue-800 dark:text-green-300">{feat.title}</h3>
              <p className="text-gray-700 dark:text-gray-100 text-sm">{feat.description}</p>
            </div>
          ))}
        </div>
        {/* How it works steps visually below */}
        <div className="mt-16 flex flex-col md:flex-row md:justify-center gap-10">
          <div className="flex-1 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-green-100 text-green-700 mb-2 border-2 border-green-300"><Smartphone aria-hidden="true" className="w-7 h-7" /></div>
            <h4 className="font-semibold text-blue-900 dark:text-green-200 mb-1">1. Create Your Account</h4>
            <p className="text-gray-600 dark:text-gray-200 text-sm">Sign up and fill out your health profile—secure and private.</p>
          </div>
          <div className="flex-1 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 text-blue-700 mb-2 border-2 border-blue-300"><Video aria-hidden="true" className="w-7 h-7" /></div>
            <h4 className="font-semibold text-blue-900 dark:text-green-200 mb-1">2. Book a Consultation</h4>
            <p className="text-gray-600 dark:text-gray-200 text-sm">Select video, chat, or phone, and choose a provider & time.</p>
          </div>
          <div className="flex-1 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-green-100 text-green-700 mb-2 border-2 border-green-300"><Phone aria-hidden="true" className="w-7 h-7" /></div>
            <h4 className="font-semibold text-blue-900 dark:text-green-200 mb-1">3. Get Connected Instantly</h4>
            <p className="text-gray-600 dark:text-gray-200 text-sm">Consult securely—no waiting rooms, no paperwork.</p>
          </div>
        </div>
      </section>
      {/* Social Proof & Doctors */}
      <section aria-label="Trusted Doctors" className="max-w-7xl mx-auto px-6 py-14">
        <div className="mb-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-900 dark:text-blue-200 mb-5">Licensed, Trusted Practitioners</h2>
          <p className="text-md text-gray-600 dark:text-gray-200">Meet just a few of our board-certified physicians ready to help you today.</p>
        </div>
        <div className="flex flex-wrap gap-8 justify-center">
          {doctors.map(doc => (
            <div key={doc.name} className="flex flex-col items-center bg-white/90 dark:bg-blue-900/60 rounded-xl shadow-md border px-6 py-7 w-72 md:w-64">
              <Avatar className="w-20 h-20 mb-3 shadow-xl ring-2 ring-blue-200 dark:ring-green-800">
                <AvatarImage src={doc.img} alt={`${doc.name} portrait`} />
                <AvatarFallback>{doc.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="font-bold text-blue-800 dark:text-green-200 text-lg mb-0.5">{doc.name}</span>
              <span className="text-md text-gray-600 dark:text-gray-200 mb-1">{doc.role}</span>
              <div className="flex mt-2 space-x-1">
                {[...Array(5)].map((_,i) => (
                  <Star key={i} className="w-4 h-4 text-green-400 fill-green-200" aria-hidden="true" />
                ))}
              </div>
              <span className="mt-2 text-green-500 text-xs font-semibold">Verified</span>
            </div>
          ))}
        </div>
      </section>
      {/* Testimonials */}
      <section aria-label="Patient and Doctor Testimonials" className="max-w-7xl mx-auto px-6 py-14 bg-gradient-to-r from-green-50 via-blue-50 to-white dark:from-green-950 dark:via-blue-950 dark:to-blue-950 rounded-3xl my-12 shadow-md">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-blue-900 dark:text-blue-200 mb-10">Real Patient & Provider Stories</h2>
        <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch">
          {testimonials.map((t, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center bg-white/95 dark:bg-blue-900/60 rounded-2xl shadow-lg px-8 py-10 text-center max-w-xl mx-auto border border-blue-100 dark:border-blue-700 transition-transform hover:scale-[1.03] focus-within:scale-[1.03]">
              <Avatar className="w-16 h-16 mb-3">
                <AvatarImage src={t.img} alt={`${t.name} avatar`} />
                <AvatarFallback>{t.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="font-bold text-blue-800 dark:text-green-200 text-lg mb-0.5">{t.name}</span>
              <span className="text-md text-gray-600 dark:text-gray-200 mb-1">{t.role}</span>
              <div className="flex justify-center mt-2 mb-2 space-x-1">
                {[...Array(5)].map((_,i) => (
                  <Star key={i} className="w-4 h-4 text-green-400 fill-green-200" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="text-gray-800 dark:text-gray-100 text-md italic">“{t.text}”</blockquote>
            </div>
          ))}
        </div>
      </section>
      {/* App Download & Conversion */}
      <section aria-label="Download the App" className="max-w-7xl mx-auto px-6 py-14 flex flex-col lg:flex-row items-center justify-between gap-12 bg-gradient-to-br from-blue-100 to-green-50 dark:from-blue-950 dark:to-green-950 rounded-3xl shadow-lg mb-12">
        <div className="flex-1 min-w-[250px] text-center lg:text-left">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-900 dark:text-blue-100 mb-3">CareLink On The Go</h2>
          <p className="text-lg text-gray-700 dark:text-gray-200 mb-6 max-w-lg">
            Access CareLink from your phone, tablet, or desktop. Download our app and always have a doctor close, wherever you are.
          </p>
          <div className="flex flex-wrap gap-5 justify-center lg:justify-start">
            <a href="#" aria-label="Download from App Store" className="rounded-lg bg-black text-white px-5 py-3 flex items-center gap-2 shadow-lg hover:bg-blue-700 transition-colors">
              <svg aria-hidden="true" className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 2 6.6 2 12.2c0 4.6 3.2 8.3 7.5 8.3 2.7 0 4-1.3 7.5-1.3 3.6 0 5.4 1.8 5.4 1.8s-1.8-9-7.5-9c-1.5 0-2.8.5-7.5 2.9L12 2z"></path></svg>
              <span className="font-semibold">App Store</span>
            </a>
            <a href="#" aria-label="Download from Google Play" className="rounded-lg bg-green-600 text-white px-5 py-3 flex items-center gap-2 shadow-lg hover:bg-blue-700 transition-colors">
              <svg aria-hidden="true" className="w-6 h-6" viewBox="0 0 512 512" fill="currentColor"><path d="M325.3,234.3,104.2,22.1A23.6,23.6,0,0,0,69.4,18.6V493.4a23.6,23.6,0,0,0,34.8-3.5l221.1-212.2Z"/><path d="M438.1,237.6,372.5,202.2,341,230.2l63.8,63,66.2-34.5Z"/></svg>
              <span className="font-semibold">Google Play</span>
            </a>
          </div>
        </div>
        <div className="flex-1 flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=facearea&w=360&h=600&q=80"
            alt="Person using CareLink app on a smartphone"
            className="w-72 h-72 rounded-2xl shadow-2xl object-cover border border-blue-200 dark:border-blue-700"
            loading="lazy"
          />
        </div>
      </section>
      {/* FAQ Section */}
      <section aria-label="Frequently Asked Questions" className="max-w-4xl mx-auto px-6 py-14">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-blue-900 dark:text-blue-100 mb-9">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="w-full space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={faq.q} className="bg-white/85 dark:bg-blue-900/40 rounded-xl border shadow-sm">
              <AccordionTrigger className="font-semibold text-left text-blue-800 dark:text-green-200 px-6 py-4">{faq.q}</AccordionTrigger>
              <AccordionContent className="text-gray-800 dark:text-gray-100 px-6 pb-7">{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
      {/* CTA Conversion Section */}
      <section aria-label="Start Now" className="max-w-4xl mx-auto px-6 py-14 rounded-2xl bg-gradient-to-r from-blue-600 via-green-400 to-green-600 dark:from-blue-800 dark:to-green-700 shadow-lg flex flex-col items-center gap-6 text-center mt-12">
        <h2 className="text-3xl font-bold text-white mb-4">Ready to connect with a doctor?</h2>
        <p className="text-lg text-white/90 mb-6">Sign up in minutes. Get the care you need—confidentially and quickly.</p>
        <Button asChild size="xl" className="bg-white text-green-700 border-2 border-green-200 hover:bg-green-600 hover:text-white font-bold shadow-xl text-lg px-10 rounded-full focus:outline-none focus:ring-2 focus:ring-green-300 transition-all">
          <Link href="/signup" aria-label="Book a Consultation">Book a Consultation</Link>
        </Button>
      </section>
      {/* Footer */}
      <footer aria-label="Site Footer" className="max-w-7xl mx-auto px-6 py-10 text-sm text-center text-gray-500 flex flex-col md:flex-row justify-between items-center gap-5 mt-10">
        <span>© {new Date().getFullYear()} CareLink. All rights reserved.</span>
        <div className="flex gap-6">
          <Link href="/privacy" className="hover:text-green-700 focus:underline">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-green-700 focus:underline">Terms of Service</Link>
          <a href="mailto:support@carelink.com" className="hover:text-green-700 focus:underline">Contact Support</a>
        </div>
      </footer>
      {/* Animations CSS */}
      <style jsx>{`
        .animate-float-up { animation: floatUp 1.2s cubic-bezier(0.33,1,0.68,1) 1; }
        .animate-fade-in { animation: fadeIn 1.3s both; }
        @keyframes floatUp {
          from { transform: translateY(36px) scale(0.85); opacity: 0.5; }
          to { transform: none; opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; filter: blur(2px); }
          to { opacity: 1; filter: none; }
        }
      `}</style>
    </main>
  )
}
