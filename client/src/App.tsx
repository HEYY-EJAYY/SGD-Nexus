import { useEffect, useState } from "react";
import { fetchPlans, type ServicePlan } from "./api";
import { HomePage } from "./components/HomePage";
import { ServicesPage } from "./components/ServicesPage";
import { ContactPage } from "./components/ContactPage";

type PageName = "home" | "services" | "contact";

export function App() {
  const [page, setPage] = useState<PageName>("home");
  const [plans, setPlans] = useState<ServicePlan[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchPlans().then(setPlans).catch(() => setError("Plans are not available yet."));
  }, []);

  return (
    <div className="app">
      <header className="topbar">
        <strong>SGD Nexus</strong>
        <nav>
          <button type="button" onClick={() => setPage("home")}>Home</button>
          <button type="button" onClick={() => setPage("services")}>Services</button>
          <button type="button" onClick={() => setPage("contact")}>Contact</button>
        </nav>
      </header>
      {error ? <p className="banner">{error}</p> : null}
      {page === "home" ? <HomePage onBrowse={() => setPage("services")} /> : null}
      {page === "services" ? <ServicesPage plans={plans} /> : null}
      {page === "contact" ? <ContactPage /> : null}
    </div>
  );
}