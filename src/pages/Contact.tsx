import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowUpRight, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { useState } from "react";
import { toast } from "sonner";
import { usePageMeta } from "@/hooks/usePageMeta";
import "./Contact.css";

const BUSINESS_EMAIL = "twinautotraders@gmail.com";
const BUSINESS_PHONE = "+94740505718";
const WHATSAPP_URL = "https://wa.me/94740505718";
const MAP_URL = "https://www.google.com/maps/search/?api=1&query=Kalmunai%2C%20Sri%20Lanka";
// Keyless Google Maps embed centred on Kalmunai. It marks the town, not the
// exact storefront: to pin the shop itself, set VITE_GOOGLE_MAPS_EMBED_URL to
// the src from Google Maps "Share → Embed a map" (a /maps/embed?pb=… URL).
const DEFAULT_MAP_EMBED = "https://www.google.com/maps?q=Kalmunai%2C%20Sri%20Lanka&z=15&hl=en&output=embed";
// Paste the exact shop embed src here (Google Maps → Share → Embed a map →
// copy only the src="…" value). Leave empty to show the Kalmunai town map.
const SHOP_MAP_EMBED = "";
const readMapEmbed = (): string => {
  try {
    const url = new URL(SHOP_MAP_EMBED || import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL || "");
    if (url.protocol === "https:" && url.hostname === "www.google.com" &&
        url.pathname === "/maps/embed" && url.searchParams.get("pb")) return url.href;
  } catch {
    // Not configured: use the default below.
  }
  return DEFAULT_MAP_EMBED;
};
const MAP_EMBED = readMapEmbed();

const Contact = () => {
  usePageMeta({
    title: "Contact Us | Twin Auto Traders",
    description: "Get in touch with Twin Auto Traders in Kalmunai, Sri Lanka — call, WhatsApp, or email us for Japanese auto parts and enquiries.",
    path: "/contact",
  });

  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", topic: "General enquiry", message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { name, email, phone, topic, message } = formData;
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const viaWhatsApp = submitter?.value === "whatsapp";
    if (!name.trim() || !message.trim()) {
      toast.error("Please fill in your name and message.");
      return;
    }
    if (!viaWhatsApp && !email.trim()) {
      toast.error("Please enter your email address to send an email enquiry.");
      e.currentTarget.querySelector<HTMLInputElement>("#email")?.focus();
      return;
    }

    const lines = [
      `Name: ${name.trim()}`,
      email.trim() && `Email: ${email.trim()}`,
      phone.trim() && `Phone / WhatsApp: ${phone.trim()}`,
      `Enquiry type: ${topic}`,
    ].filter(Boolean);
    const body = lines.join("\n") + "\n\n" + message.trim();
    if (viaWhatsApp) {
      window.open(`${WHATSAPP_URL}?text=${encodeURIComponent("Hi Twin Auto Traders,\n" + body)}`, "_blank", "noopener,noreferrer");
    } else {
      const subject = encodeURIComponent(`${topic} — ${name.trim()}`);
      window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${encodeURIComponent(body)}`;
    }
  };

  return (
    <div className="twin-contact-page min-h-screen">
      <Navbar />
      <main className="twin-contact-main">
        <div className="twin-shell">
          <section className="twin-contact-intro" aria-labelledby="contact-heading">
            <h1 id="contact-heading">CONTACT <span>US</span></h1>
            <p>Looking for a specific Japanese vehicle part or need help with your order? Our team in Kalmunai is here to help.</p>
          </section>
          <div className="twin-contact-layout">
            <section className="twin-contact-card twin-contact-form-card" aria-labelledby="enquiry-heading">
              <h2 id="enquiry-heading">Send an enquiry</h2>
              <p className="twin-contact-note"><Mail size={16} aria-hidden="true"/> Send by WhatsApp or open your email app with your enquiry prefilled.</p>
              <form onSubmit={handleSubmit} className="twin-contact-form">
                <div className="twin-contact-field">
                  <label htmlFor="name">Full name <span>*</span></label>
                  <input id="name" name="name" autoComplete="name" placeholder="Your name" maxLength={100} required value={formData.name} onChange={handleChange}/>
                </div>
                <div className="twin-contact-field">
                  <label htmlFor="email">Email address (for email enquiries)</label>
                  <input id="email" name="email" type="email" autoComplete="email" placeholder="name@example.com" maxLength={150} value={formData.email} onChange={handleChange}/>
                </div>
                <div className="twin-contact-field">
                  <label htmlFor="phone">Phone / WhatsApp</label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+94 XX XXX XXXX" maxLength={40} value={formData.phone} onChange={handleChange}/>
                </div>
                <div className="twin-contact-field">
                  <label htmlFor="topic">Enquiry type</label>
                  <select id="topic" name="topic" value={formData.topic} onChange={handleChange}>
                    <option>General enquiry</option>
                    <option>Japanese vehicle parts</option>
                    <option>Motorcycle parts</option>
                    <option>Vehicle accessories</option>
                    <option>Future mobility / EV</option>
                    <option>Custom or bulk order</option>
                    <option>Order support</option>
                  </select>
                </div>
                <div className="twin-contact-field twin-contact-wide">
                  <label htmlFor="message">Message <span>*</span></label>
                  <textarea id="message" name="message" rows={6} placeholder="Tell us the vehicle make, model, part number (if known), and how we can help…" maxLength={1500} required value={formData.message} onChange={handleChange}/>
                </div>
                <div className="twin-contact-actions twin-contact-wide">
                  <button className="twin-contact-button twin-contact-submit" type="submit" name="channel" value="email"><Send size={17} aria-hidden="true"/> Send by email <ArrowUpRight size={16} aria-hidden="true"/></button>
                  <button className="twin-contact-button twin-contact-chat" type="submit" name="channel" value="whatsapp"><WhatsAppIcon className="w-4 h-4"/> Send on WhatsApp</button>
                </div>
              </form>
            </section>
            <aside className="twin-contact-aside" aria-label="Contact details and location">
              <section className="twin-contact-card twin-contact-details" aria-labelledby="details-heading">
                <h2 id="details-heading">Our contact details</h2>
                <dl className="twin-contact-list">
                  <div><MapPin aria-hidden="true"/><div><dt>Location</dt><dd>Kalmunai, Sri Lanka</dd></div></div>
                  <div><Clock aria-hidden="true"/><div><dt>Business hours</dt><dd>Mon – Sat: 10:00 AM – 6:00 PM<br/>Sunday: Closed</dd></div></div>
                  <div><Phone aria-hidden="true"/><div><dt>Phone / WhatsApp</dt><dd><a href={`tel:${BUSINESS_PHONE}`}>+94 740 505 718</a></dd></div></div>
                  <div><Mail aria-hidden="true"/><div><dt>Email</dt><dd><a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a></dd></div></div>
                </dl>
                <div className="twin-contact-links">
                  <a href={`tel:${BUSINESS_PHONE}`}><Phone size={14} aria-hidden="true"/> Call now</a>
                  <a href="https://www.facebook.com/share/1HiqFvUcWe/" target="_blank" rel="noopener noreferrer">Facebook <ArrowUpRight size={13} aria-hidden="true"/></a>
                  <a href="https://www.instagram.com/twin_auto_traders" target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={13} aria-hidden="true"/></a>
                  <a href="https://www.tiktok.com/@twin_auto_traders" target="_blank" rel="noopener noreferrer">TikTok <ArrowUpRight size={13} aria-hidden="true"/></a>
                </div>
              </section>
              <section className="twin-contact-card twin-contact-map" aria-labelledby="map-heading">
                <div className="twin-contact-map-header">
                  <h2 id="map-heading"><MapPin size={16} aria-hidden="true"/> Find us</h2>
                  <a href={MAP_URL} target="_blank" rel="noopener noreferrer">Open in Google Maps <ArrowUpRight size={15} aria-hidden="true"/></a>
                </div>
                {MAP_EMBED ? (
                  <iframe title="Map of Kalmunai, Sri Lanka" src={MAP_EMBED} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
                ) : (
                  <a className="twin-contact-map-fallback" href={MAP_URL} target="_blank" rel="noopener noreferrer">
                    <MapPin size={30} aria-hidden="true"/>
                    <strong>Kalmunai, Sri Lanka</strong>
                    <span>View location in Google Maps <ArrowUpRight size={14} aria-hidden="true"/></span>
                  </a>
                )}
                {MAP_EMBED && <p>Kalmunai, Sri Lanka</p>}
              </section>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
