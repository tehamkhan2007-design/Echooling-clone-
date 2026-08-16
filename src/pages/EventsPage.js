import React from "react";
import UpcomingEvents from "../Components/UpcomingEvents";

export default function EventsPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-10 space-y-12">
      {/* 1. Hero Banner */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-900 text-white p-8 sm:p-12 shadow-2xl">
          {/* Glowing Background Orbs */}
          <div className="absolute top-0 right-0 -mt-16 -mr-16 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 -mb-16 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Header Text */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Live Schedule & Summits
              </span>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                Campus & Community <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-cyan-300 to-blue-400">
                  Tech Events & Workshops
                </span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
                Connect with industry mentors, participate in hackathons, and accelerate your career through hands-on technical workshops and networking expos.
              </p>

              {/* Banner Statistics */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10 max-w-md">
                <div>
                  <div className="text-2xl font-black text-white">12+</div>
                  <div className="text-xs text-slate-400 font-medium">Upcoming Events</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-cyan-400">3.5k+</div>
                  <div className="text-xs text-slate-400 font-medium">Attendees</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-indigo-400">100%</div>
                  <div className="text-xs text-slate-400 font-medium">Free Access</div>
                </div>
              </div>
            </div>

            {/* Banner Featured Event Highlight Card */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="bg-white/10 border border-white/15 backdrop-blur-xl rounded-2xl p-6 shadow-2xl relative">
                <span className="absolute -top-3 right-6 text-[10px] font-extrabold uppercase tracking-wider text-emerald-300 bg-emerald-950/80 border border-emerald-500/40 px-3 py-1 rounded-full">
                  Featured Hackathon
                </span>
                <div className="space-y-3">
                  <div className="text-xs font-bold text-cyan-300 uppercase tracking-wide">
                    Oct 24–26 • Main Campus & Hybrid
                  </div>
                  <h4 className="text-xl font-black text-white leading-snug">
                    Annual Full-Stack Hackathon 2026
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Build AI-driven React applications over 48 hours for $10k in prize pool rewards and direct sponsor interviews.
                  </p>
                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">🔥 140/200 Spots Filled</span>
                    <button className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-bold rounded-xl transition-colors">
                      Register Free
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Events Listing Component */}
      <UpcomingEvents />
    </div>
  );
}