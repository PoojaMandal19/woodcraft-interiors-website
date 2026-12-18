import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import Reveal from "./Reveal.jsx";
import { whatsappUrl } from "../data/siteData.js";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  service: "",
  details: "",
};

export default function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const submitForm = async (event) => {
    event.preventDefault();

    setIsSubmitting(true);
    setStatus("Submitting your enquiry...");

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/enquiries",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit enquiry");
      }

      const message = [
        "Hello WoodCraft Interiors, I would like a free quote.",
        `Name: ${form.name}`,
        `Phone: ${form.phone}`,
        `Email: ${form.email}`,
        `Service: ${form.service}`,
        `Project details: ${form.details}`,
      ].join("\n");

      window.open(
        whatsappUrl(message),
        "_blank",
        "noopener,noreferrer"
      );

      setStatus(
        "Enquiry saved successfully! WhatsApp is ready to send."
      );

      setForm(initialForm);
    } catch (error) {
      console.error("Enquiry submission error:", error);

      setStatus(
        "Something went wrong. Please make sure the backend is running."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className="contact-section section-paper"
      id="contact"
      data-testid="contact-section"
    >
      <div className="container contact-grid">

        {/* LEFT SIDE */}
        <div className="contact-copy">
          <Reveal delay={60}>
            <span className="eyebrow eyebrow-dark">
              <span className="eyebrow-line" />
              Let’s make something lasting
            </span>

            <h2 className="section-title dark-title">
              Tell us what you’re <em>imagining.</em>
            </h2>

            <p className="lead-copy dark-copy">
              A few details are all we need to begin. Share your idea
              and we’ll take it from there.
            </p>
          </Reveal>

          <Reveal className="contact-details" delay={160}>

            <ContactDetail
              icon={Phone}
              label="Phone"
              value="+91 98765 43210"
              href="tel:+919876543210"
              testId="contact-phone-link"
            />

            <ContactDetail
              icon={Phone}
              label="WhatsApp"
              value="+91 98765 43210"
              href={whatsappUrl(
                "Hello WoodCraft Interiors, I have a project enquiry."
              )}
              testId="contact-whatsapp-link"
              external
            />

            <ContactDetail
              icon={Mail}
              label="Email"
              value="hello@woodcraftinteriors.com"
              href="mailto:hello@woodcraftinteriors.com"
              testId="contact-email-link"
            />

            <ContactDetail
              icon={MapPin}
              label="Studio"
              value="Bengaluru, Karnataka"
              testId="contact-location"
            />

            <ContactDetail
              icon={Clock3}
              label="Working hours"
              value="Mon–Sat · 09:00–18:00"
              testId="contact-hours"
            />

          </Reveal>
        </div>

        {/* RIGHT SIDE — FORM */}
        <Reveal className="quote-panel" delay={100}>

          <div className="quote-panel-head">
            <span className="eyebrow eyebrow-dark">
              Project brief / 01
            </span>

            <span>5 min</span>
          </div>

          <form
            className="quote-form"
            onSubmit={submitForm}
            data-testid="quote-form"
          >

            {/* NAME + PHONE */}
            <div className="form-row">

              <Field
                label="Name"
                name="name"
                placeholder="Your name"
                value={form.name}
                onChange={updateField}
                required
                testId="quote-name-input"
              />

              <Field
                label="Phone number"
                name="phone"
                type="tel"
                placeholder="+91 00000 00000"
                value={form.phone}
                onChange={updateField}
                required
                testId="quote-phone-input"
              />

            </div>

            {/* EMAIL */}
            <Field
              label="Email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={updateField}
              required
              testId="quote-email-input"
            />

            {/* SERVICE */}
            <label
              className="field-label"
              htmlFor="quote-service"
            >
              Service required

              <select
                id="quote-service"
                name="service"
                value={form.service}
                onChange={updateField}
                required
                data-testid="quote-service-select"
              >
                <option value="" disabled>
                  Select a service
                </option>

                <option value="Custom Furniture">
                  Custom Furniture
                </option>

                <option value="Modular Kitchen">
                  Modular Kitchen
                </option>

                <option value="Wardrobes">
                  Wardrobes
                </option>

                <option value="Interior Woodwork">
                  Interior Woodwork
                </option>

                <option value="Repair & Renovation">
                  Repair & Renovation
                </option>
              </select>
            </label>

            {/* DETAILS */}
            <label
              className="field-label"
              htmlFor="quote-details"
            >
              Project details

              <textarea
                id="quote-details"
                name="details"
                rows="5"
                placeholder="Tell us about the room, dimensions or idea..."
                value={form.details}
                onChange={updateField}
                required
                data-testid="quote-details-input"
              />
            </label>

            {/* SUBMIT */}
            <button
              className="button button-dark form-submit"
              type="submit"
              disabled={isSubmitting}
              data-testid="quote-submit-button"
            >
              {isSubmitting
                ? "Submitting..."
                : "Continue to WhatsApp"}

              {!isSubmitting && (
                <ArrowUpRight
                  size={17}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              )}
            </button>

            {/* STATUS */}
            {status && (
              <p
                className="form-status"
                role="status"
                data-testid="quote-status"
              >
                {status}
              </p>
            )}

            <p className="form-note">
              By continuing, WhatsApp will open with your brief
              pre-filled. You’ll press send when ready.
            </p>

          </form>
        </Reveal>
      </div>

      {/* MAP */}
      <div className="container map-wrap">

        <Reveal
          className="map-placeholder"
          delay={80}
          data-testid="map-placeholder"
        >

          <div
            className="map-art"
            aria-hidden="true"
          >
            <span />
            <span />
            <span />
            <span />
            <i />
          </div>

          <div className="map-copy">

            <span className="eyebrow eyebrow-dark">
              Studio location
            </span>

            <strong>
              Bengaluru / Karnataka
            </strong>

            <small>
              Map view placeholder · visit by appointment
            </small>

          </div>

          <a
            href="https://maps.google.com/?q=Bengaluru"
            target="_blank"
            rel="noreferrer"
            className="map-link"
            data-testid="map-directions-link"
          >
            Open in Maps

            <ArrowUpRight
              size={15}
              aria-hidden="true"
            />
          </a>

        </Reveal>
      </div>
    </section>
  );
}


/* =====================================================
   FIELD COMPONENT
===================================================== */

function Field({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  required,
  testId,
}) {
  return (
    <label
      className="field-label"
      htmlFor={`quote-${name}`}
    >
      {label}

      <input
        id={`quote-${name}`}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        data-testid={testId}
      />
    </label>
  );
}


/* =====================================================
   CONTACT DETAIL COMPONENT
===================================================== */

function ContactDetail({
  icon: Icon,
  label,
  value,
  href,
  testId,
  external,
}) {
  const content = (
    <>
      <span className="contact-detail-icon">
        <Icon
          size={16}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </span>

      <span>
        <small>{label}</small>
        <strong>{value}</strong>
      </span>
    </>
  );

  if (href) {
    return (
      <a
        className="contact-detail"
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        data-testid={testId}
      >
        {content}
      </a>
    );
  }

  return (
    <div
      className="contact-detail"
      data-testid={testId}
    >
      {content}
    </div>
  );
}