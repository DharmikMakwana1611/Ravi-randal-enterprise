"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Send, CheckCircle2 } from "lucide-react";
import { products } from "@/data/products";

const initialState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  city: "",
  machine: "",
  capacity: "",
  message: "",
};

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!values.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!/^[0-9+\-\s()]{7,15}$/.test(values.phone)) {
    errors.phone = "Enter a valid phone number.";
  }
  if (!values.message.trim()) errors.message = "Tell us briefly about your requirement.";
  return errors;
}

const fieldClasses =
  "w-full border border-border bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-accent";

const emailJsConfig = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
};

export default function ContactForm() {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (
      !emailJsConfig.serviceId ||
      !emailJsConfig.templateId ||
      !emailJsConfig.publicKey
    ) {
      setStatus("error");
      setSubmitError(
        "Email service is not configured yet. Please add the EmailJS environment values."
      );
      return;
    }

    setStatus("submitting");
    setSubmitError("");

    try {
      await emailjs.send(
        emailJsConfig.serviceId,
        emailJsConfig.templateId,
        {
          from_name: values.name,
          company: values.company,
          from_email: values.email,
          phone: values.phone,
          city: values.city,
          machine: values.machine,
          capacity: values.capacity,
          message: values.message,
          reply_to: values.email,
        },
        {
          publicKey: emailJsConfig.publicKey,
        }
      );

      setStatus("success");
      setValues(initialState);
    } catch (error) {
      setStatus("error");
      setSubmitError(
        error?.text ||
          "Something went wrong while sending your enquiry. Please try again."
      );
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-start gap-3 border border-accent/30 bg-accent/5 p-8">
        <CheckCircle2 className="size-6 text-accent" aria-hidden="true" />
        <h3 className="text-lg font-semibold text-primary">
          Request received
        </h3>
        <p className="text-sm leading-relaxed text-muted">
          Thank you — our team will review your requirement and get back to
          you shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-2 text-sm font-semibold text-accent underline underline-offset-4"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted">
            Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={values.name}
            onChange={handleChange}
            className={fieldClasses}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name ? (
            <p id="name-error" className="mt-1.5 text-xs text-red-600">{errors.name}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="company" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted">
            Company Name
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={values.company}
            onChange={handleChange}
            className={fieldClasses}
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            className={fieldClasses}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email ? (
            <p id="email-error" className="mt-1.5 text-xs text-red-600">{errors.email}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted">
            Phone *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={handleChange}
            className={fieldClasses}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone ? (
            <p id="phone-error" className="mt-1.5 text-xs text-red-600">{errors.phone}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="city" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted">
            City
          </label>
          <input
            id="city"
            name="city"
            type="text"
            value={values.city}
            onChange={handleChange}
            className={fieldClasses}
          />
        </div>

        <div>
          <label htmlFor="machine" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted">
            Machine Required
          </label>
          <select
            id="machine"
            name="machine"
            value={values.machine}
            onChange={handleChange}
            className={fieldClasses}
          >
            <option value="">Select a machine</option>
            {products.map((p) => (
              <option key={p.slug} value={p.name}>{p.name}</option>
            ))}
            <option value="Not sure / need guidance">Not sure / need guidance</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="capacity" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted">
            Required Capacity
          </label>
          <input
            id="capacity"
            name="capacity"
            type="text"
            placeholder="e.g. 20 Tonnes"
            value={values.capacity}
            onChange={handleChange}
            className={fieldClasses}
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={values.message}
          onChange={handleChange}
          className={fieldClasses}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-xs text-red-600">{errors.message}</p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center justify-center gap-2 bg-accent px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-accent-dark disabled:opacity-60"
      >
        {status === "submitting" ? "Submitting..." : "Request a Quote"}
        <Send className="size-4" aria-hidden="true" />
      </button>

      {status === "error" && submitError ? (
        <p className="text-sm font-medium text-red-600">{submitError}</p>
      ) : null}
    </form>
  );
}
