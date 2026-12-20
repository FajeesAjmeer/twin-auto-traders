import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import poster from "@/assets/hero-bg-frame.jpg";

const Hero = () => {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reduce, setReduce] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setReduce(e.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const toggleVideo = () => {
    if (video.current?.paused) void video.current.play().catch(() => setPlaying(false));
    else video.current?.pause();
  };

  return (
    <section className="twin-hero-full" aria-labelledby="hero-title">
      <div className="twin-cinematic">
        <img className="twin-cinematic-poster" src={poster} alt="" fetchPriority="high"/>
        {!reduce && !failed && (
          <video ref={video} className="twin-cinematic-video" src="/hero-video.mp4"
            autoPlay muted loop playsInline preload="metadata" poster={poster} aria-hidden="true"
            onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}
            onError={()=>{setFailed(true);setPlaying(false);}}/>
        )}
        <div className="twin-cinematic-overlay" aria-hidden="true"/>
        <div className="twin-cinematic-content">
          <h1 id="hero-title">TWIN AUTO <span>TRADERS</span></h1>
          <p className="twin-cinematic-description">Japanese vehicle parts, premium accessories and future mobility solutions.</p>
          <div className="twin-cinematic-actions">
            <Link to="/products" className="twin-cinematic-button twin-cinematic-primary">Explore Parts <ArrowUpRight aria-hidden="true" size={20}/></Link>
            <a href="https://wa.me/94740505718?text=Hi%2C%20I%27m%20looking%20for%20a%20spare%20part." target="_blank" rel="noopener noreferrer" className="twin-cinematic-button twin-cinematic-secondary"><WhatsAppIcon className="w-[19px] h-[19px]"/> Request Part <ArrowUpRight size={17} aria-hidden="true"/></a>
          </div>
        </div>
        <div className="twin-cinematic-bottom">
          <a href="#japanese-parts" className="twin-cinematic-discover"><ArrowDown size={17} aria-hidden="true"/> Discover our range</a>
          {!reduce && !failed && <button type="button" className="twin-cinematic-control" onClick={toggleVideo} aria-label={playing ? "Pause product video" : "Play product video"}>{playing ? <Pause size={17}/> : <Play size={17}/>}</button>}
        </div>
      </div>
      <div className="twin-hero-facts" aria-label="Company figures">
        <div><strong>300+</strong><span>Parts in stock</span></div>
        <div><strong>500+</strong><span>Happy customers</span></div>
        <div><strong>1+</strong><span>Years of experience</span></div>
        <div className="twin-facts-location"><span>All island supply</span><Link to="/contact"><strong>All over Sri Lanka <ArrowUpRight size={17} aria-hidden="true"/></strong></Link></div>
      </div>
    </section>
  );
};

export default Hero;
