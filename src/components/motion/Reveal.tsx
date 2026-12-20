import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
interface RevealProps { children:ReactNode; className?:string; delay?:number; direction?:"up"|"none"; }
const Reveal = ({children,className,delay=0,direction="up"}:RevealProps) => {
  const reduce=useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return <motion.div className={className} initial={{opacity:0,y:direction==="up"?48:0}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.08}} transition={{duration:.9,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>;
};
export default Reveal;
