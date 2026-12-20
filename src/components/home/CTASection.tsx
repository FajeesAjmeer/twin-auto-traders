import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import Reveal from "@/components/motion/Reveal";

const CTASection = () => (
  <section className="twin-cta twin-section">
    <div className="twin-shell">
      <Reveal className="twin-cta-inner">
        <div><h2>Can't find<br/><span className="twin-metal">your part?</span></h2><p>Tell us your vehicle make, model and part requirements. Our team can help you find what you need.</p></div>
        <div className="twin-actions">
          <a href="https://wa.me/94740505718?text=Hi%2C%20I%20need%20help%20finding%20a%20part." target="_blank" rel="noopener noreferrer" className="twin-action twin-primary"><WhatsAppIcon className="w-5 h-5"/> Chat on WhatsApp</a>
          <Link to="/support" className="twin-action twin-outline">Visit support <ArrowUpRight size={17}/></Link>
        </div>
      </Reveal>
    </div>
  </section>
);
export default CTASection;
