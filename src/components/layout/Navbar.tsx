import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import logo from "@/assets/twin-brand-mark.webp";

const links = [
  { name: "Home", path: "/" },
  { name: "Japanese Parts", path: "/products" },
  { name: "Future Mobility", path: "/#future-mobility" },
  { name: "About Us", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [overHero, setOverHero] = useState(true);
  const location = useLocation();
  const isActive = (path: string) => path === location.pathname + location.hash || (path !== "/" && !path.includes("#") && path === location.pathname);
  useEffect(() => { setOpen(false); }, [location.pathname, location.hash, location.search]);
  useEffect(() => {
    const update = () => {
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const hero = document.querySelector(".twin-cinematic");
      setOverHero(Boolean(hero && hero.getBoundingClientRect().bottom > 115));
      setProgress(distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0);
    };
    update();
    window.addEventListener("scroll", update, {passive:true});
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll",update); window.removeEventListener("resize",update); };
  }, []);
  return (
    <>
      <div className="twin-progress" aria-hidden="true" style={{transform: `scaleX(${progress})`}}/>
      <header className={`twin-header ${(location.pathname === "/" && overHero) || location.pathname === "/contact" ? "twin-header-on-video" : ""}`}>
        <nav className="twin-nav" aria-label="Main navigation">
          <Link to="/" className="twin-brand" aria-label="Twin Auto Traders home">
            <span className="twin-brand-emblem" style={{ maskImage: `url(${logo})` }} aria-hidden="true" />
          </Link>
          <div className="twin-nav-links">
            {links.map(link=><Link key={link.path} to={link.path} aria-current={isActive(link.path) ? "page" : undefined} className={isActive(link.path) ? "active" : ""}>{link.name}</Link>)}
          </div>
          <a className="twin-nav-contact" href="https://wa.me/94740505718" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="w-4 h-4"/> WhatsApp <ArrowUpRight size={14}/></a>
          <button type="button" className="twin-menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="twin-mobile-navigation" onClick={()=>setOpen(v=>!v)}>{open ? <X/> : <Menu/>}</button>
          {open && <div className="twin-mobile-nav" id="twin-mobile-navigation">
            {links.map(link=><Link key={link.path} to={link.path} aria-current={isActive(link.path) ? "page" : undefined} onClick={()=>setOpen(false)}>{link.name}<ArrowUpRight size={16}/></Link>)}
            <a href="https://wa.me/94740505718" target="_blank" rel="noopener noreferrer" onClick={()=>setOpen(false)}><WhatsAppIcon className="w-4 h-4"/> WhatsApp us</a>
          </div>}
        </nav>
      </header>
    </>
  );
};

export default Navbar;
