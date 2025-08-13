'use client';
import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Check, Mic2, Video, Camera, Radio, Calendar, DollarSign, MapPin, ArrowRight, Phone, Mail, Instagram } from "lucide-react";

// TODO: Replace these with your real links + contact info
const BOOKING_URL = "https://squareup.com/appointments/book/REPLACE_WITH_YOUR_SQUARE_BOOKING";
const INSTAGRAM_URL = "https://instagram.com/weareaip";
const ADDRESS = "North Richland Hills, TX";
const PHONE = "(XXX) XXX-XXXX";
const EMAIL = "bookings@aipstudiosdfw.com";

export default function Page() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <div className="w-full bg-red-600 text-white text-center text-xs sm:text-sm py-2">
        Always In Profit® • Create – Innovate – Profit • Same‑day bookings available
      </div>

      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/60 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-red-600" aria-hidden />
            <span className="font-extrabold tracking-tight">AIP Studios DFW</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-neutral-300">
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#packages" className="hover:text-white">Pricing</a>
            <a href="#work" className="hover:text-white">Work</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <a className="bg-red-600 hover:bg-red-700 rounded-2xl px-4 py-2 inline-flex items-center justify-center" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Book Now
            </a>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(239,68,68,0.22),rgba(0,0,0,0))]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl font-extrabold tracking-tight"
            >
              DFW’s Creative Engine for <span className="text-red-500">Audio • Video • Podcast • Photo</span>
            </motion.h1>
            <p className="mt-5 text-neutral-300 max-w-xl">
              We’re a full‑service recording and content studio built for artists, brands, and creators who expect results. High‑end rooms, real engineers, fast turnaround. Walk in with an idea—walk out with assets.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="bg-red-600 hover:bg-red-700 rounded-2xl px-5 py-3 inline-flex items-center gap-2">
                <Calendar className="h-4 w-4" /> Book a Session
              </a>
              <a href="#packages" className="rounded-2xl px-5 py-3 inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/10">
                <DollarSign className="h-4 w-4" /> View Pricing
              </a>
            </div>
            <div className="mt-6 text-sm text-neutral-400 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {ADDRESS}</div>
              <div className="flex items-center gap-2"><Phone className="h-4 w-4" /> {PHONE}</div>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 hover:text-white"><Mail className="h-4 w-4" /> {EMAIL}</a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white"><Instagram className="h-4 w-4" /> Instagram</a>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-video rounded-2xl bg-gradient-to-br from-neutral-900 to-neutral-800 border border-white/10 shadow-2xl overflow-hidden grid place-items-center text-neutral-400">
              <p className="text-center px-8">Embed a 30–45s hype reel here (YouTube/Vimeo). Swap this with an iframe.</p>
            </div>
            <div className="mt-3 text-xs text-neutral-400">Showcase your best clips from In The Vault, sessions, podcasts, and events.</div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-neutral-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-sm text-neutral-300">
          <div>Same‑Day Openings</div>
          <div>2‑Hour Minimum</div>
          <div>Mix/Master Available</div>
          <div>Content Add‑Ons</div>
        </div>
      </section>

      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">Core Services</h2>
          <p className="mt-2 text-neutral-400">Book single services or build a package for better ROI.</p>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          <Card className="bg-neutral-900/60 border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Mic2 className="h-5 w-5 text-red-500"/> Recording</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-neutral-300">
              Vocal/artist sessions with pro engineers, tuned rooms, and industry plugins. Add mix/master.
            </CardContent>
          </Card>
          <Card className="bg-neutral-900/60 border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Radio className="h-5 w-5 text-red-500"/> Podcasting</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-neutral-300">
              2–4 mics, multi‑cam option, live switching, remote guests, and social clip cuts.
            </CardContent>
          </Card>
          <Card className="bg-neutral-900/60 border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Camera className="h-5 w-5 text-red-500"/> Photo</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-neutral-300">
              Studio portraits, product, and campaign shoots with quick selects and retouching options.
            </CardContent>
          </Card>
          <Card className="bg-neutral-900/60 border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Video className="h-5 w-5 text-red-500"/> Video</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-neutral-300">
              Music videos, promos, reels, and live session content. Fast edit turnarounds available.
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="packages" className="bg-neutral-900/40 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="mb-10 text-center">
            <h2 className="text-3xl md:text-4xl font-bold">Simple, Transparent Pricing</h2>
            <p className="mt-2 text-neutral-400">No discounts—real value. Prices shown are examples; your Square page is the source of truth.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-neutral-900/70 border-white/10">
              <CardHeader>
                <CardTitle>Studio Time</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-neutral-300">
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-red-500"/> From $55/hr with engineer</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-red-500"/> From $35/hr room only</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-red-500"/> 2‑hour minimum</li>
                </ul>
                <a className="mt-4 w-full bg-red-600 hover:bg-red-700 rounded-2xl py-2 inline-flex items-center justify-center" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book Studio</a>
              </CardContent>
            </Card>
            <Card className="bg-neutral-900/70 border-white/10">
              <CardHeader>
                <CardTitle>Podcast Sessions</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-neutral-300">
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-red-500"/> Multi‑mic + optional multi‑cam</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-red-500"/> Social clips available</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-red-500"/> From $150/session</li>
                </ul>
                <a className="mt-4 w-full bg-red-600 hover:bg-red-700 rounded-2xl py-2 inline-flex items-center justify-center" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book Podcast</a>
              </CardContent>
            </Card>
            <Card className="bg-neutral-900/70 border-white/10">
              <CardHeader>
                <CardTitle>Photo & Video</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-neutral-300">
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-red-500"/> Photo from $120/hr</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-red-500"/> Video from $250+</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-red-500"/> Add edit packages</li>
                </ul>
                <a className="mt-4 w-full bg-red-600 hover:bg-red-700 rounded-2xl py-2 inline-flex items-center justify-center" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Get Quote</a>
              </CardContent>
            </Card>
          </div>
          <p className="text-xs text-neutral-500 mt-4 text-center">* Replace price points above with your current Square rates. No promotions—final pricing only.</p>
        </div>
      </section>

      <section id="work" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">Selected Work</h2>
          <p className="mt-2 text-neutral-400">A taste of what we create at AIP Studios DFW.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1,2,3,4,5,6].map((i) => (
            <div key={i} className="aspect-video rounded-xl bg-neutral-900 border border-white/10 grid place-items-center text-neutral-500">
              Add thumbnail {i}
            </div>
          ))}
        </div>
        <div className="text-center mt-6">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/10">See More on Instagram <ArrowRight className="h-4 w-4"/></a>
        </div>
      </section>

      <section id="about" className="bg-neutral-900/40 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">Built Different. Paid Different.</h2>
            <p className="mt-4 text-neutral-300">
              AIP Studios DFW is the flagship studio of Always In Profit®—a brand focused on structure, growth, and results. We combine premium rooms with a production‑minded team so you don’t just create—you ship.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-neutral-300">
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-red-500"/> Engineers who care about the record—not just the clock</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-red-500"/> Clear pricing, clean deliverables, real timelines</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-red-500"/> Add‑on content so every session becomes marketable assets</li>
            </ul>
          </div>
          <div className="aspect-video rounded-2xl bg-gradient-to-br from-neutral-900 to-neutral-800 border border-white/10 grid place-items-center text-neutral-400">
            Replace with behind‑the‑scenes collage or studio stills.
          </div>
        </div>
      </section>

      <section id="contact" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">Get a Quote / Ask Availability</h2>
          <p className="mt-2 text-neutral-400">We reply fast. Tell us what you need—same‑day sessions possible.</p>
        </div>
        <Card className="bg-neutral-900/70 border-white/10">
          <CardContent className="pt-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget as HTMLFormElement;
                const data = new FormData(form);
                const body = encodeURIComponent(
                  `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\nService: ${data.get("service")}\nMessage: ${data.get("message")}`
                );
                window.location.href = `mailto:${EMAIL}?subject=AIP Studios DFW Inquiry&body=${body}`;
              }}
              className="grid gap-4 md:grid-cols-2"
            >
              <div className="md:col-span-1"><Input required name="name" placeholder="Name" className="bg-neutral-900 border-white/10"/></div>
              <div className="md:col-span-1"><Input required type="email" name="email" placeholder="Email" className="bg-neutral-900 border-white/10"/></div>
              <div className="md:col-span-1"><Input name="phone" placeholder="Phone" className="bg-neutral-900 border-white/10"/></div>
              <div className="md:col-span-1"><Input name="service" placeholder="Service (Recording/Podcast/Photo/Video)" className="bg-neutral-900 border-white/10"/></div>
              <div className="md:col-span-2"><Textarea name="message" placeholder="Tell us about your project…" className="bg-neutral-900 border-white/10"/></div>
              <div className="md:col-span-2 flex items-center justify-between gap-4">
                <p className="text-xs text-neutral-500">Or email us directly: <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
                <a href="#" onClick={(e) => e.preventDefault()} className="bg-red-600 hover:bg-red-700 rounded-2xl px-5 py-2">Send</a>
              </div>
            </form>
          </CardContent>
        </Card>
      </section>

      <footer className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-sm text-neutral-400 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>© {new Date().getFullYear()} Always In Profit® • AIP Studios DFW</div>
          <div className="flex items-center gap-4">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white inline-flex items-center gap-1"><Calendar className="h-4 w-4"/> Book</a>
            <a href={`mailto:${EMAIL}`} className="hover:text-white inline-flex items-center gap-1"><Mail className="h-4 w-4"/> Email</a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white inline-flex items-center gap-1"><Instagram className="h-4 w-4"/> IG</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
