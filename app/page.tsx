"use client"
import React from "react";
import Link from "next/link";
import { Button } from "../components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "../components/ui/avatar";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { ShieldCheck, Video, MessageSquare, Smartphone, CheckCircle, Users, Calendar, PhoneCall } from "lucide-react";

// CALMING BLUE/GREEN HEALTHCARE GRADIENT
const heroGradient = "bg-gradient-to-br from-[#3b82f6]/20 via-[#10b981]/10 to-white";

const doctorAvatars = [
  { src: "https://randomuser.me/api/portraits/men/32.jpg", alt: "Dr. Alex Jenkins" },
  { src: "https://randomuser.me/api/portraits/women/44.jpg", alt: "Dr. Maya Sharma" },
  { src: "https://randomuser.me/api/portraits/men/29.jpg", alt: "Dr. Luis Garcia" },
];

const testimonials = [
  {
    name: "Rebecca Li",
    avatar: "https://randomuser.me/api/portraits/women/50.jpg",
    text:
      "CareLink let me see a doctor in minutes. It was secure, easy, and I didn’t have to leave my home.",
  },
  {
    name: "Michael Chen",
    avatar: "https://randomuser.me/api/portraits/men/54.jpg",
    text:
      "My prescription was sent straight to my pharmacy. The doctor was caring, knowledgeable, and the video call worked perfectly.",
  },
  {
    name: "Sara Kim",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
    text:
      "I felt truly heard and taken care of. The platform is beautiful and so easy to use — highly recommend.",
  },
];

const faqs = [
  {
    q: "Is CareLink secure & HIPAA-compliant?",
    a: "Absolutely. Your privacy is our top priority — all data and communications are encrypted and fully HIPAA-compliant.",
  },
  {
    q: "Can I get prescriptions?",
    a: "In many cases, yes. Our doctors can prescribe necessary medications depending on your consultation and local laws.",
  },
  {
    q: "Do I need insurance?",
    a: "No insurance is required. We offer transparent pricing, and you’ll only pay for the consultation you use.",
  },
  {
    q: "What devices does CareLink support?",
    a: "CareLink works on any modern mobile device, tablet, or computer — just need an internet connection.",
  },
];

export default function CareLinkLandingPage() {
  return (
    <main className="min-h-screen font-sans bg-white dark:bg-[#0b1722] pb-0">
      {/* SEO Meta */}
      <head>
        <title>CareLink – Healthcare, Anywhere. Instantly Connect with Licensed Doctors Online.</title>
        <meta name="description" content="CareLink makes healthcare accessible by connecting patients with licensed doctors for secure video, chat, or phone consultations — all from the comfort of home." />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <meta property="og:title" content="CareLink – Instantly connect with licensed doctors online" />
        <meta property="og:description" content="CareLink makes healthcare accessible by connecting patients with licensed doctors for secure video, chat, or phone consultations — all from the comfort of home." />
      </head>
      {/* NAVBAR */}
      <nav className="px-6 md:px-14 py-6 flex justify-between items-center w-full z-20 bg-white/95 dark:bg-[#0b1722]/95 shadow-sm backdrop-blur-md sticky top-0">
        <Link href="/" className="flex items-center gap-2 group">
          <ShieldCheck className="text-[#3b82f6] group-hover:scale-110 transition-transform" size={28} aria-hidden />
          <span className="font-bold text-xl tracking-tight text-[#102547] dark:text-white">CareLink</span>
        </Link>
        <div className="hidden sm:flex gap-4">
          <Link href="/signup">
            <Button size="sm" className="rounded-full font-semibold bg-[#3b82f6] hover:bg-[#2563eb] text-white px-6 shadow-md">Sign Up</Button>
          </Link>
          <Link href="/signin">
            <Button variant="outline" size="sm" className="rounded-full font-semibold border-[#3b82f6] text-[#2563eb] hover:bg-[#e0f2fe]">Sign In</Button>
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className={`relative flex flex-col-reverse lg:flex-row items-center justify-between gap-8 lg:gap-20 px-6 md:px-14 pt-10 pb-16 md:pb-32 ${heroGradient}`} aria-labelledby="hero-title">
        {/* HERO CONTENT */}
        <div className="w-full lg:w-1/2 flex flex-col gap-5 max-w-lg animate-fade-in-up">
          <h1 id="hero-title" className="text-[2.2rem] leading-tight md:text-5xl font-extrabold text-[#102547] dark:text-white drop-shadow-sm">
            Healthcare, Anywhere.
            <span className="block bg-gradient-to-r from-[#3b82f6] to-[#10b981] bg-clip-text text-transparent mt-1">
              Instantly Connect with Licensed Doctors Online.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-[#466080] dark:text-[#cfd9e4] font-normal">
            CareLink makes healthcare accessible by connecting you with certified doctors for secure video, chat, or phone consultations — all from the comfort of home.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <Link href="/signup" aria-label="Get Started – Book a Consultation">
              <Button size="lg" className="rounded-full font-bold bg-gradient-to-r from-[#3b82f6] to-[#10b981] text-white shadow-xl px-8 py-6 hover:scale-[1.03] transition-transform">
                Get Started – Book a Consultation
              </Button>
            </Link>
          </div>
          <div className="flex items-center gap-2 pt-6">
            {doctorAvatars.map((a, i) => (
              <Avatar key={i} className="border-2 border-white shadow-lg -ml-2 first:ml-0 scale-110 hover:scale-125 transition-transform">
                <AvatarImage src={a.src} alt={a.alt} />
                <AvatarFallback aria-label={a.alt}>Dr</AvatarFallback>
              </Avatar>
            ))}
            <span className="pl-4 text-md text-[#38846c] font-medium">
              Trusted by 10,000+ patients
            </span>
          </div>
        </div>

        {/* HERO VISUAL */}
        <div className="relative w-full lg:w-1/2 flex items-center justify-center min-h-[330px] animate-fade-in">
          {/* DEVICE FRAME MOCKUP */}
          <div className="relative rounded-2xl shadow-2xl overflow-hidden border-4 border-[#3b82f6]/20 bg-white dark:bg-[#122343] h-[380px] w-[225px] md:w-[290px] md:h-[500px] flex flex-col justify-end items-center before:content-[''] before:absolute before:-top-8 before:left-1/2 before:-translate-x-1/2 before:w-24 before:h-24 before:bg-gradient-to-br before:from-[#3b82f6]/40 before:to-[#10b981]/20 before:blur-3xl before:rounded-full before:z-0">
            <div className="w-full p-5 flex flex-col gap-3 z-10">
              <div className="flex items-center gap-2 text-[#3b82f6] font-semibold">
                <Smartphone size={18} /><span>Live Video Consultation</span>
              </div>
              <div className="rounded-xl bg-[#ecfeff] dark:bg-[#18364b] py-2 px-3 flex items-center gap-2 text-sm text-[#2563eb]">
                <Users size={16} />
                <span>Certified, licensed doctors</span>
              </div>
              <div className="rounded-xl bg-[#f4fff7] dark:bg-[#165d3b] py-2 px-3 flex items-center gap-2 text-sm text-[#10b981] mt-2">
                <CheckCircle size={16} />
                <span>HIPAA-secure, private</span>
              </div>
            </div>
            {/* USER IMAGE */}
            <div className="relative flex flex-col items-center gap-1 pb-10 z-10">
              <Avatar className="h-20 w-20 border-4 border-white shadow-xl">
                <AvatarImage src="https://randomuser.me/api/portraits/women/47.jpg" alt="Doctor on call" />
                <AvatarFallback>Dr</AvatarFallback>
              </Avatar>
              <span className="text-[#3b82f6] font-bold mt-2">Dr. Maya Sharma</span>
              <span className="text-xs text-[#466080] dark:text-[#cfd9e4]">Internal Medicine</span>
            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="bg-gradient-to-tr from-[#e0f2fe] via-[#d1fae5] to-white py-7 px-6 md:px-14 flex flex-wrap items-center gap-8 justify-center border-t border-b border-[#10b981]/10" aria-label="Trusted Partners">
        <span className="text-[#102547] dark:text-white text-base font-semibold opacity-75">As seen on</span>
        <img src="https://upload.wikimedia.org/wikipedia/commons/6/60/ABC_News_solid_black_logo.svg" alt="ABC News logo" className="h-5 grayscale opacity-80 mx-2" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/3/3e/Fox_News_Channel_logo.svg" alt="Fox News logo" className="h-5 grayscale opacity-80 mx-2" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/4/4a/Yahoo_News_logo.svg" alt="Yahoo News logo" className="h-5 grayscale opacity-80 mx-2" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/0/0e/Healthline_logo_black.svg" alt="Healthline logo" className="h-5 grayscale opacity-80 mx-2" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/9/90/CNBC_logo.svg" alt="CNBC logo" className="h-5 grayscale opacity-80 mx-2" />
      </section>

      {/* FEATURES & BENEFITS */}
      <section className="w-full px-6 md:px-14 py-16 md:py-24 bg-white dark:bg-[#102547]" aria-labelledby="features-title">
        <h2 id="features-title" className="text-3xl md:text-4xl font-bold text-[#102547] dark:text-white mb-10 text-center">
          Why Choose CareLink?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card className="shadow-lg border-0 hover:scale-105 transition-transform bg-[#ecfeff] dark:bg-[#146585]/40">
            <CardContent className="flex flex-col items-center gap-4 p-7 text-center">
              <Video className="text-[#3b82f6]" size={36} aria-hidden />
              <span className="text-lg font-semibold text-[#102547] dark:text-white">Connect in Minutes</span>
              <p className="text-[#466080] dark:text-[#cfd9e4] text-sm">Start a consultation instantly or schedule at your convenience — no waiting rooms.</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg border-0 hover:scale-105 transition-transform bg-[#f4fff7] dark:bg-[#0f8147]/40">
            <CardContent className="flex flex-col items-center gap-4 p-7 text-center">
              <ShieldCheck className="text-[#10b981]" size={36} aria-hidden />
              <span className="text-lg font-semibold text-[#102547] dark:text-white">Private & Secure</span>
              <p className="text-[#466080] dark:text-[#cfd9e4] text-sm">HIPAA-compliant, fully encrypted video & chat. Your health information is always protected.</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg border-0 hover:scale-105 transition-transform bg-[#e0f2fe] dark:bg-[#13587e]/40">
            <CardContent className="flex flex-col items-center gap-4 p-7 text-center">
              <Calendar className="text-[#3b82f6]" size={36} aria-hidden />
              <span className="text-lg font-semibold text-[#102547] dark:text-white">Easy Scheduling</span>
              <p className="text-[#466080] dark:text-[#cfd9e4] text-sm">Book, reschedule, or cancel anytime. Receive reminders and manage appointments with ease.</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg border-0 hover:scale-105 transition-transform bg-[#dbfbe7] dark:bg-[#127b5a]/40">
            <CardContent className="flex flex-col items-center gap-4 p-7 text-center">
              <Smartphone className="text-[#10b981]" size={36} aria-hidden />
              <span className="text-lg font-semibold text-[#102547] dark:text-white">Web & Mobile Access</span>
              <p className="text-[#466080] dark:text-[#cfd9e4] text-sm">Available on all your devices, so you can get care whenever and wherever you need it.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="w-full px-6 md:px-14 py-16 md:py-20 bg-gradient-to-bl from-[#ecfeff] via-[#e0f2fe] to-[#f4fff7] dark:from-[#1f2937] dark:via-[#102547] dark:to-[#0b1722]" aria-labelledby="howworks-title">
        <h2 id="howworks-title" className="text-3xl md:text-4xl font-bold text-[#102547] dark:text-white mb-12 text-center">How CareLink Works</h2>
        <ol className="flex flex-col md:flex-row gap-12 md:gap-7 justify-center items-center">
          <li className="flex flex-col items-center max-w-[220px] group">
            <Badge className="bg-[#3b82f6] text-white mb-4 text-lg py-3 px-6 rounded-full shadow-lg scale-110 group-hover:scale-125 transition-transform">1</Badge>
            <Users className="text-[#3b82f6] mb-2" size={34} aria-hidden />
            <span className="text-lg font-semibold text-[#102547] dark:text-white">Create Your Profile</span>
            <p className="text-[#466080] text-center dark:text-[#cfd9e4] text-sm mt-1">Sign up with secure ID verification. Share your health history.</p>
          </li>
          <li className="flex flex-col items-center max-w-[220px] group">
            <Badge className="bg-[#10b981] text-white mb-4 text-lg py-3 px-6 rounded-full shadow-lg scale-110 group-hover:scale-125 transition-transform">2</Badge>
            <Calendar className="text-[#10b981] mb-2" size={34} aria-hidden />
            <span className="text-lg font-semibold text-[#102547] dark:text-white">Book a Consultation</span>
            <p className="text-[#466080] text-center dark:text-[#cfd9e4] text-sm mt-1">Choose your doctor, select a time, and describe your symptoms.</p>
          </li>
          <li className="flex flex-col items-center max-w-[220px] group">
            <Badge className="bg-[#3b82f6] text-white mb-4 text-lg py-3 px-6 rounded-full shadow-lg scale-110 group-hover:scale-125 transition-transform">3</Badge>
            <Video className="text-[#3b82f6] mb-2" size={34} aria-hidden />
            <span className="text-lg font-semibold text-[#102547] dark:text-white">Connect Instantly</span>
            <p className="text-[#466080] text-center dark:text-[#cfd9e4] text-sm mt-1">Secure HD video, chat, or phone with a licensed doctor in minutes.</p>
          </li>
        </ol>
      </section>

      {/* TESTIMONIALS & REVIEWS */}
      <section className="w-full px-6 md:px-14 py-16 md:py-24 bg-white dark:bg-[#122343]" aria-labelledby="testimonials-title">
        <h2 id="testimonials-title" className="text-3xl md:text-4xl font-bold text-[#102547] dark:text-white mb-12 text-center">
          What Our Patients Say
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
          {testimonials.map(({ name, avatar, text }, idx) => (
            <Card key={idx} className="shadow-xl border-0 bg-gradient-to-br from-[#f0fbff] via-[#e0f2fe] to-[#f4fff7] dark:from-[#144268]/30 dark:via-[#18364b]/20 dark:to-[#1d323f]/10">
              <CardContent className="flex flex-col gap-5 p-8">
                <div className="flex items-center gap-4">
                  <Avatar className="h-14 w-14">
                    <AvatarImage src={avatar} alt={`Testimonial avatar: ${name}`} />
                    <AvatarFallback aria-label={name}>{name.split(" ")[0][0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col gap-1">
                    <span className="font-semibold text-[#102547] dark:text-white">{name}</span>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, s) => (
                        <svg key={s} width="22" height="22" fill="#10b981" viewBox="0 0 20 20" className="inline-block"><polygon points="10,1 12.7,7.6 20,8.2 14.5,12.9 16.2,19.5 10,15.7 3.8,19.7 5.5,13.1 0,8.3 7.3,7.6" /></svg>
                      ))}
                    </div>
                  </div>
                </div>
                <blockquote className="text-[#466080] dark:text-[#cfd9e4] text-base mt-3">“{text}”</blockquote>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* DOWNLOAD/CTA SECTION */}
      <section className="flex flex-col md:flex-row items-center justify-between gap-10 px-6 md:px-14 py-16 md:py-20 bg-gradient-to-tr from-[#3b82f6]/5 via-[#10b981]/5 to-white dark:from-[#122343] dark:via-[#144268] dark:to-[#0b1722] border-t border-[#10b981]/10" aria-labelledby="cta-title">
        <div className="flex flex-col gap-4 max-w-xl">
          <h2 id="cta-title" className="text-2xl md:text-3xl font-bold text-[#102547] dark:text-white">
            Ready to put your health first?
          </h2>
          <p className="text-lg text-[#466080] dark:text-[#cfd9e4] max-w-lg">
            Download the CareLink mobile app for an even faster doctor-on-demand experience, or start now on the web.
          </p>
          <div className="flex gap-4 mt-3">
            <Button className="rounded-full font-bold bg-[#10b981] hover:bg-[#059669] px-7 py-5 text-white shadow-xl text-lg" asChild>
              <Link href="/signup">Get Started – Book a Consultation</Link>
            </Button>
            <Button variant="outline" className="rounded-full font-bold border-[#10b981] text-[#10b981] hover:bg-[#dbfbe7] px-6 py-5 text-lg" asChild>
              <a href="#">Download App</a>{/* Replace with app store link if available */}
            </Button>
          </div>
          <div className="mt-5 flex items-center gap-6">
            <img src="/apple-appstore.svg" alt="Download on App Store" className="h-9" />
            <img src="/google-playstore.svg" alt="Download on Google Play" className="h-9" />
          </div>
        </div>
        <div className="flex items-center justify-center w-full md:w-auto">
          <Smartphone size={100} className="text-[#3b82f6]/20 dark:text-[#10b981]/30 animate-bounce-slow" aria-hidden />
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="w-full px-6 md:px-14 py-16 md:py-20 bg-white dark:bg-[#102547] border-t border-[#3b82f6]/10" aria-labelledby="faq-title">
        <h2 id="faq-title" className="text-3xl md:text-4xl font-bold text-[#102547] dark:text-white mb-10 text-center">Frequently Asked Questions</h2>
        <div className="max-w-3xl mx-auto animate-fade-in-up">
          <Accordion type="single" collapsible>
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border-b-2 border-[#e0f2fe] dark:border-[#18364b]">
                <AccordionTrigger className="text-lg font-semibold text-[#3b82f6] dark:text-[#10b981] px-2">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-[#466080] dark:text-[#cfd9e4] px-4 pb-4">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full px-6 md:px-14 py-10 bg-gradient-to-br from-[#3b82f6]/10 via-[#10b981]/5 to-white dark:from-[#0b1722] dark:via-[#122343] dark:to-[#102547] flex flex-col md:flex-row items-center justify-between gap-6 text-[#466080] dark:text-[#cfd9e4]">
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-[#3b82f6]" size={24} aria-hidden />
          <span className="font-bold text-lg text-[#102547] dark:text-white">CareLink</span>
        </div>
        <span className="text-sm">&copy; {new Date().getFullYear()} CareLink. All rights reserved.</span>
        <div className="flex items-center gap-7">
          <Link href="/privacy" className="hover:underline">Privacy</Link>
          <Link href="/terms" className="hover:underline">Terms</Link>
          <a href="#contact" className="hover:underline">Contact</a>
        </div>
      </footer>
    </main>
  );
}
