import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link, useSearchParams } from "react-router-dom";
import { useState } from "react";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { usePageMeta } from "@/hooks/usePageMeta";
import {
  Wrench,
  Sparkles,
  Settings,
  Store,
  Ship,
  Car,
  ShoppingCart,
  Zap,
  Package,
  ArrowRight,
} from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

const WHATSAPP_NUMBER = "94740505718";

// Our registered business scope — what Twin Auto Traders is licensed and
// set up to do, not a catalogue of individual parts in stock.
const businessActivities = [
  {
    icon: Wrench,
    title: "Motor Vehicle Spare Parts Trading",
    description: "Buying and selling genuine and aftermarket spare parts for motor vehicles.",
  },
  {
    icon: Sparkles,
    title: "Automotive Accessories",
    description: "Interior, exterior, and styling accessories for cars and motorcycles.",
  },
  {
    icon: Settings,
    title: "Vehicle Components",
    description: "Engine, brake, suspension, and electrical components for a wide range of vehicles.",
  },
  {
    icon: Store,
    title: "Wholesale & Retail Trading",
    description: "Supplying individual customers as well as mechanics, workshops, and bulk buyers.",
  },
  {
    icon: Ship,
    title: "Import & Distribution of Automotive Products",
    description: "Sourcing automotive products and distributing them across Sri Lanka.",
  },
  {
    icon: Car,
    title: "Motor Vehicle Trading",
    description: "Trading in motor vehicles alongside our spare parts business.",
  },
  {
    icon: ShoppingCart,
    title: "Online / E-commerce Sale of Automotive Products",
    description: "Ordering parts and accessories online via our website and WhatsApp.",
  },
  {
    icon: Zap,
    title: "EV Components",
    description: "Growing support for electric vehicle components as Sri Lanka's EV market expands.",
  },
];

const specialServices = [
  {
    icon: Settings,
    title: "Custom Orders",
    description:
      "Can't find what you're looking for? We can source and order specific parts for you.",
  },
  {
    icon: Package,
    title: "Bulk Orders",
    description:
      "Special pricing available for mechanics, workshops, and bulk buyers.",
  },
];

const brands = ["Toyota", "Honda", "Nissan", "Suzuki", "Mitsubishi", "Lexus", "Other"];
const categories = ["Engine", "Brake", "Suspension", "Electrical", "Body Parts", "Accessories", "EV Components", "Other"];

const Products = () => {
  const [params, setParams] = useSearchParams();
  const brand = brands.includes(params.get("brand") || "") ? params.get("brand")! : "";
  const category = categories.includes(params.get("category") || "") ? params.get("category")! : "";
  const update = (name: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value); else next.delete(name);
    setParams(next, { replace: true });
  };
  // Keep customer-entered details in component state, never in the page URL.
  const [details, setDetails] = useState({ model: "", year: "", part: "", chassis: "" });
  const changeDetail = (name: keyof typeof details, value: string) =>
    setDetails(previous => ({ ...previous, [name]: value }));
  const message = [
    "Hi Twin Auto Traders, I'm looking for a spare part.",
    brand && `Vehicle brand: ${brand}`,
    details.model.trim() && `Model: ${details.model.trim()}`,
    details.year.trim() && `Year: ${details.year.trim()}`,
    category && `Part category: ${category}`,
    details.part.trim() && `Part needed: ${details.part.trim()}`,
    details.chassis.trim() && `Chassis no. / VIN: ${details.chassis.trim()}`,
    "Please let me know availability and pricing."
  ].filter(Boolean).join("\n");

  const sendEnquiry = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };
  usePageMeta({
    title: "Products & Services | Twin Auto Traders",
    description:
      "Browse genuine and aftermarket auto parts for Japanese vehicles, motorcycle components, and premium accessories at Twin Auto Traders.",
    path: "/products",
  });

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 hero-gradient">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="text-primary font-semibold uppercase tracking-wider text-sm">
                Products & Services
              </span>
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-2 mb-6">
                Quality <span className="text-gradient">Auto Parts</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Explore our extensive range of automotive spare parts,
                accessories, and services designed to keep your vehicle running
                smoothly.
              </p>
            </div>
            <div className="twin-enquiry">
              <h2>Find your part</h2>
              <p>Enter the details you know to prepare a WhatsApp enquiry. Our team will confirm fitment, pricing and availability.</p>
              <form className="twin-enquiry-controls" onSubmit={sendEnquiry}>
                <label>Vehicle brand<select value={brand} onChange={e=>update("brand", e.target.value)}><option value="">Any brand</option>{brands.map(b=><option key={b}>{b}</option>)}</select></label>
                <label>Model<input type="text" value={details.model} onChange={e=>changeDetail("model",e.target.value)} placeholder="e.g. Toyota Aqua" maxLength={80}/></label>
                <label>Year<input type="text" value={details.year} onChange={e=>changeDetail("year",e.target.value)} placeholder="e.g. 2018" inputMode="numeric" pattern="[0-9]{4}" title="Enter a four-digit model year" maxLength={4}/></label>
                <label>Part category<select value={category} onChange={e=>update("category",e.target.value)}><option value="">Any category</option>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
                <label>Part needed<input type="text" value={details.part} onChange={e=>changeDetail("part",e.target.value)} placeholder="e.g. Front brake pads" maxLength={200}/></label>
                <label>Chassis no. / VIN (optional)<input type="text" value={details.chassis} onChange={e=>changeDetail("chassis",e.target.value)} placeholder="e.g. NHP10-XXXXXXX" maxLength={40}/></label>
                <button type="submit" className="twin-action twin-primary"><WhatsAppIcon className="w-4 h-4"/> Request availability <ArrowRight size={16}/></button>
              </form>
            </div>
          </div>
        </section>

        {/* Business Scope */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                What We Do
              </h2>
              <p className="text-muted-foreground text-lg">
                Twin Auto Traders' registered business activities span the
                full chain from sourcing to selling.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {businessActivities.map((activity, index) => (
                <div
                  key={index}
                  className="bg-card rounded-2xl p-6 card-shadow hover:elevated-shadow transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <activity.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="font-heading text-lg font-bold mb-2">
                    {activity.title}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {activity.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Special Services */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                Special Services
              </h2>
              <p className="text-muted-foreground text-lg">
                Beyond our standard inventory, we offer additional services to
                meet your needs.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {specialServices.map((service, index) => (
                <div
                  key={index}
                  className="bg-card rounded-xl p-8 text-center card-shadow"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-heading text-2xl font-semibold mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-secondary relative overflow-hidden border-y border-border">
          <div className="container mx-auto px-4 text-center relative z-10">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Need a Specific Part?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Contact us with your requirements and we'll help you find the
              exact part you need.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="hero" size="xl" asChild>
                <Link to="/contact">
                  Contact Us
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  WhatsApp Us
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Products;
