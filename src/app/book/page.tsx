"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { services, stylists, salonInfo } from "@/lib/salon-data";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Calendar } from "@/components/ui/calendar";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  CalendarDays,
  User,
  Sparkles,
  Phone,
  Mail,
  CalendarHeart,
  ShieldCheck,
  PartyPopper,
} from "lucide-react";

const TIME_SLOTS = [
  "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
  "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
  "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
  "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
];

const STEPS = ["Service", "Details", "Confirm"] as const;

const contactMethods = [
  { v: "Phone", label: "Phone", icon: Phone },
  { v: "WhatsApp", label: "WhatsApp", icon: Phone },
  { v: "Email", label: "Email", icon: Mail },
] as const;

export default function BookPage() {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const [serviceSlug, setServiceSlug] = useState("");
  const [stylistSlug, setStylistSlug] = useState("");
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [time, setTime] = useState("");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [branch, setBranch] = useState("Hayes Valley");
  const [specialRequests, setSpecialRequests] = useState("");
  const [contactMethod, setContactMethod] = useState("Phone");

  const [bookingRef] = useState(
    () => `LUM-${Math.floor(100000 + Math.random() * 900000)}`
  );

  const selectedService = useMemo(
    () => services.find((s) => s.slug === serviceSlug),
    [serviceSlug]
  );
  const selectedStylist = useMemo(
    () => stylists.find((s) => s.slug === stylistSlug),
    [stylistSlug]
  );

  const canContinueStep0 = !!serviceSlug && !!stylistSlug && !!date && !!time;
  const canContinueStep1 = name.trim().length > 1 && phone.trim().length >= 10;

  const submit = async () => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          service: selectedService?.name,
          serviceSlug,
          stylist: selectedStylist?.name,
          stylistSlug,
          date: date ? format(date, "yyyy-MM-dd") : "",
          time,
          branch,
          specialRequests,
          contactMethod,
        }),
      });
      const data = await res.json();
      if (data.ok) {
        setDone(true);
        toast.success("Appointment booked!", {
          description: `See you on ${date ? format(date, "MMM d") : ""} at ${time}.`,
        });
        if (typeof window !== "undefined") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      } else {
        toast.error("Could not book", {
          description: data.error || "Please try again.",
        });
      }
    } catch {
      toast.error("Network error", {
        description: "Please check your connection and try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col bg-blush">
      {/* LIGHT HERO */}
      <section className="bg-blush text-center py-6 md:py-10 lg:py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Badge
              variant="secondary"
              className="rounded-full bg-background/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary shadow-sm"
            >
              Booking
            </Badge>
            <h1 className="mt-4 font-serif font-semibold tracking-tight text-foreground text-lg md:text-xl lg:text-2xl">
              Book your appointment
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-pretty text-base text-muted-foreground sm:text-lg leading-snug md:leading-relaxed">
              Choose your service, stylist and time. Takes under two minutes.
            </p>
          </Reveal>
        </div>
      </section>

      {/* MAIN BOOKING CARD */}
      <section className="bg-blush pb-16 sm:pb-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="relative z-10 -mt-4 rounded-3xl border border-border/70 bg-background shadow-xl p-4 md:p-5 lg:p-6">
            {/* STEP INDICATOR */}
            {!done && (
              <div className="mb-7 flex items-center gap-2">
                {STEPS.map((label, i) => (
                  <div key={label} className="flex flex-1 items-center gap-2">
                    <div className="flex items-center gap-2">
                      <div
                        className={cn(
                          "flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-colors",
                          i < step && "bg-primary text-primary-foreground",
                          i === step &&
                            "bg-primary text-primary-foreground ring-4 ring-primary/15",
                          i > step && "bg-secondary text-muted-foreground"
                        )}
                      >
                        {i < step ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          i + 1
                        )}
                      </div>
                      <span
                        className={cn(
                          "hidden text-xs font-medium sm:inline",
                          i === step ? "text-foreground" : "text-muted-foreground"
                        )}
                      >
                        {label}
                      </span>
                    </div>
                    {i < STEPS.length - 1 && (
                      <div
                        className={cn(
                          "h-px flex-1",
                          i < step ? "bg-primary" : "bg-border"
                        )}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* DONE STATE */}
            {done ? (
              <div className="flex flex-col items-center py-6 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <PartyPopper className="h-9 w-9" />
                </span>
                <h3 className="mt-5 font-serif font-semibold text-foreground text-lg md:text-xl lg:text-2xl">
                  You&apos;re all set, {name.split(" ")[0] || "friend"}!
                </h3>
                <p className="mx-auto mt-2 max-w-md text-pretty text-sm text-muted-foreground leading-snug md:leading-relaxed">
                  Your appointment for{" "}
                  <span className="font-semibold text-foreground">
                    {selectedService?.name}
                  </span>{" "}
                  with{" "}
                  <span className="font-semibold text-foreground">
                    {selectedStylist?.name}
                  </span>{" "}
                  on{" "}
                  <span className="font-semibold text-foreground">
                    {date ? format(date, "EEEE, MMM d") : ""}
                  </span>{" "}
                  at{" "}
                  <span className="font-semibold text-foreground">{time}</span>{" "}
                  is confirmed.
                </p>

                <div className="mx-auto mt-6 w-full max-w-sm rounded-2xl border border-border/70 bg-secondary/50 p-4 text-left text-sm">
                  <div className="flex items-center justify-between border-b border-border/60 py-2">
                    <span className="text-muted-foreground">Booking ref</span>
                    <span className="font-mono font-semibold">{bookingRef}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-border/60 py-2">
                    <span className="text-muted-foreground">Branch</span>
                    <span className="font-medium">{branch}, San Francisco</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-muted-foreground">Contact</span>
                    <span className="font-medium">
                      {contactMethod === "Email" ? email || phone : phone}
                    </span>
                  </div>
                </div>

                <p className="mt-4 max-w-md text-xs text-muted-foreground">
                  We&apos;ll send a confirmation message shortly and a reminder
                  two hours before your appointment. Need to reschedule? Call us
                  at {salonInfo.phone}.
                </p>

                <Button
                  asChild
                  className="mt-6 rounded-full bg-primary px-8 text-sm transition-colors hover:bg-primary/90"
                >
                  <Link href="/">Done</Link>
                </Button>
              </div>
            ) : (
              <>
                {/* STEP 0 — SERVICE */}
                {step === 0 && (
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-1.5 text-sm font-medium">
                        <Sparkles className="h-3.5 w-3.5 text-primary" /> Service
                      </Label>
                      <Select value={serviceSlug} onValueChange={setServiceSlug}>
                        <SelectTrigger className="h-12 w-full rounded-xl">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent className="max-h-72">
                          {services.map((s) => (
                            <SelectItem key={s.slug} value={s.slug}>
                              <span className="flex w-full items-center justify-between gap-2">
                                <span>{s.name}</span>
                                <span className="text-xs text-muted-foreground">
                                  from ${s.startingPrice}
                                </span>
                              </span>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {selectedService && (
                        <p className="rounded-lg bg-secondary/60 px-3 py-2 text-xs text-muted-foreground">
                          {selectedService.shortDescription} ·{" "}
                          {selectedService.duration} · from $
                          {selectedService.startingPrice}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label className="flex items-center gap-1.5 text-sm font-medium">
                        <User className="h-3.5 w-3.5 text-primary" /> Preferred
                        Stylist
                      </Label>
                      <Select value={stylistSlug} onValueChange={setStylistSlug}>
                        <SelectTrigger className="h-12 w-full rounded-xl">
                          <SelectValue placeholder="Choose a stylist" />
                        </SelectTrigger>
                        <SelectContent>
                          {stylists.map((s) => (
                            <SelectItem key={s.slug} value={s.slug}>
                              <span className="flex w-full items-center justify-between gap-2">
                                <span>
                                  {s.name} · {s.position}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  ★ {s.rating}
                                </span>
                              </span>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label className="flex items-center gap-1.5 text-sm font-medium">
                          <CalendarDays className="h-3.5 w-3.5 text-primary" />{" "}
                          Date
                        </Label>
                        <div className="rounded-xl border border-border/70 p-2">
                          <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            disabled={(d) =>
                              d < new Date(new Date().setHours(0, 0, 0, 0))
                            }
                            className="mx-auto"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="flex items-center gap-1.5 text-sm font-medium">
                          <Clock className="h-3.5 w-3.5 text-primary" /> Time
                        </Label>
                        <div className="grid max-h-[280px] grid-cols-2 gap-1.5 overflow-y-auto scroll-elegant rounded-xl border border-border/70 p-2 sm:grid-cols-3">
                          {TIME_SLOTS.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setTime(slot)}
                              className={cn(
                                "rounded-lg px-2 py-2 text-xs font-medium transition-colors",
                                time === slot
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-secondary/60 text-foreground/80 hover:bg-secondary"
                              )}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 1 — DETAILS */}
                {step === 1 && (
                  <div className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label
                          htmlFor="bk-name"
                          className="text-sm font-medium"
                        >
                          Full name *
                        </Label>
                        <Input
                          id="bk-name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="h-11 rounded-xl"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label
                          htmlFor="bk-phone"
                          className="text-sm font-medium"
                        >
                          Phone *
                        </Label>
                        <Input
                          id="bk-phone"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+1 (415) 555-0142"
                          className="h-11 rounded-xl"
                        />
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label
                          htmlFor="bk-email"
                          className="text-sm font-medium"
                        >
                          Email
                        </Label>
                        <Input
                          id="bk-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@email.com"
                          className="h-11 rounded-xl"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm font-medium">Branch</Label>
                        <Select value={branch} onValueChange={setBranch}>
                          <SelectTrigger className="h-11 w-full rounded-xl">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Hayes Valley">
                              Hayes Valley, San Francisco
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium">
                        Preferred contact method
                      </Label>
                      <RadioGroup
                        value={contactMethod}
                        onValueChange={setContactMethod}
                        className="grid grid-cols-1 sm:grid-cols-3 gap-2"
                      >
                        {contactMethods.map((opt) => (
                          <Label
                            key={opt.v}
                            htmlFor={`cm-${opt.v}`}
                            className={cn(
                              "flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-medium transition-colors",
                              contactMethod === opt.v
                                ? "border-primary bg-primary/5 text-primary"
                                : "border-border hover:bg-secondary"
                            )}
                          >
                            <RadioGroupItem
                              id={`cm-${opt.v}`}
                              value={opt.v}
                              className="sr-only"
                            />
                            {opt.label}
                          </Label>
                        ))}
                      </RadioGroup>
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="bk-notes"
                        className="text-sm font-medium"
                      >
                        Special requests (optional)
                      </Label>
                      <Textarea
                        id="bk-notes"
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        placeholder="Allergies, accessibility needs, reference looks, etc."
                        className="min-h-[100px] rounded-xl"
                      />
                    </div>
                  </div>
                )}

                {/* STEP 2 — CONFIRM */}
                {step === 2 && (
                  <div className="space-y-4">
                    <div className="rounded-2xl border border-border/70 bg-secondary/40 p-3 md:p-4 lg:p-5">
                      <h4 className="font-serif text-lg font-semibold">
                        Review your booking
                      </h4>
                      <dl className="mt-3 divide-y divide-border/60 text-sm">
                        <div className="flex justify-between gap-4 py-2.5">
                          <dt className="text-muted-foreground">Service</dt>
                          <dd className="text-right font-medium">
                            {selectedService?.name}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4 py-2.5">
                          <dt className="text-muted-foreground">Stylist</dt>
                          <dd className="text-right font-medium">
                            {selectedStylist?.name}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4 py-2.5">
                          <dt className="text-muted-foreground">
                            Date &amp; time
                          </dt>
                          <dd className="text-right font-medium">
                            {date
                              ? format(date, "EEE, MMM d, yyyy")
                              : ""}{" "}
                            · {time}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4 py-2.5">
                          <dt className="text-muted-foreground">Branch</dt>
                          <dd className="text-right font-medium">
                            {branch}, San Francisco
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4 py-2.5">
                          <dt className="text-muted-foreground">Name</dt>
                          <dd className="text-right font-medium">{name}</dd>
                        </div>
                        <div className="flex justify-between gap-4 py-2.5">
                          <dt className="text-muted-foreground">Phone</dt>
                          <dd className="text-right font-medium">{phone}</dd>
                        </div>
                        {email && (
                          <div className="flex justify-between gap-4 py-2.5">
                            <dt className="text-muted-foreground">Email</dt>
                            <dd className="text-right font-medium">{email}</dd>
                          </div>
                        )}
                        <div className="flex justify-between gap-4 py-2.5">
                          <dt className="text-muted-foreground">Contact via</dt>
                          <dd className="text-right font-medium">
                            {contactMethod}
                          </dd>
                        </div>
                        {specialRequests && (
                          <div className="flex flex-col gap-1 py-2.5">
                            <dt className="text-muted-foreground">
                              Special requests
                            </dt>
                            <dd className="text-pretty">{specialRequests}</dd>
                          </div>
                        )}
                      </dl>
                      <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-3">
                        <span className="text-sm text-muted-foreground">
                          Starting price
                        </span>
                        <span className="font-serif text-xl font-semibold text-primary">
                          ${selectedService?.startingPrice}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      By confirming, you agree to our cancellation policy (4
                      hours&apos; notice). We&apos;ll send a confirmation
                      message shortly.
                    </p>
                  </div>
                )}

                {/* FOOTER NAV */}
                <div className="mt-7 flex items-center justify-between gap-3 border-t border-border/60 pt-4">
                  <Button
                    variant="ghost"
                    onClick={() =>
                      step === 0
                        ? (window.location.href = "/")
                        : setStep((s) => s - 1)
                    }
                    className="rounded-full"
                  >
                    <ChevronLeft className="mr-1 h-4 w-4" />
                    {step === 0 ? "Cancel" : "Back"}
                  </Button>
                  {step < 2 ? (
                    <Button
                      onClick={() => setStep((s) => s + 1)}
                      disabled={
                        step === 0 ? !canContinueStep0 : !canContinueStep1
                      }
                      className="rounded-full bg-primary px-6"
                    >
                      Continue
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                  ) : (
                    <Button
                      onClick={submit}
                      disabled={submitting}
                      className="rounded-full bg-primary px-6"
                    >
                      {submitting ? "Confirming…" : "Confirm Booking"}
                      {!submitting && (
                        <CalendarHeart className="ml-1.5 h-4 w-4" />
                      )}
                    </Button>
                  )}
                </div>
              </>
            )}
          </div>

          {/* TRUST STRIP */}
          {!done && (
            <Reveal delay={80}>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <Card className="border-border/70 py-4 shadow-sm">
                  <CardContent className="flex items-center gap-3 p-0 px-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <ShieldCheck className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        Free cancellation
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Up to 4 hours before your slot
                      </p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-border/70 py-4 shadow-sm">
                  <CardContent className="flex items-center gap-3 p-0 px-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        2-minute booking
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Instant confirmation, no waiting
                      </p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-border/70 py-4 shadow-sm">
                  <CardContent className="flex items-center gap-3 p-0 px-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        Need help?
                      </p>
                      <a
                        href={`tel:${salonInfo.phoneRaw}`}
                        className="text-xs text-primary hover:underline"
                      >
                        Call {salonInfo.phone}
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </div>
  );
}
