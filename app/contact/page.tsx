"use client";

import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk about your brand"
        subtitle="Tell us a little about what you're building. We'll get back within one business day."
      />
      <Section>
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 card">
            {sent ? (
              <div className="text-center py-12">
                <CheckCircle2 className="mx-auto text-hive-600" size={42} />
                <h3 className="mt-4 text-xl font-semibold text-hive-950">
                  Thanks — we got it.
                </h3>
                <p className="mt-2 text-hive-900/70">
                  A VibrantHive team member will reach out shortly.
                </p>
              </div>
            ) : (
              <form
                className="grid grid-cols-1 md:grid-cols-2 gap-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <Field label="First name" name="first" />
                <Field label="Last name" name="last" />
                <Field label="Work email" type="email" name="email" required />
                <Field label="Company" name="company" />
                <Field label="Role" name="role" />
                <Field label="Industry" name="industry" />
                <div className="md:col-span-2">
                  <label className="text-sm font-medium text-hive-900">
                    How can we help?
                  </label>
                  <textarea
                    rows={5}
                    name="message"
                    className="mt-2 w-full rounded-xl border border-hive-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-hive-400"
                  />
                </div>
                <div className="md:col-span-2">
                  <button type="submit" className="btn-primary w-full md:w-auto">
                    Send message
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="space-y-5">
            <InfoCard icon={Mail} title="Email" value="hello@vibranthive.com" />
            <InfoCard icon={Phone} title="Phone" value="+1 (555) 010-2024" />
            <InfoCard
              icon={MapPin}
              title="Office"
              value="Global, with hubs in NYC & Bangalore"
            />
          </div>
        </div>
      </Section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-sm font-medium text-hive-900">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        className="mt-2 w-full rounded-xl border border-hive-200 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-hive-400"
      />
    </div>
  );
}

function InfoCard({
  icon: Icon,
  title,
  value,
}: {
  icon: any;
  title: string;
  value: string;
}) {
  return (
    <div className="card flex items-start gap-4">
      <div className="h-11 w-11 rounded-xl bg-hive-50 text-hive-700 flex items-center justify-center">
        <Icon size={20} />
      </div>
      <div>
        <p className="text-sm font-semibold text-hive-950">{title}</p>
        <p className="text-sm text-hive-900/70">{value}</p>
      </div>
    </div>
  );
}
