/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, XCircle, Check, Play } from 'lucide-react';
import { GlowingEffect } from './components/ui/glowing-effect';
import Lenis from 'lenis';

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (ref.current) {
            ref.current.classList.remove("opacity-0", "translate-y-8");
            ref.current.classList.add("opacity-100", "translate-y-0");
          }
          observer.disconnect();
        }
      },
      { rootMargin: "50px" } // trigger slightly earlier
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} opacity-0 translate-y-8 transition-[opacity,transform] duration-700 ease-out will-change-[opacity,transform]`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
};

const GlowCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className="relative h-full rounded-2xl border border-zinc-800/30 p-0.5">
    <GlowingEffect
      spread={40}
      glow={true}
      disabled={false}
      proximity={64}
      inactiveZone={0.01}
      borderWidth={2}
    />
    <div className={`relative h-full overflow-hidden rounded-[15px] bg-zinc-950/90 border border-zinc-800/50 ${className}`}>
      {children}
    </div>
  </div>
);

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-sky-500/30">
      {/* ① HERO SECTION */}
      <main>
        <section className="relative pt-40 pb-16 px-6 text-center overflow-hidden min-h-[80vh] flex flex-col items-center justify-center">
          <div className="absolute inset-0 z-0 bg-zinc-950">
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              poster="https://images.pexels.com/videos/35739119/pictures/preview-0.jpg"
              className="w-full h-full object-cover transition-opacity duration-1000 opacity-0"
              onCanPlay={(e) => e.currentTarget.classList.remove('opacity-0')}
            >
              <source src="https://www.pexels.com/download/video/35739119/" type="video/mp4" />
            </video>
          </div>
          
          <div className="relative z-10 max-w-4xl mx-auto">
            <FadeIn delay={0}>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
                Your Call Is Confirmed.<br/>
                <span className="text-zinc-500">Here's Exactly What Happens Next.</span>
              </h1>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-lg md:text-xl text-zinc-300 mb-10 max-w-2xl mx-auto leading-relaxed">
                Take 3 minutes to watch the video below before we talk.<br/>
                It'll make our conversation 10x more valuable — and save us both time.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-xs md:text-sm text-zinc-500 uppercase tracking-widest font-semibold">
                This page was created specifically for people who have already booked a strategy call with us. Please review it before we speak.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ② VIDEO SECTION */}
        <section className="max-w-4xl mx-auto px-6 pb-24">
          <FadeIn>
            <div className="text-center mb-6">
              <span className="text-xs font-bold tracking-widest uppercase text-sky-400 bg-sky-400/10 px-4 py-2 rounded-full border border-sky-400/20">
                Watch this before the call
              </span>
            </div>
            <div className="aspect-video bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center mb-12 relative overflow-hidden shadow-2xl shadow-sky-900/10">
              <iframe 
                className="w-full h-full"
                src="https://www.youtube.com/embed/UF0P6rXEROA?rel=0" 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
            <div className="max-w-2xl mx-auto">
              <ul className="space-y-5">
                {[
                  "What we actually build and how it works",
                  "Why most B2B companies have a system problem, not a lead problem",
                  "What to expect from today's conversation"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4 text-zinc-300">
                    <CheckCircle2 className="w-6 h-6 text-sky-500 shrink-0 mt-0.5" />
                    <span className="text-lg font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </section>

        {/* ③ WHAT WE ACTUALLY DO */}
        <section className="py-24 border-t border-zinc-800 bg-zinc-950">
          <div className="max-w-5xl mx-auto px-6">
            <FadeIn className="max-w-3xl mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                We Don't Generate Leads.<br/>
                <span className="text-zinc-500">We Build Revenue Infrastructure.</span>
              </h2>
              <p className="text-xl text-zinc-400 leading-relaxed">
                Most agencies sell you activity — emails sent, ads clicked, forms filled. We don't. We engineer the entire journey from cold prospect to qualified, pre-educated decision-maker sitting on your calendar. That's not lead gen. That's a revenue engine.
              </p>
            </FadeIn>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <FadeIn delay={0.1} className="h-full">
                <GlowCard className="p-8 lg:p-10">
                  <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                    WE ARE <CheckCircle2 className="w-6 h-6 text-sky-500" />
                  </h3>
                  <ul className="space-y-5">
                    {[
                      "A revenue infrastructure partner",
                      "A predictable client acquisition engine",
                      "A fully automated qualification system",
                      "A growth partner invested in your outcomes"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-zinc-300">
                        <Check className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />
                        <span className="font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </GlowCard>
              </FadeIn>
              <FadeIn delay={0.2} className="h-full">
                <GlowCard className="p-8 lg:p-10">
                  <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                    WE ARE NOT <XCircle className="w-6 h-6 text-red-500" />
                  </h3>
                  <ul className="space-y-5">
                    {[
                      "A lead generation agency",
                      "A cold email blast shop",
                      "An SDR outsourcing firm",
                      "A paid ads agency burning your budget on form fills"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-zinc-300">
                        <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                        <span className="font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </GlowCard>
              </FadeIn>
            </div>

            <FadeIn delay={0.3} className="bg-sky-500/10 border border-sky-500/20 rounded-xl p-8 text-center">
              <p className="text-lg md:text-xl font-medium text-sky-400 italic">
                "We don't generate activity. We build a predictable engine that delivers sales-ready conversations."
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ④ HOW THE SYSTEM WORKS */}
        <section className="py-24 bg-zinc-900 border-t border-zinc-800">
          <div className="max-w-5xl mx-auto px-6">
            <FadeIn className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                From Complete Stranger to Booked Sales Call —<br/>
                <span className="text-sky-400">Fully Automated.</span>
              </h2>
              <p className="text-xl text-zinc-400">
                Here's the exact sequence we run for every client:
              </p>
            </FadeIn>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {[
                { step: "01", title: "Hyper-Targeting", desc: "We identify your exact buyer. Industry, company size, title, pain point, buying trigger. No guessing." },
                { step: "02", title: "Campaign Launch", desc: "Multi-channel AI-driven outreach across Email, LinkedIn, Meta, Google, and YouTube — all running simultaneously." },
                { step: "03", title: "AI Qualification", desc: "Every response is handled in real-time. Our AI educates, qualifies, and filters out anyone who isn't a fit." },
                { step: "04", title: "Automated Nurture", desc: "Prospects who aren't ready yet enter personalized follow-up sequences. No lead goes cold. No opportunity slips." },
                { step: "05", title: "Calendar Booking", desc: "Only qualified, interested decision-makers reach your calendar. No gatekeepers. No chasing." },
                { step: "06", title: "Context Brief Delivered", desc: "Before every call, you receive a full brief: company background, prospect pain points, why they booked, conversation context, and buying intent indicators." }
              ].map((s, i) => (
                <FadeIn key={i} delay={i * 0.1} className="h-full">
                  <GlowCard className="p-8 relative group">
                    <div className="text-7xl font-black text-zinc-800/30 absolute -top-4 -right-4 group-hover:text-zinc-800/50 transition-colors">{s.step}</div>
                    <h4 className="text-xl font-bold mb-4 relative z-10 text-zinc-100">Step {s.step.replace('0', '')} — {s.title}</h4>
                    <p className="text-zinc-400 relative z-10 leading-relaxed">{s.desc}</p>
                  </GlowCard>
                </FadeIn>
              ))}
            </div>

            <FadeIn className="max-w-3xl mx-auto bg-zinc-800/50 border border-zinc-700 rounded-2xl p-10 text-center shadow-xl">
              <p className="text-xl md:text-2xl font-semibold text-zinc-200 leading-relaxed">
                You never walk into a call blind.<br/>
                <span className="text-sky-400">We hand you everything you need to close — before you even say hello.</span>
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ⑤ WHO THIS IS FOR */}
        <section className="py-24 bg-zinc-950 border-t border-zinc-800">
          <div className="max-w-5xl mx-auto px-6">
            <FadeIn className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Is This Built for You?</h2>
              <p className="text-xl text-zinc-400">
                We're selective about who we work with. Here's why that benefits you.
              </p>
            </FadeIn>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <FadeIn delay={0.1} className="h-full">
                <GlowCard className="p-8 lg:p-10">
                  <h3 className="text-xl font-bold mb-3 flex items-center gap-3 text-sky-400">
                    <CheckCircle2 className="w-6 h-6" /> PERFECT FIT
                  </h3>
                  <p className="text-zinc-400 mb-8 font-medium">You're a great fit if:</p>
                  <ul className="space-y-5">
                    {[
                      "You have a proven offer with validated positioning",
                      "You or your team can close when the right conversation happens",
                      "You have capacity to onboard new clients",
                      "You need pipeline predictability — not just hope",
                      "You're ready to move beyond referrals"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-zinc-300">
                        <Check className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />
                        <span className="font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </GlowCard>
              </FadeIn>
              
              <FadeIn delay={0.2} className="h-full">
                <GlowCard className="p-8 lg:p-10">
                  <h3 className="text-xl font-bold mb-3 flex items-center gap-3 text-red-400">
                    <XCircle className="w-6 h-6" /> NOT A FIT
                  </h3>
                  <p className="text-zinc-400 mb-8 font-medium">This isn't for you if:</p>
                  <ul className="space-y-5">
                    {[
                      "You don't have a clearly defined ICP",
                      "Your offer is still unproven or untested",
                      "Your deal size is under $3,000",
                      "You don't have a reliable way to close deals",
                      "You're looking for cheap leads or guaranteed revenue"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-zinc-300">
                        <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                        <span className="font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </GlowCard>
              </FadeIn>
            </div>

            <FadeIn delay={0.3} className="text-center">
              <p className="text-zinc-400 font-medium max-w-2xl mx-auto text-lg">
                If you're on this page, you've already been pre-qualified. We don't take calls with companies we can't deliver for.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ⑥ RESULTS / SOCIAL PROOF */}
        <section className="py-24 bg-zinc-900 border-t border-zinc-800">
          <div className="max-w-5xl mx-auto px-6">
            <FadeIn className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Real Results, Real Companies.</h2>
              <p className="text-xl text-zinc-400">
                Here's what happens when you install a real acquisition system.
              </p>
            </FadeIn>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <FadeIn delay={0.1} className="h-full">
                <GlowCard className="p-8 lg:p-10">
                  <div className="mb-8 pb-6 border-b border-zinc-800">
                    <p className="text-xs font-bold text-sky-400 uppercase tracking-widest mb-2">B2B Cybersecurity</p>
                    <h4 className="text-2xl font-bold text-white">FortiShield Cyber Defense</h4>
                  </div>
                  <ul className="space-y-4">
                    {[
                      "27 qualified meetings in 60 days",
                      "$420K pipeline created",
                      "3 enterprise deals closed",
                      "14x ROI on ad spend"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-4 text-zinc-300 font-medium text-lg">
                        <CheckCircle2 className="w-6 h-6 text-sky-500 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </GlowCard>
              </FadeIn>

              <FadeIn delay={0.2} className="h-full">
                <GlowCard className="p-8 lg:p-10">
                  <div className="mb-8 pb-6 border-b border-zinc-800">
                    <p className="text-xs font-bold text-sky-400 uppercase tracking-widest mb-2">Healthcare Services</p>
                    <h4 className="text-2xl font-bold text-white">VitalCare Clinics</h4>
                  </div>
                  <ul className="space-y-4">
                    {[
                      "156 patient appointments/month",
                      "42% reduction in cost-per-lead",
                      "Revenue doubled in 90 days",
                      "3 new locations opened"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-4 text-zinc-300 font-medium text-lg">
                        <CheckCircle2 className="w-6 h-6 text-sky-500 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </GlowCard>
              </FadeIn>
            </div>

            <FadeIn delay={0.3} className="bg-sky-500/10 border border-sky-500/20 rounded-xl p-8 text-center max-w-3xl mx-auto">
              <p className="text-lg md:text-xl font-medium text-sky-400 italic">
                "One closed deal covers months of service. These clients didn't buy a service — they installed a growth engine."
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ⑦ WHAT TO EXPECT ON THE CALL */}
        <section className="py-24 bg-zinc-950 border-t border-zinc-800">
          <div className="max-w-4xl mx-auto px-6">
            <FadeIn className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Here's Exactly What Our Call Looks Like.</h2>
              <p className="text-xl text-zinc-400">
                No pitch decks. No PowerPoints. No pressure. Just a direct conversation.
              </p>
            </FadeIn>

            <div className="space-y-12 mb-20">
              {[
                { step: "01", title: "We Learn Your Situation", time: "~5 min", desc: "We'll ask about your current pipeline, how you're acquiring clients today, and where the gaps are. Be honest — it helps us give you real feedback." },
                { step: "02", title: "We Audit Your ICP & Positioning", time: "~5 min", desc: "We'll look at who you're targeting and how your offer is positioned. Most companies are leaving money on the table here." },
                { step: "03", title: "We Show You the System in Action", time: "~10 min", desc: "We walk you through exactly how we'd build and run your acquisition engine — specific to your industry, offer, and deal size." },
                { step: "04", title: "We Tell You If We're a Fit", time: "~5 min", desc: "Straight answer. If we can get you results, we'll tell you how. If we can't, we'll tell you that too — and point you in the right direction." }
              ].map((s, i) => (
                <FadeIn key={i} delay={i * 0.1} className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="shrink-0 w-20 h-20 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center text-3xl font-black text-sky-400 shadow-lg">
                    {s.step}
                  </div>
                  <div className="pt-2">
                    <h4 className="text-2xl font-bold text-white mb-3 flex items-baseline flex-wrap gap-3">
                      {s.title} <span className="text-zinc-500 font-medium text-base tracking-wide">{s.time}</span>
                    </h4>
                    <p className="text-zinc-400 text-lg leading-relaxed">{s.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>

            <FadeIn className="text-center bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
              <p className="text-xl text-zinc-300 font-medium leading-relaxed">
                We only work with companies we're confident we can deliver for. <br className="hidden md:block"/>
                <span className="text-white">If that's not you, we won't take your money.</span>
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ⑧ FAQ / OBJECTION HANDLING */}
        <section className="py-24 bg-zinc-900 border-t border-zinc-800">
          <div className="max-w-3xl mx-auto px-6">
            <FadeIn className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Questions We Get Before Every Call.</h2>
            </FadeIn>

            <div className="space-y-6">
              {[
                { q: "How is this different from a lead generation agency?", a: "Lead gen agencies sell you a list or a form fill and call it a day. We build the entire system — targeting, outreach, qualification, nurturing, and booking. You get qualified decision-makers on your calendar, not a spreadsheet of contacts to cold call yourself." },
                { q: "How long until we see results?", a: "The system is built in Days 1–5. Campaigns launch by Day 7–10. Most clients see their first qualified conversations within 14 days. Full optimization and predictable delivery typically kicks in by Month 2–3." },
                { q: "Do I need a big sales team to handle the volume?", a: "No. The system handles all the heavy lifting — prospecting, qualifying, educating, and booking. You just show up to the conversations and close. One strong closer is enough." },
                { q: "What industries do you work with?", a: "We've built systems for IT & Cybersecurity, Pharma & Biotech, Clinical Research, Recruiting & Staffing, Consulting, Commercial Insurance, and Enterprise SaaS. If your deal size is $10K+ and your offer is proven, we can likely build for you." }
              ].map((faq, i) => (
                <FadeIn key={i} delay={i * 0.1} className="h-full">
                  <GlowCard className="p-8">
                    <h4 className="text-xl font-bold text-white mb-4">{faq.q}</h4>
                    <p className="text-zinc-400 text-lg leading-relaxed">{faq.a}</p>
                  </GlowCard>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ⑨ CLOSING CTA */}
        <section className="py-32 bg-zinc-950 border-t border-zinc-800 text-center">
          <div className="max-w-3xl mx-auto px-6">
            <FadeIn>
              <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                You're Already on the Calendar.<br/>
                <span className="text-sky-400">Come Prepared.</span>
              </h2>
              <p className="text-xl text-zinc-400 mb-12 leading-relaxed">
                Review this page. Watch the video. Show up knowing what we do and how we do it.<br/>
                That's all we ask.
              </p>

              <div className="inline-block text-left mb-16 shadow-2xl">
                <GlowCard className="p-8 md:p-10 bg-zinc-900">
                  <ul className="space-y-6">
                    {[
                      "Know your current monthly pipeline situation",
                      "Know your average deal size and close rate",
                      "Come ready to have an honest conversation"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-4 text-zinc-200 font-medium text-lg md:text-xl">
                        <CheckCircle2 className="w-7 h-7 text-sky-500 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </GlowCard>
              </div>

              <div className="space-y-8">
                <p className="text-sm text-zinc-500 tracking-wide">
                  Need to reschedule? Use the link in your confirmation email.
                </p>

                <p className="text-3xl md:text-4xl font-bold text-white">
                  We'll see you on the call.
                </p>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>
    </div>
  );
}
