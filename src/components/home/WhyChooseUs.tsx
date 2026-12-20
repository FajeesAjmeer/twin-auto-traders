import { Shield, Clock, Award, Truck, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "@/components/motion/Reveal";
import inspection from "@/assets/quality-inspection.webp";
const features = [
  {icon:Shield,title:"Quality guaranteed",description:"All parts are thoroughly inspected and tested for quality assurance."},
  {icon:Clock,title:"Quick service",description:"Fast processing and delivery to help you get back on the road."},
  {icon:Award,title:"Expert team",description:"Our experienced staff can help find the right parts for your vehicle."},
  {icon:Truck,title:"Wide selection",description:"Parts for a variety of vehicle makes and models."},
];
const WhyChooseUs = () => (
  <section className="twin-section twin-quality">
    <div className="twin-shell twin-quality-grid">
      <Reveal className="twin-quality-image"><img src={inspection} alt="Illustrative automotive quality inspection using a digital caliper and brake disc" loading="lazy"/><div><strong>Built around quality.</strong><span>Japanese vehicle parts and specialist sourcing</span></div></Reveal>
      <div>
        <Reveal><p className="twin-kicker">Why Twin Auto Traders</p><h2>Confidence<br/>in every mile.</h2><p className="twin-quality-intro">Your trusted partner for automotive parts and specialist sourcing in Sri Lanka.</p></Reveal>
        <div className="twin-feature-list">{features.map((feature,i)=><Reveal key={feature.title} delay={i*.06} className="twin-feature"><feature.icon size={23} strokeWidth={1.6}/><div><h3>{feature.title}</h3><p>{feature.description}</p></div></Reveal>)}</div>
        <Link to="/about" className="twin-text-link">More about us <ArrowUpRight size={17}/></Link>
      </div>
    </div>
  </section>
);
export default WhyChooseUs;
