import { ArrowRight, ArrowUpRight, Settings, Disc, Waves, Zap, Sparkles, PaintBucket } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "@/components/motion/Reveal";
import toyotaLogo from "@/assets/toyota-logo.webp";
import hondaLogo from "@/assets/honda-logo.webp";
import nissanLogo from "@/assets/nissan-logo.webp";
import suzukiLogo from "@/assets/suzuki-logo.webp";
import mitsubishiLogo from "@/assets/mitsubishi-logo.webp";
import lexusLogo from "@/assets/lexus-logo.webp";
import brake from "@/assets/brake-detail.jpg";
import gears from "@/assets/gear-detail.jpg";
import rods from "@/assets/connecting-rod-detail.jpg";

const brands = [
  { name:"Toyota", logo:toyotaLogo }, { name:"Honda", logo:hondaLogo },
  { name:"Nissan", logo:nissanLogo }, { name:"Suzuki", logo:suzukiLogo },
  { name:"Mitsubishi", logo:mitsubishiLogo }, { name:"Lexus", logo:lexusLogo },
];
const categories = [
  {icon:Settings, name:"Engine"}, {icon:Disc, name:"Brake"},
  {icon:Waves, name:"Suspension"}, {icon:Zap, name:"Electrical"},
  {icon:PaintBucket, name:"Body Parts"}, {icon:Sparkles, name:"Accessories"},
];
const showcases = [
  {name:"Engine components", category:"Engine", image:gears, alt:"Metallic gears and engine valves", description:"Maintenance, replacement and sourcing."},
  {name:"Brake systems", category:"Brake", image:brake, alt:"Close-up of a machined brake rotor", description:"Brake components for your vehicle."},
  {name:"Vehicle components", category:"Other", image:rods, alt:"Connecting rods and hardware", description:"Find the right part for your vehicle."},
];

const JapaneseParts = () => (
  <section id="japanese-parts" className="twin-parts twin-section">
    <div className="twin-shell">
      <Reveal className="twin-section-heading">
        <div><p className="twin-kicker">Parts & supply</p><h2>Find your next<br/><span className="twin-metal">essential part.</span></h2></div>
        <p>From everyday maintenance to specialist components, explore the Japanese vehicle brands and part categories we support.</p>
      </Reveal>
      <div className="twin-showcases" aria-label="Featured automotive part categories">
        {showcases.map((item,i)=><Reveal key={item.name} delay={i*0.07} className="twin-showcase-wrap">
          <Link className="twin-showcase" to={item.category === "Other" ? "/products" : `/products?category=${encodeURIComponent(item.category)}`}>
            <div className="twin-showcase-image"><img src={item.image} alt={item.alt} loading="lazy"/></div>
            <div className="twin-showcase-body"><div><h3>{item.name}</h3><p>{item.description}</p></div><span className="twin-round-arrow"><ArrowUpRight size={20}/></span></div>
          </Link>
        </Reveal>)}
      </div>
      <Reveal className="twin-subheading"><h3>Shop by vehicle brand</h3><Link to="/products" className="twin-text-link">All brands <ArrowRight size={15}/></Link></Reveal>
      <Reveal className="twin-brand-grid">
        {brands.map(brand=><Link key={brand.name} to={`/products?brand=${encodeURIComponent(brand.name)}`} className="twin-brand-card"><img src={brand.logo} alt="" loading="lazy"/><span>{brand.name}</span><ArrowUpRight size={14}/></Link>)}
      </Reveal>
      <Reveal className="twin-category-grid">
        {categories.map(category=><Link key={category.name} className="twin-category" to={`/products?category=${encodeURIComponent(category.name)}`}><category.icon size={18}/><span>{category.name}</span><ArrowUpRight size={14}/></Link>)}
      </Reveal>
    </div>
  </section>
);

export default JapaneseParts;
