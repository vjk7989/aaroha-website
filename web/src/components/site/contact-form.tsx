"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { buildEnquiryWhatsApp, validateEnquiry } from "@/lib/contact";

const empty = {
  name: "",
  phone: "",
  occasion: "",
  date: "",
  guests: "",
  message: "",
};

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<ReturnType<typeof validateEnquiry>>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof empty) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setValues((v) => ({ ...v, [k]: e.target.value }));

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validateEnquiry(values);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setSent(false);
      return;
    }
    setSent(true);
    window.open(buildEnquiryWhatsApp(values), "_blank", "noopener,noreferrer");
  }

  const err = (k: "name" | "message") =>
    errors[k] && (
      <p id={`${k}-error`} className="mt-1.5 text-sm text-terracotta">
        {errors[k]}
      </p>
    );
  const a11y = (k: "name" | "message") => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div>
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" autoComplete="name" required value={values.name} onChange={set("name")} className="mt-2" {...a11y("name")} />
        {err("name")}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="phone">Phone (optional)</Label>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} className="mt-2" />
        </div>
        <div>
          <Label htmlFor="occasion">Occasion (optional)</Label>
          <Input id="occasion" name="occasion" value={values.occasion} onChange={set("occasion")} className="mt-2" />
        </div>
        <div>
          <Label htmlFor="date">Preferred date (optional)</Label>
          <Input id="date" name="date" value={values.date} onChange={set("date")} className="mt-2" />
        </div>
        <div>
          <Label htmlFor="guests">Guests (optional)</Label>
          <Input id="guests" name="guests" inputMode="numeric" value={values.guests} onChange={set("guests")} className="mt-2" />
        </div>
      </div>
      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" name="message" rows={5} required value={values.message} onChange={set("message")} className="mt-2" {...a11y("message")} />
        {err("message")}
      </div>
      <div className="flex items-center gap-4">
        <Button type="submit" className="h-11 rounded-full bg-gold px-6 text-sm text-olive hover:bg-gold/90">
          Send on WhatsApp <ArrowUpRight />
        </Button>
        {sent && (
          <p role="status" className="text-sm text-olive/70">
            Opening WhatsApp…
          </p>
        )}
      </div>
    </form>
  );
}
