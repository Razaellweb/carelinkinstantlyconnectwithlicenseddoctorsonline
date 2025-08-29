"use client";

import React from "react";
import Link from "next/link";
import { Button } from "../../components/ui/button";
import { Accordion, AccordionItem, AccordionContent, AccordionTrigger } from "../../components/ui/accordion";
import { Avatar, AvatarImage, AvatarFallback } from "../../components/ui/avatar";
import { CheckCircle, Phone, Video, MessageCircle, Users, Calendar, Lock, Star, ArrowRight } from "lucide-react";

const features = [
  {
    icon: <Video className="w-6 h-6 text-sky-600" aria-hidden="true" />,
    title: "Video, Chat, or Phone",
    desc: "Connect in minutes however you prefer: live video, secure messages, or phone consultations.",
  },
  {
    icon: <Lock className="w-6 h-6 text-green-600" aria-hidden="true" />,
    title: "Fully Secure & Private",
    desc: "HIPAA-compliant encryption keeps your consultations private. Your health, your privacy.",
  },
  {
    icon: <Calendar className="w-6 h-6 text-teal-600" aria-hidden="true" />,
    title: "Simple Scheduling",
    desc: "Effortless booking—match with the right doctor for your needs at a time that works for you.",
  },
  {
    icon: <Users className="w-6 h-6 text-blue-400" aria-hidden="true" />,
    title: "Licensed Professionals",
    desc: "All doctors on CareLink are fully certified and pre-vetted for your peace of mind.",
  },
];

const socialProof = [
  {
    src: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "Dr. Thomas Wells, MD",
    desc: "Board-Certified Family Physician"
  },
  {
    src: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "Dr. Lina Park, DO",
    desc: "Internal Medicine Specialist"
  },
  {
    src: "https://randomuser.me/api/portraits/men/54.jpg",
    name: "Dr. Rajesh Patel, MD",
    desc: "Pediatrician"
  },
  {
    src: "https://randomuser.me/api/portraits/women/68.jpg",
    name: "Dr. Mia Lopez, MD",
    desc: "Licensed Psychiatrist"
  },
];

const testimonials = [
  {
    name: "Samantha T.",
    quote: "CareLink made it so easy to talk to a real doctor from my home. Scheduling took 2 minutes, and my concerns were treated with respect.",
    src: "https://randomuser.me/api/portraits/women/77.jpg"
  },
  {
    name: "James K.",
    quote: "As a busy parent, being able to get my kids care virtually without waiting rooms is a game changer. Highly recommend CareLink!",
    src: "https://randomuser.me/api/portraits/men/25.jpg"
  },
  {
    name: "Priya R.",
    quote: "Ultra-secure and so convenient. I felt seen, heard, and in control of my health. Best telehealth experience I've had.",
    src: "https://randomuser.me/api/portraits/women/65.jpg"
  },
];

const faqs = [
  {
    q: "Is my information secure?",
    a: "Yes. CareLink uses HIPAA-compliant encryption and private, secure connections for every consultation. Your privacy is our priority."
  },
  {
    q: "What kind of doctors are available?",
    a: "All CareLink doctors are fully licensed, board-certified, and verified. We offer broad specialties, including general medicine, pediatrics, mental health, and more."
  },
  {
    q: "Do I need insurance?",
    a: "No insurance is required to use CareLink. Affordable cash pay options available; you may use insurance if you choose."
  },
  {
    q: "How quickly can I get an appointment?",
    a: "Most patients are matched and seen within 15 minutes. You can also book for later based on your schedule."
  },
];

const pricingPlans = [
  {
    name: "On-Demand",
    price: "$39/visit",
    features: [
      "One-time video/phone/chat consult",
      "Licensed doctor matching",
      "Rx sent to your pharmacy",
      "Secure health chat for 24 hours",
    ],
    featured: false,
  },
  {
    name: "CareLink Plus",
    price: "$69/month",
    features: [
      "Unlimited virtual consults",
      "Access to all specialists",
      "Priority scheduling",
      "Ongoing secure chat & health tracking",
    ],
    featured: true,
  },
  {
    name: "Family Plan",
    price: "$149/month",
    features: [
      "Covers up to 5 family members",
      "Unlimited virtual consults",
      "Dedicated care coordinator",
      "Prescription management",
    ],
    featured: false,
  },
];

export default function CareLinkLanding() {
  return (
    <main className="bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 min-h-screen text-slate-900 dark:bg-gradient-to-br dark:from-[#111827] dark:via-[#1f2937] dark:to-[#3b82f6] dark:text-white font-inter">
      {/* SEO Meta */}
      <title>CareLink – Virtual Healthcare Made Easy</title>
      <meta name="description" content="CareLink connects you to licensed doctors for secure video, chat, or phone consultations. Get remote healthcare from the comfort of your home, with easy appointment scheduling and trusted, private connections to professionals." />
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-white/60 dark:bg-[#1a2834]/80 border-b border-slate-100 dark:border-slate-800 backdrop-blur supports-[backdrop-filter]:bg-white/80 flex items-center justify-between px-6 sm:px-12 py-4 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="rounded-full bg-gradient-to-br from-sky-500 to-teal-400 w-10 h-10 flex items-center justify-center shadow-md">
            <span className="font-geist text-white font-bold text-lg tracking-tight">CL</span>
          </div>
          <span className="font-inter font-semibold text-xl tracking-tight ml-2">CareLink</span>
        </div>
        <div className="flex gap-4">
          <Link href="/signup"><Button className="bg-gradient-to-br from-sky-500 to-green-400 text-white px-5 py-2 font-semibold shadow-lg hover:scale-105 transition-transform">Sign Up</Button></Link>
          <Link href="/login"><Button variant="outline" className="border-sky-500 text-sky-600 hover:bg-sky-100">Sign In</Button></Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-16 sm:pt-24 pb-16 px-6 sm:px-10 md:px-24 flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-24">
        <div className="flex-1 flex flex-col items-start">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight bg-gradient-to-br from-sky-600 via-emerald-500 to-blue-500 bg-clip-text text-transparent">
            Your Healthcare.
            <br className="hidden sm:block" /> Anytime. Anywhere.
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-slate-700 dark:text-slate-200 max-w-xl">
            Secure video, chat, or phone consultations with trusted doctors. Healthcare as flexible and friendly as you need.
          </p>
          <Link href="/signup" passHref>
            <Button size="lg" className="bg-gradient-to-r from-sky-500 to-green-400 text-white shadow-xl px-8 py-4 font-semibold text-lg rounded-full hover:scale-105 transition-all flex items-center gap-2 group">
              Get Started — Book a Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Button>
          </Link>
          <div className="mt-8 flex items-center gap-4">
            <div className="flex -space-x-3">
              {socialProof.slice(0,3).map((doc, i) => (
                <Avatar key={doc.name} className="w-12 h-12 border-2 border-white dark:border-slate-800 shadow-lg">
                  <AvatarImage src={doc.src} alt={doc.name} />
                  <AvatarFallback>{doc.name[4] || '?'}</AvatarFallback>
                </Avatar>
              ))}
            </div>
            <span className="font-inter text-slate-600 dark:text-slate-300 text-sm md:text-base ml-2">
              Trusted by 10,000+ patients & doctors
            </span>
          </div>
        </div>
        {/* Visual Illustration: Friendly doctors group illustration */}
        <div className="flex-1 flex justify-center lg:justify-end">
          <div className="relative w-80 sm:w-96 aspect-[5/6] bg-gradient-to-tl from-sky-100 via-green-50 to-blue-100 dark:from-[#162531] dark:via-[#101f29] dark:to-[#19497f] rounded-3xl shadow-xl p-6 flex flex-col items-center justify-center">
            <div className="absolute -top-5 -right-5 z-10 animate-float rounded-full bg-teal-400/80 w-12 h-12 blur-xl"></div>
            <div className="absolute bottom-4 left-8 z-10 animate-float2 rounded-full bg-sky-300/80 w-8 h-8 blur-md"></div>
            <div className="flex flex-col gap-4 items-center">
              {socialProof.map((doc, i) => (
                <Avatar key={doc.name} className="w-14 h-14 border-2 border-sky-400/30 bg-white shadow-sm mb-1">
                  <AvatarImage src={doc.src} alt={doc.name} />
                  <AvatarFallback>{doc.name[4] || '?'}</AvatarFallback>
                </Avatar>
              ))}
              <span className="mt-2 text-base text-slate-600 dark:text-slate-300 font-mono">Meet your team</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 sm:px-10 md:px-24 bg-gradient-to-bl from-blue-50 via-white to-green-50 dark:from-[#102038] dark:via-[#121c2b] dark:to-[#1e4360]">
        <h2 className="text-3xl md:text-4xl font-semibold mb-10 text-center tracking-tight text-sky-700 dark:text-sky-300">
          Why Patients & Doctors Choose CareLink
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {features.map((f, idx) => (
            <div
              key={f.title}
              className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-6 flex flex-col items-center group hover:scale-105 hover:shadow-xl transition-all border border-transparent hover:border-sky-200 dark:hover:border-sky-800"
              aria-label={`Feature: ${f.title}`}
            >
              <div className="mb-4">{f.icon}</div>
              <h3 className="font-semibold text-lg mb-2 text-sky-900 dark:text-sky-100 text-center">{f.title}</h3>
              <p className="text-slate-600 dark:text-slate-300 text-center text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-14 px-6 sm:px-10 md:px-24 flex flex-col items-center bg-gradient-to-r from-green-50 via-blue-50 to-green-50 dark:from-[#122540] dark:via-[#174166] dark:to-[#163232]">
        <h2 className="text-2xl md:text-3xl font-semibold mb-7 text-center text-emerald-700 dark:text-green-300">Our Trusted Practitioners</h2>
        <div className="flex flex-wrap justify-center gap-8">
          {socialProof.map((doc) => (
            <div
              key={doc.name}
              className="flex flex-col items-center bg-white dark:bg-slate-900 rounded-2xl shadow-md p-6 border border-green-100 dark:border-green-900 min-w-[180px] max-w-[200px]"
              aria-label={`Doctor: ${doc.name}`}
            >
              <Avatar className="w-16 h-16 mb-2 border-2 border-green-300 dark:border-green-600">
                <AvatarImage src={doc.src} alt={`Avatar of ${doc.name}`} />
                <AvatarFallback>{doc.name.split(" ")[1][0]}</AvatarFallback>
              </Avatar>
              <div className="font-semibold text-slate-900 dark:text-white text-base text-center">{doc.name}</div>
              <div className="text-slate-600 dark:text-slate-300 text-sm text-center">{doc.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="relative py-14 px-6 sm:px-10 md:px-24 bg-white dark:bg-[#1a2834]">
        <h2 className="text-3xl md:text-4xl font-semibold text-center mb-8 text-sky-700 dark:text-sky-200">Simple, Transparent Pricing</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl shadow-lg border-2 ${{'true': 'border-green-400 shadow-green-200 dark:shadow-green-900 scale-105', 'false': 'border-slate-100 dark:border-slate-700'}[String(plan.featured)]} bg-gradient-to-tr from-blue-50 via-white to-green-50 dark:from-[#142c41] dark:via-[#1e293d] dark:to-[#1c504c] p-8 flex flex-col items-center transition-all duration-200 ${plan.featured ? 'z-10' : ''}`}
            >
              <h3 className="font-semibold text-2xl mb-2 text-sky-800 dark:text-sky-200">{plan.name}</h3>
              <div className="text-3xl font-bold mb-5 text-emerald-600 dark:text-green-400">{plan.price}</div>
              <ul className="mb-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <CheckCircle className="w-4 h-4 text-green-500 shrink-0" aria-hidden="true" />{f}
                  </li>
                ))}
              </ul>
              <Button
                className={`w-full py-3 px-6 rounded-full font-semibold text-base ${plan.featured ? 'bg-gradient-to-r from-sky-500 to-green-400 text-white shadow-xl hover:scale-105' : 'bg-slate-100 text-sky-700 hover:bg-green-100 dark:bg-slate-800 dark:text-green-300 dark:hover:bg-green-950'}`}
                variant="ghost"
                asChild
              >
                <Link href="/signup">{plan.featured ? 'Start with CareLink Plus' : 'Get Started'}</Link>
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-6 sm:px-8 md:px-24 bg-gradient-to-l from-sky-50 via-green-50 to-blue-100 dark:from-[#0c2135] dark:via-[#17344c] dark:to-[#1a494b]">
        <h2 className="text-2xl md:text-3xl font-semibold mb-10 text-center text-green-800 dark:text-emerald-300">
          What Our Members Say
        </h2>
        <div className="flex flex-col md:flex-row gap-8 justify-center">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl shadow-lg bg-white dark:bg-slate-900 p-8 max-w-md flex-1 flex flex-col items-center border border-slate-100 dark:border-slate-700 group hover:shadow-xl hover:scale-105 transition-all"
              aria-label={`Testimonial by ${t.name}`}
            >
              <Avatar className="w-14 h-14 mb-2 border-2 border-sky-200 dark:border-sky-500">
                <AvatarImage src={t.src} alt={`Avatar of ${t.name}`} />
                <AvatarFallback>{t.name[0]}</AvatarFallback>
              </Avatar>
              <p className="italic text-lg leading-relaxed text-slate-700 dark:text-slate-200 mb-3 text-center">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
                <Star className="w-5 h-5 fill-emerald-400 stroke-emerald-700 dark:fill-emerald-300 dark:stroke-emerald-100" aria-hidden="true" />
                <span className="font-semibold">{t.name}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* FAQ Section */}
      <section className="py-14 px-6 sm:px-10 md:px-24 bg-white dark:bg-[#1b2533]">
        <h2 className="text-2xl md:text-3xl font-semibold mb-7 text-center text-sky-800 dark:text-sky-200">Frequently Asked Questions</h2>
        <div className="max-w-2xl mx-auto">
          <Accordion type="single" collapsible>
            {faqs.map((item, index) => (
              <AccordionItem key={item.q} value={String(index)}>
                <AccordionTrigger className="text-lg font-medium text-slate-900 dark:text-white py-4">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-slate-700 dark:text-slate-300 text-base pb-4">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
      {/* Contact/Conversion Block */}
      <section className="py-16 px-6 sm:px-10 md:px-24 bg-gradient-to-bl from-green-100 via-blue-50 to-sky-100 dark:from-[#183652] dark:via-[#112025] dark:to-[#0f2636] flex flex-col md:flex-row items-center gap-12 justify-between ">
        <div className="flex-1 md:mr-10">
          <h3 className="text-2xl md:text-3xl font-semibold mb-4 text-sky-900 dark:text-sky-100">Ready to take charge of your health?</h3>
          <p className="mb-8 text-lg text-slate-700 dark:text-slate-300 max-w-xl">
            Sign up today to book a virtual consultation with a trusted doctor. Your healthcare journey starts with confidence, privacy, and care.
          </p>
          <Link href="/signup">
            <Button size="lg" className="bg-gradient-to-r from-sky-500 to-green-400 text-white shadow-lg px-10 py-4 font-semibold text-lg rounded-full hover:scale-105 transition-all flex items-center gap-2 group">
              Get Started — Book a Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Button>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="rounded-xl bg-white dark:bg-slate-800 shadow-lg p-6 flex flex-col gap-2 min-w-[260px] max-w-xs">
            <span className="text-slate-700 dark:text-slate-200 font-medium mb-2">Contact our support</span>
            <div className="flex items-center gap-3 mb-4">
              <Phone className="w-5 h-5 text-sky-500" aria-hidden="true" />
              <span className="text-slate-600 dark:text-slate-300">1-800-555-CARE</span>
            </div>
            <div className="flex items-center gap-3">
              <MessageCircle className="w-5 h-5 text-emerald-500" aria-hidden="true" />
              <span className="text-slate-600 dark:text-slate-300">support@carelink.com</span>
            </div>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="py-8 px-6 sm:px-10 md:px-24 bg-white/80 dark:bg-[#121717]/90 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-mono text-sm">
        <div className="flex items-center gap-2">
          <div className="rounded-full bg-gradient-to-br from-sky-500 to-teal-400 w-8 h-8 flex items-center justify-center">
            <span className="font-geist text-white font-bold text-md">CL</span>
          </div>
          <span className="ml-2">&copy; {new Date().getFullYear()} CareLink</span>
        </div>
        <div className="flex gap-6 items-center">
          <Link href="#features" className="hover:underline">Features</Link>
          <Link href="#pricing" className="hover:underline">Pricing</Link>
          <Link href="#faq" className="hover:underline">FAQ</Link>
          <Link href="#contact" className="hover:underline">Contact</Link>
        </div>
        <div>
          <span>Designed with <span className="text-pink-500">&#10084;&#65039;</span> by the CareLink Team</span>
        </div>
      </footer>
      {/* Motion Keyframes */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        .animate-float { animation: float 3.4s ease-in-out infinite; }
        @keyframes float2 {
          0% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(7px) scale(1.08); }
          100% { transform: translateY(0px) scale(1); }
        }
        .animate-float2 { animation: float2 2.7s ease-in-out infinite; }
        .font-inter { font-family: 'Inter', Arial, sans-serif; }
        .font-geist { font-family: 'Geist Mono', Menlo, monospace; }
      `}</style>
    </main>
  );
}
