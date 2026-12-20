import { Battery, BatteryCharging, Plug, Zap, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "@/components/motion/Reveal";

const evCards = [
  {icon:Zap, title:"EV spare parts", description:"Components for electric vehicles."},
  {icon:Battery, title:"Battery components", description:"Cells, packs and battery hardware."},
  {icon:Plug, title:"Charging solutions", description:"Chargers and charging accessories."},
  {icon:BatteryCharging, title:"Battery systems", description:"Complete battery system support."},
];
const FutureMobility = () => (
  <section id="future-mobility" className="twin-future twin-section">
    <div className="twin-shell">
      <Reveal className="twin-future-intro">
        <div><p className="twin-kicker">Future mobility</p><h2>Today’s roads.<br/><span>Tomorrow’s energy.</span></h2></div>
        <div><p>As Sri Lanka moves toward electric vehicles, we're building our capability to support them too.</p><Link to="/contact" className="twin-action twin-light">Discuss EV components <ArrowUpRight size={17}/></Link></div>
      </Reveal>
      <div className="twin-ev-grid">
        {evCards.map((card,i)=><Reveal key={card.title} delay={i*.06} className="twin-ev-card"><card.icon size={28} strokeWidth={1.4}/><h3>{card.title}</h3><p>{card.description}</p></Reveal>)}
      </div>
      <Reveal className="twin-future-bottom"><strong>In development</strong><span>AI diagnostics</span><span>Battery analytics</span><span>Smart mobility</span></Reveal>
    </div>
  </section>
);
export default FutureMobility;
