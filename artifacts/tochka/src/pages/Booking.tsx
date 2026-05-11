import { useState } from "react";
import { Layout } from "@/components/Layout";
import { motion, AnimatePresence } from "framer-motion";
import { useSearch } from "wouter";
import { Check, ChevronRight, Calendar, Clock, User, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

const COURTS = [
  { id: "court-1", name: "Court 1", type: "Standard Indoor", price: 80 },
  { id: "court-2", name: "Court 2", type: "Premium Indoor", price: 120 },
  { id: "court-3", name: "Court 3", type: "Outdoor", price: 60 },
  { id: "court-4", name: "Court 4", type: "VIP Indoor", price: 150 },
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
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric" });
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
        <div className="min-h-screen flex items-center justify-center pt-24 pb-16 px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            className="max-w-lg w-full bg-card border border-border p-8 md:p-12 text-center"
          >
            <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center mx-auto mb-6">
              <Check size={40} className="text-primary-foreground" />
            </div>
            <h2 className="text-4xl font-heading font-black uppercase tracking-tight mb-2">
              Booking <span className="text-primary">Confirmed</span>
            </h2>
            <p className="text-muted-foreground mb-8">Your court is reserved. See you on the court!</p>

            <div className="bg-background border border-border p-6 text-left space-y-4 mb-8">
              <div className="flex justify-between">
                <span className="text-muted-foreground text-sm uppercase tracking-wide">Court</span>
                <span className="font-bold">{court.name} — {court.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-sm uppercase tracking-wide">Date</span>
                <span className="font-bold">{formatDate(selectedDate)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-sm uppercase tracking-wide">Time</span>
                <span className="font-bold">{selectedTime} – {String(Number(selectedTime.split(":")[0]) + 1).padStart(2, "0")}:00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-sm uppercase tracking-wide">Players</span>
                <span className="font-bold">{players}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-sm uppercase tracking-wide">Name</span>
                <span className="font-bold">{name}</span>
              </div>
              <div className="flex justify-between border-t border-border pt-4">
                <span className="text-muted-foreground text-sm uppercase tracking-wide">Total</span>
                <span className="font-heading font-bold text-xl text-primary">{court.price} SAR</span>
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
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 font-heading font-bold uppercase tracking-widest transition-all"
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
      <div className="pt-24 pb-12 bg-background border-b border-border/50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-5xl md:text-7xl font-heading font-black uppercase tracking-tight text-white mb-4">
              Book a <span className="text-primary">Court</span>
            </h1>
            <p className="text-lg text-muted-foreground">Reserve your slot in 4 quick steps.</p>
          </motion.div>
        </div>
      </div>

      <div className="py-12 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          {/* Step Indicator */}
          <div className="flex items-center justify-between mb-12 relative">
            <div className="absolute top-5 left-0 right-0 h-px bg-border z-0" />
            {STEPS.map((s) => {
              const Icon = s.icon;
              const isActive = s.id === step;
              const isDone = s.id < step;
              return (
                <div key={s.id} className="flex flex-col items-center gap-2 relative z-10">
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300",
                    isActive ? "bg-primary border-primary text-primary-foreground" :
                    isDone ? "bg-primary/20 border-primary text-primary" :
                    "bg-card border-border text-muted-foreground"
                  )}>
                    {isDone ? <Check size={18} /> : <Icon size={18} />}
                  </div>
                  <span className={cn(
                    "text-xs font-bold uppercase tracking-wider hidden sm:block",
                    isActive ? "text-primary" : isDone ? "text-primary/70" : "text-muted-foreground"
                  )}>{s.label}</span>
                </div>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {/* Step 1: Select Court */}
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                <h2 className="text-2xl font-heading font-bold uppercase tracking-wide mb-6">Select a Court</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {COURTS.map((c) => (
                    <button
                      key={c.id}
                      data-testid={`button-court-${c.id}`}
                      onClick={() => { setSelectedCourt(c.id); setStep(2); }}
                      className={cn(
                        "bg-card border-2 p-6 text-left transition-all duration-300 hover:border-primary",
                        selectedCourt === c.id ? "border-primary" : "border-border"
                      )}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-heading font-bold uppercase">{c.name}</h3>
                        <span className="text-primary font-heading font-bold text-lg">{c.price} SAR/hr</span>
                      </div>
                      <p className="text-secondary text-sm font-semibold uppercase tracking-wider">{c.type}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Select Date */}
            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                <h2 className="text-2xl font-heading font-bold uppercase tracking-wide mb-6">Select a Date</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-8">
                  {getDateOptions().slice(0, 15).map((d, i) => {
                    const isSelected = selectedDate?.toDateString() === d.toDateString();
                    return (
                      <button
                        key={i}
                        data-testid={`button-date-${i}`}
                        onClick={() => setSelectedDate(d)}
                        className={cn(
                          "bg-card border-2 p-4 text-center transition-all duration-200 hover:border-primary",
                          isSelected ? "border-primary bg-primary/10" : "border-border"
                        )}
                      >
                        <div className="text-xs text-muted-foreground uppercase font-semibold mb-1">
                          {d.toLocaleDateString("en-GB", { weekday: "short" })}
                        </div>
                        <div className={cn("text-2xl font-heading font-bold", isSelected ? "text-primary" : "text-foreground")}>
                          {d.getDate()}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {d.toLocaleDateString("en-GB", { month: "short" })}
                        </div>
                      </button>
                    );
                  })}
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setStep(1)} className="border border-border px-6 py-3 font-heading font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground hover:border-foreground transition-all">
                    Back
                  </button>
                  <button
                    onClick={() => selectedDate && setStep(3)}
                    disabled={!selectedDate}
                    data-testid="button-next-date"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 font-heading font-bold uppercase tracking-widest transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    Next <ChevronRight size={18} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Select Time */}
            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                <h2 className="text-2xl font-heading font-bold uppercase tracking-wide mb-2">Select a Time Slot</h2>
                <p className="text-muted-foreground text-sm mb-6">{selectedDate && formatDate(selectedDate)}</p>
                <div className="flex gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-2"><span className="w-4 h-4 bg-card border border-border inline-block" /> Available</span>
                  <span className="flex items-center gap-2"><span className="w-4 h-4 bg-primary inline-block" /> Selected</span>
                  <span className="flex items-center gap-2"><span className="w-4 h-4 bg-border/50 inline-block" /> Booked</span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-8">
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
                          "py-3 text-center font-heading font-bold text-sm uppercase tracking-wider border-2 transition-all duration-200",
                          isBooked ? "bg-border/30 border-border/30 text-muted-foreground/50 cursor-not-allowed line-through" :
                          isSelected ? "bg-primary border-primary text-primary-foreground" :
                          "bg-card border-border hover:border-primary text-foreground"
                        )}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setStep(2)} className="border border-border px-6 py-3 font-heading font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground hover:border-foreground transition-all">
                    Back
                  </button>
                  <button
                    onClick={() => selectedTime && setStep(4)}
                    disabled={!selectedTime}
                    data-testid="button-next-time"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 font-heading font-bold uppercase tracking-widest transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    Next <ChevronRight size={18} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 4: Details + Confirm */}
            {step === 4 && (
              <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                <h2 className="text-2xl font-heading font-bold uppercase tracking-wide mb-6">Your Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2" htmlFor="input-name">Full Name</label>
                      <input
                        id="input-name"
                        data-testid="input-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full bg-card border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2" htmlFor="input-phone">Phone Number</label>
                      <input
                        id="input-phone"
                        data-testid="input-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+966 5XX XXX XXXX"
                        className="w-full bg-card border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Number of Players</label>
                      <div className="flex gap-3">
                        {([2, 4] as const).map((n) => (
                          <button
                            key={n}
                            type="button"
                            data-testid={`button-players-${n}`}
                            onClick={() => setPlayers(n)}
                            className={cn(
                              "flex-1 py-3 border-2 font-heading font-bold text-lg transition-all duration-200",
                              players === n ? "bg-primary border-primary text-primary-foreground" : "bg-card border-border hover:border-primary"
                            )}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-4 pt-2">
                      <button type="button" onClick={() => setStep(3)} className="border border-border px-6 py-3 font-heading font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground hover:border-foreground transition-all">
                        Back
                      </button>
                      <button
                        type="submit"
                        data-testid="button-confirm-booking"
                        className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 font-heading font-bold uppercase tracking-widest transition-all"
                      >
                        Confirm Booking
                      </button>
                    </div>
                  </form>

                  {/* Summary */}
                  {court && selectedDate && (
                    <div className="bg-card border border-border p-6 h-fit">
                      <h3 className="font-heading font-bold uppercase tracking-wide text-sm text-muted-foreground mb-4">Booking Summary</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Court</span>
                          <span className="font-semibold">{court.name}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Type</span>
                          <span className="font-semibold text-secondary">{court.type}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Date</span>
                          <span className="font-semibold">{formatDate(selectedDate)}</span>
                        </div>
                        {selectedTime && (
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Time</span>
                            <span className="font-semibold">{selectedTime} – {String(Number(selectedTime.split(":")[0]) + 1).padStart(2, "0")}:00</span>
                          </div>
                        )}
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Duration</span>
                          <span className="font-semibold">1 hour</span>
                        </div>
                        <div className="border-t border-border pt-3 flex justify-between">
                          <span className="font-bold uppercase tracking-wide">Total</span>
                          <span className="font-heading font-bold text-2xl text-primary">{court.price} SAR</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Layout>
  );
}
