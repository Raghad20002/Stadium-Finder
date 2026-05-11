import { useState } from "react";
import { Layout } from "@/components/Layout";
import { motion, AnimatePresence } from "framer-motion";
import { useSearch } from "wouter";
import { Check, ChevronRight, Calendar, Clock, User, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

const COURTS = [
  { id: "court-1", name: "Court 1", type: "Standard Indoor", price: 80, tag: "Most Popular" },
  { id: "court-2", name: "Court 2", type: "Premium Indoor", price: 120, tag: "Premium" },
  { id: "court-3", name: "Court 3", type: "Outdoor", price: 60, tag: "Best Value" },
  { id: "court-4", name: "Court 4", type: "VIP Indoor", price: 150, tag: "VIP" },
];

const TIME_SLOTS = [
  "06:00","07:00","08:00","09:00","10:00","11:00",
  "12:00","13:00","14:00","15:00","16:00","17:00",
  "18:00","19:00","20:00","21:00","22:00","23:00",
];

const BOOKED: Record<string, string[]> = {
  "court-1": ["09:00","10:00","18:00","19:00","20:00"],
  "court-2": ["08:00","14:00","15:00","21:00"],
  "court-3": ["11:00","17:00","18:00"],
  "court-4": ["10:00","11:00","12:00","20:00","21:00","22:00"],
};

const STEPS = [
  { id: 1, label: "Court",   icon: Trophy },
  { id: 2, label: "Date",    icon: Calendar },
  { id: 3, label: "Time",    icon: Clock },
  { id: 4, label: "Details", icon: User },
];

function fmtDate(d: Date) {
  return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
}

function nextHour(slot: string) {
  return `${String(Number(slot.split(":")[0]) + 1).padStart(2, "0")}:00`;
}

function getDateOptions() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return Array.from({ length: 30 }, (_, i) => {
    const d = new Date(today); d.setDate(today.getDate() + i); return d;
  });
}

export default function Booking() {
  const search = useSearch();
  const preSelected = new URLSearchParams(search).get("court") || "";

  const [step, setStep]             = useState(preSelected ? 2 : 1);
  const [courtId, setCourtId]       = useState(preSelected);
  const [date, setDate]             = useState<Date | null>(null);
  const [time, setTime]             = useState("");
  const [name, setName]             = useState("");
  const [phone, setPhone]           = useState("");
  const [players, setPlayers]       = useState<2 | 4>(4);
  const [confirmed, setConfirmed]   = useState(false);

  const court   = COURTS.find((c) => c.id === courtId);
  const booked  = courtId ? BOOKED[courtId] ?? [] : [];

  function reset() {
    setConfirmed(false); setStep(1); setCourtId(""); setDate(null);
    setTime(""); setName(""); setPhone(""); setPlayers(4);
  }

  if (confirmed && court && date) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center px-6 pt-24 pb-16 bg-background">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, type: "spring", bounce: 0.25 }}
            className="w-full max-w-md"
          >
            <div className="w-12 h-12 bg-primary flex items-center justify-center mb-8">
              <Check size={22} className="text-primary-foreground" strokeWidth={2.5} />
            </div>
            <span className="rule-yellow" />
            <h2 className="font-heading font-semibold text-4xl uppercase text-white tracking-tight mb-1">Booking<br />Confirmed.</h2>
            <p className="text-white/40 text-sm font-light mb-10">Your court is reserved. See you on the court.</p>

            <div className="border border-border/50 bg-card p-6 mb-6">
              {[
                { l: "Court",   v: `${court.name} — ${court.type}` },
                { l: "Date",    v: fmtDate(date) },
                { l: "Time",    v: `${time} – ${nextHour(time)}` },
                { l: "Players", v: String(players) },
                { l: "Name",    v: name },
              ].map((r) => (
                <div key={r.l} className="flex justify-between py-2.5 border-b border-border/30 last:border-0 text-sm">
                  <span className="text-white/30 uppercase tracking-wider text-[10px] self-center">{r.l}</span>
                  <span className="text-white font-medium text-right">{r.v}</span>
                </div>
              ))}
              <div className="flex justify-between pt-4 mt-1">
                <span className="text-white/30 uppercase tracking-wider text-[10px] self-center">Total</span>
                <span className="font-heading font-semibold text-2xl text-primary">{court.price} <span className="text-sm text-white/30 font-normal">SAR</span></span>
              </div>
            </div>

            <button onClick={reset} data-testid="button-book-another"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-4 text-xs font-heading font-semibold uppercase tracking-widest transition-all duration-200">
              Book Another Court
            </button>
          </motion.div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Header — split */}
      <section className="flex flex-col lg:flex-row border-b border-border/40">
        <div className="bg-background flex-1 flex items-end pb-12 px-8 md:px-14 pt-28">
          <div>
            <span className="rule-yellow" />
            <h1 className="font-heading font-semibold text-[clamp(2.8rem,7vw,6rem)] uppercase leading-[0.9] text-white tracking-tight">
              Reserve<br />a Court.
            </h1>
          </div>
        </div>
        <div className="panel-light flex-1 flex items-end pb-12 px-8 md:px-14 pt-12 lg:pt-28">
          <p className="text-gray-400 text-sm font-light leading-relaxed max-w-xs">
            Complete the steps below to secure your booking. Available 6 AM daily — peak slots go fast.
          </p>
        </div>
      </section>

      {/* Booking body — split: dark form / light summary */}
      <section className="flex flex-col lg:flex-row min-h-[70vh]">
        {/* Left — dark — form */}
        <div className="bg-background flex-1 px-8 md:px-14 py-12">
          {/* Step indicator */}
          <div className="flex items-center gap-0 mb-10 border border-border/40 divide-x divide-border/40 w-fit">
            {STEPS.map((s) => {
              const Icon = s.icon;
              const isActive = s.id === step;
              const isDone   = s.id < step;
              return (
                <div key={s.id} className={cn(
                  "flex items-center gap-2 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-widest transition-colors",
                  isActive ? "bg-primary text-primary-foreground" :
                  isDone   ? "bg-primary/8 text-primary" :
                             "text-white/25"
                )}>
                  {isDone ? <Check size={12} strokeWidth={2.5} /> : <Icon size={12} />}
                  <span className="hidden sm:inline">{s.label}</span>
                </div>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {/* Step 1 */}
            {step === 1 && (
              <motion.div key="s1" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.22 }}>
                <h2 className="font-heading font-semibold text-xl uppercase text-white tracking-wide mb-5">Select a Court</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg">
                  {COURTS.map((c) => (
                    <button key={c.id} data-testid={`button-court-${c.id}`}
                      onClick={() => { setCourtId(c.id); setStep(2); }}
                      className={cn(
                        "border text-left p-5 transition-all duration-200 group hover:border-primary/50",
                        courtId === c.id ? "border-primary/50 bg-primary/5" : "border-border/50 bg-card"
                      )}>
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[9px] font-semibold uppercase tracking-widest text-primary border border-primary/25 bg-primary/6 px-2 py-0.5">{c.tag}</span>
                        <span className="font-heading font-semibold text-primary text-lg">{c.price} <span className="text-white/25 text-xs font-normal">SAR</span></span>
                      </div>
                      <h3 className="font-heading font-semibold uppercase text-white text-base mb-0.5 tracking-wide">{c.name}</h3>
                      <p className="text-white/30 text-[10px] uppercase tracking-wider">{c.type}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <motion.div key="s2" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.22 }}>
                <h2 className="font-heading font-semibold text-xl uppercase text-white tracking-wide mb-5">Select a Date</h2>
                <div className="grid grid-cols-5 gap-2 max-w-lg mb-7">
                  {getDateOptions().slice(0, 15).map((d, i) => {
                    const sel = date?.toDateString() === d.toDateString();
                    return (
                      <button key={i} data-testid={`button-date-${i}`} onClick={() => setDate(d)}
                        className={cn(
                          "py-3.5 text-center border transition-all duration-150",
                          sel ? "bg-primary border-primary text-primary-foreground" : "border-border/40 bg-card text-white hover:border-primary/40"
                        )}>
                        <div className="text-[9px] uppercase tracking-wider opacity-60 mb-0.5">{d.toLocaleDateString("en-GB", { weekday: "short" })}</div>
                        <div className="font-heading font-semibold text-lg leading-none">{d.getDate()}</div>
                        <div className="text-[9px] opacity-50 mt-0.5">{d.toLocaleDateString("en-GB", { month: "short" })}</div>
                      </button>
                    );
                  })}
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="border border-border/40 text-white/35 hover:text-white/70 hover:border-border px-5 py-2.5 text-[10px] font-semibold uppercase tracking-widest transition-all">Back</button>
                  <button onClick={() => date && setStep(3)} disabled={!date} data-testid="button-next-date"
                    className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2.5 text-[10px] font-heading font-semibold uppercase tracking-widest transition-all disabled:opacity-30 disabled:cursor-not-allowed">
                    Continue <ChevronRight size={12} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <motion.div key="s3" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.22 }}>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-heading font-semibold text-xl uppercase text-white tracking-wide">Select a Time</h2>
                  {date && <span className="text-white/25 text-[10px] uppercase tracking-widest">{fmtDate(date)}</span>}
                </div>
                <div className="flex gap-5 text-[10px] text-white/25 mb-5 uppercase tracking-widest">
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 border border-border/50 inline-block" /> Available</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-primary inline-block" /> Selected</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-border/25 inline-block" /> Booked</span>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-w-lg mb-7">
                  {TIME_SLOTS.map((slot) => {
                    const isBooked = booked.includes(slot);
                    const isSel    = time === slot;
                    return (
                      <button key={slot} data-testid={`button-slot-${slot}`} disabled={isBooked}
                        onClick={() => !isBooked && setTime(slot)}
                        className={cn(
                          "py-2.5 text-center text-[10px] font-heading font-semibold uppercase tracking-widest border transition-all duration-150",
                          isBooked ? "border-border/15 bg-card/30 text-white/15 cursor-not-allowed line-through" :
                          isSel    ? "bg-primary border-primary text-primary-foreground" :
                                     "border-border/40 bg-card text-white hover:border-primary/40"
                        )}>{slot}</button>
                    );
                  })}
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(2)} className="border border-border/40 text-white/35 hover:text-white/70 hover:border-border px-5 py-2.5 text-[10px] font-semibold uppercase tracking-widest transition-all">Back</button>
                  <button onClick={() => time && setStep(4)} disabled={!time} data-testid="button-next-time"
                    className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2.5 text-[10px] font-heading font-semibold uppercase tracking-widest transition-all disabled:opacity-30 disabled:cursor-not-allowed">
                    Continue <ChevronRight size={12} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 4 */}
            {step === 4 && (
              <motion.div key="s4" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.22 }}>
                <h2 className="font-heading font-semibold text-xl uppercase text-white tracking-wide mb-6">Your Details</h2>
                <form onSubmit={(e) => { e.preventDefault(); setConfirmed(true); }} className="space-y-4 max-w-sm">
                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-widest text-white/30 mb-1.5" htmlFor="input-name">Full Name</label>
                    <input id="input-name" data-testid="input-name" type="text" required value={name} onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full bg-card border border-border/50 focus:border-primary/60 px-4 py-3 text-white text-sm placeholder:text-white/20 outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-widest text-white/30 mb-1.5" htmlFor="input-phone">Phone Number</label>
                    <input id="input-phone" data-testid="input-phone" type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)}
                      placeholder="+966 5XX XXX XXXX"
                      className="w-full bg-card border border-border/50 focus:border-primary/60 px-4 py-3 text-white text-sm placeholder:text-white/20 outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-widest text-white/30 mb-2">Number of Players</label>
                    <div className="flex gap-3">
                      {([2, 4] as const).map((n) => (
                        <button key={n} type="button" data-testid={`button-players-${n}`} onClick={() => setPlayers(n)}
                          className={cn(
                            "flex-1 py-3 border text-lg font-heading font-semibold transition-all duration-150",
                            players === n ? "bg-primary border-primary text-primary-foreground" : "border-border/50 bg-card text-white/60 hover:border-primary/40"
                          )}>{n}</button>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button type="button" onClick={() => setStep(3)} className="border border-border/40 text-white/35 hover:text-white/70 hover:border-border px-5 py-3 text-[10px] font-semibold uppercase tracking-widest transition-all">Back</button>
                    <button type="submit" data-testid="button-confirm-booking"
                      className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 py-3.5 text-xs font-heading font-semibold uppercase tracking-widest transition-all duration-200">
                      Confirm Booking
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right — light — summary */}
        <div className="panel-light lg:w-80 xl:w-96 px-8 md:px-10 py-12 flex-shrink-0">
          <h3 className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-6">Booking Summary</h3>

          {!court ? (
            <p className="text-gray-300 text-sm font-light">Select a court to see your summary.</p>
          ) : (
            <div className="space-y-0 divide-y divide-gray-100">
              {[
                { l: "Court",    v: court.name, highlight: false },
                { l: "Type",     v: court.type, highlight: false },
                { l: "Date",     v: date ? fmtDate(date) : "—", highlight: false },
                { l: "Time",     v: time ? `${time} – ${nextHour(time)}` : "—", highlight: false },
                { l: "Duration", v: "1 hour", highlight: false },
              ].map((r) => (
                <div key={r.l} className="flex justify-between py-3.5 text-sm">
                  <span className="text-gray-400 font-light">{r.l}</span>
                  <span className="text-gray-700 font-medium text-right text-xs">{r.v}</span>
                </div>
              ))}
              <div className="flex justify-between pt-5 mt-1">
                <span className="text-gray-400 text-sm font-light">Total</span>
                <div className="text-right">
                  <span className="font-heading font-semibold text-2xl text-gray-900">{court.price}</span>
                  <span className="text-gray-400 text-xs ml-1">SAR</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
