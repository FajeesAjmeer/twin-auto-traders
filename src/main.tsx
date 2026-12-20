import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import StartupController from "./components/StartupController";
import "./index.css";
import "./twin-design.css";

createRoot(document.getElementById("root")!).render(<>
  <App />
  <StartupController />
</>);
