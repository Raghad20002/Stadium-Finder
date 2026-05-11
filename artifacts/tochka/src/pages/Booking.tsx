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
  "06:00", "07:00", "08:00", "09:00", "10:00", "11:00",
  "12:00", "13:00", "14:00", "15:00", "16:00", "17:00",
  "18:00", "19:00", "20:00", "21:00", "22:00", "23:00",
];

const BOOKED_SLOTS: Record<string, string[]> = {
  "court-1": ["09:00", "10:00", "18:00", "19:00", "20:00"],
  "court-2": ["08:00", "14:00", "15:00", "21:00"],
  "court-3": ["11:00", "17:00", "18:00"],
  "court-4": ["10:00", "11:00", "12:00", "20:00", "21:00", "22:00"],
};

const STEPS = [
  { id: 1, label: "Court", icon: Trophy },
  { id: 2, label: "Date", icon: Calendar },
  { id: 3, label: "Time", icon: Clock },
  { id: 4, label: "Details", icon: User },
];

function formatDate(d: Date) {
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long" });
}

function getDateOptions(): Date[] {
  const dates: Date[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 0; i < 30; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push(d);
  }
  return dates;
}

export default function Booking() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const preSelectedCourt = params.get("court") || "";

  const [step, setStep] = useState(preSelectedCourt ? 2 : 1);
  const [selectedCourt, setSelectedCourt] = useState(preSelectedCourt);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [players, setPlayers] = useState<2 | 4>(4);
  const [confirmed, setConfirmed] = useState(false);

  const court = COURTS.find((c) => c.id === selectedCourt);
  const bookedForCourt = selectedCourt ? BOOKED_SLOTS[selectedCourt] || [] : [];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setConfirmed(true);
  }

  if (confirmed && court && selectedDate) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center px-5 pt-24 pb-16 bg-background">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
            className="max-w-md w-full"
          >
            {/* Success icon */}
            <div className="w-16 h-16 bg-primary flex items-center justify-center mb-8">
              <Check size={32} className="text-black" />
            </div>

            <h2 className="font-heading font-black text-5xl uppercase text-white mb-2">
              You're<br /><span className="text-primary">In.</span>
            </h2>
            <p className="text-white/40 mb-10 text-sm">Your court is reserved. See you on the court!</p>

            <div className="glass border border-white/5 p-6 space-y-4 mb-6">
              {[
                { label: "Court", value: `${court.name} — ${court.type}` },
                { label: "Date", value: formatDate(selectedDate) },
                { label: "Time", value: `${selectedTime} – ${String(Number(selectedTime.split(":")[0]) + 1).padStart(2, "0")}:00` },
                { label: "Players", value: String(players) },
                { label: "Name", value: name },
              ].map((row) => (
                <div key={row.label} className="flex justify-between text-sm">
                  <span className="text-white/40 uppercase tracking-wider text-xs">{row.label}</span>
                  <span className="font-semibold text-white">{row.value}</span>
                </div>
              ))}
              <div className="border-t border-white/5 pt-4 flex justify-between">
                <span className="text-white/40 uppercase tracking-wider text-xs">Total</span>
                <span className="font-heading font-black text-2xl text-primary">{court.price} SAR</span>
              </div>
            </div>

            <button
              onClick={() => {
                setConfirmed(false);
                setStep(1);
                setSelectedCourt("");
                setSelectedDate(null);
                setSelectedTime("");
                setName("");
                setPhone("");
                setPlayers(4);
              }}
              className="w-full bg-primary text-black hover:bg-white px-8 py-4 font-heading font-bold uppercase tracking-widest text-sm transition-all duration-200"
              data-testid="button-book-another"
            >
              Book Another Court
            </button>
          </motion.div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Header — dark */}
      <section className="pt-32 pb-12 bg-background px-5 md:px-8 border-b border-white/5">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-4">Reserve Your Slot</p>
          <h1 className="font-heading font-black text-[clamp(2.5rem,7vw,5rem)] uppercase leading-[0.9] text-white">
            Book a<br /><span className="text-primary">Court.</span>
          </h1>
        </div>
      </section>

      <section className="bg-background py-12 px-5 md:px-8 min-h-screen">
        <div className="max-w-4xl mx-auto">
          {/* Step indicator */}
          <div className="flex items-center mb-12 relative">
            <div className="absolute top-4 left-0 right-0 h-px bg-white/5 z-0" />
            <div className="flex justify-between w-full relative z-10">
              {STEPS.map((s) => {
                const Icon = s.icon;
                const isActive = s.id === step;
                const isDone = s.id < step;
                return (
                  <div key={s.id} className="flex flex-col items-center gap-2">
                    <div className={cn(
                      "w-8 h-8 flex items-center justify-center border transition-all duration-300 text-xs",
                      isActive ? "bg-primary border-primary text-black" :
                      isDone ? "bg-primary/10 border-primary/30 text-primary" :
                      "bg-background border-white/10 text-white/30"
                    )}>
                      {isDone ? <Check size={14} /> : <Icon size={14} />}
                    </div>
                    <span className={cn(
                      "text-xs font-bold uppercase tracking-widest hidden sm:block",
                      isActive ? "text-primary" : isDone ? "text-white/40" : "text-white/20"
                    )}>{s.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {/* Step 1: Court */}
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                <h2 className="font-heading font-bold text-2xl uppercase tracking-wide text-white mb-6">Choose a Court</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {COURTS.map((c) => (
                    <button
                      key={c.id}
                      data-testid={`button-court-${c.id}`}
                      onClick={() => { setSelectedCourt(c.id); setStep(2); }}
                      className={cn(
                        "glass border text-left p-6 transition-all duration-200 group hover:border-primary/40",
                        selectedCourt === c.id ? "border-primary/60" : "border-white/5"
                      )}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 px-2 py-0.5">{c.tag}</span>
                        <span className="font-heading font-black text-xl text-primary">{c.price} <span className="text-xs text-white/30 font-normal">SAR/hr</span></span>
                      </div>
                      <h3 className="font-heading font-bold uppercase text-white text-xl mb-0.5">{c.name}</h3>
                      <p className="text-white/30 text-xs uppercase tracking-wider">{c.type}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Date */}
            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                <h2 className="font-heading font-bold text-2xl uppercase tracking-wide text-white mb-6">Pick a Date</h2>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mb-8">
                  {getDateOptions().slice(0, 15).map((d, i) => {
                    const isSelected = selectedDate?.toDateString() === d.toDateString();
                    return (
                      <button
                        key={i}
                        data-testid={`button-date-${i}`}
                        onClick={() => setSelectedDate(d)}
                        className={cn(
                          "py-4 text-center border transition-all duration-200",
                          isSelected ? "bg-primary border-primary text-black" : "glass border-white/5 hover:border-primary/30 text-white"
                        )}
                      >
                        <div className="text-xs uppercase font-bold opacity-60">{d.toLocaleDateString("en-GB", { weekday: "short" })}</div>
                        <div className="text-2xl font-heading font-black leading-tight">{d.getDate()}</div>
                        <div className="text-xs opacity-60">{d.toLocaleDateString("en-GB", { month: "short" })}</div>
                      </button>
                    );
                  })}
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="border border-white/10 text-white/40 hover:text-white hover:border-white/30 px-6 py-3 text-xs font-bold uppercase tracking-widest transition-all">Back</button>
                  <button onClick={() => selectedDate && setStep(3)} disabled={!selectedDate} data-testid="button-next-date"
                    className="bg-primary text-black hover:bg-white px-8 py-3 text-xs font-heading font-bold uppercase tracking-widest transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2">
                    Next <ChevronRight size={14} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Time */}
            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                <div className="flex items-start justify-between mb-6">
                  <h2 className="font-heading font-bold text-2xl uppercase tracking-wide text-white">Pick a Time</h2>
                  {selectedDate && <span className="text-white/30 text-xs uppercase tracking-wider">{formatDate(selectedDate)}</span>}
                </div>
                <div className="flex gap-4 text-xs text-white/30 mb-5 uppercase tracking-widest">
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 border border-white/10 inline-block" /> Available</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-primary inline-block" /> Selected</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-white/5 inline-block" /> Booked</span>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mb-8">
                  {TIME_SLOTS.map((slot) => {
                    const isBooked = bookedForCourt.includes(slot);
                    const isSelected = selectedTime === slot;
                    return (
                      <button
                        key={slot}
                        data-testid={`button-slot-${slot}`}
                        disabled={isBooked}
                        onClick={() => !isBooked && setSelectedTime(slot)}
                        className={cn(
                          "py-3 text-center text-xs font-heading font-bold uppercase tracking-wider border transition-all duration-150",
                          isBooked ? "bg-white/3 border-white/3 text-white/15 cursor-not-allowed line-through" :
                          isSelected ? "bg-primary border-primary text-black" :
                          "glass border-white/5 hover:border-primary/40 text-white"
                        )}
                      >{slot}</button>
                    );
                  })}
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(2)} className="border border-white/10 text-white/40 hover:text-white hover:border-white/30 px-6 py-3 text-xs font-bold uppercase tracking-widest transition-all">Back</button>
                  <button onClick={() => selectedTime && setStep(4)} disabled={!selectedTime} data-testid="button-next-time"
                    className="bg-primary text-black hover:bg-white px-8 py-3 text-xs font-heading font-bold uppercase tracking-widest transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2">
                    Next <ChevronRight size={14} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 4: Details */}
            {step === 4 && (
              <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                <h2 className="font-heading font-bold text-2xl uppercase tracking-wide text-white mb-6">Your Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                  <form onSubmit={handleSubmit} className="md:col-span-3 space-y-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-white/30 mb-2" htmlFor="input-name">Full Name</label>
                      <input id="input-name" data-testid="input-name" type="text" required value={name} onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full bg-transparent border border-white/10 focus:border-primary px-4 py-3 text-white placeholder:text-white/20 outline-none transition-colors text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-white/30 mb-2" htmlFor="input-phone">Phone</label>
                      <input id="input-phone" data-testid="input-phone" type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)}
                        placeholder="+966 5XX XXX XXXX"
                        className="w-full bg-transparent border border-white/10 focus:border-primary px-4 py-3 text-white placeholder:text-white/20 outline-none transition-colors text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-white/30 mb-3">Players</label>
                      <div className="flex gap-3">
                        {([2, 4] as const).map((n) => (
                          <button key={n} type="button" data-testid={`button-players-${n}`} onClick={() => setPlayers(n)}
                            className={cn(
                              "flex-1 py-3 border font-heading font-bold text-lg transition-all duration-200",
                              players === n ? "bg-primary border-primary text-black" : "glass border-white/10 text-white hover:border-primary/40"
                            )}>{n}</button>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-3 pt-2">
                      <button type="button" onClick={() => setStep(3)} className="border border-white/10 text-white/40 hover:text-white hover:border-white/30 px-6 py-3 text-xs font-bold uppercase tracking-widest transition-all">Back</button>
                      <button type="submit" data-testid="button-confirm-booking"
                        className="flex-1 bg-primary text-black hover:bg-white px-8 py-4 font-heading font-bold uppercase tracking-widest text-sm transition-all duration-200">
                        Confirm Booking
                      </button>
                    </div>
                  </form>

                  {/* Summary */}
                  {court && selectedDate && (
                    <div className="md:col-span-2 glass border border-white/5 p-6 h-fit">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-white/30 mb-5">Summary</h3>
                      <div className="space-y-3">
                        {[
                          { l: "Court", v: court.name },
                          { l: "Type", v: court.type },
                          { l: "Date", v: formatDate(selectedDate) },
                          { l: "Time", v: selectedTime ? `${selectedTime} – ${String(Number(selectedTime.split(":")[0]) + 1).padStart(2, "0")}:00` : "—" },
                        ].map((row) => (
                          <div key={row.l} className="flex justify-between text-sm">
                            <span className="text-white/30 uppercase tracking-wider text-xs">{row.l}</span>
                            <span className="text-white font-medium text-xs">{row.v}</span>
                          </div>
                        ))}
                        <div className="border-t border-white/5 pt-3 flex justify-between">
                          <span className="text-white/30 uppercase tracking-wider text-xs">Total</span>
                          <span className="font-heading font-black text-xl text-primary">{court.price} SAR</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </Layout>
  );
}
