import React from "react";
import ReactDOM from "react-dom/client";
import { Header } from "./components/site/Header";
import { Footer } from "./components/site/Footer";
import { HomePage } from "./components/site/HomePage";
import { CTVPlanner } from "./components/site/CTVPlanner";
import { BudgetEstimator } from "./components/site/BudgetEstimator";
import { DOOHPlanner } from "./components/site/DOOHPlanner";
import { IPLPlanner } from "./components/site/IPLPlanner";
import { NewspaperPlanner } from "./components/site/NewspaperPlanner";
import { ProgrammaticPlanner } from "./components/site/ProgrammaticPlanner";
import { RadioPlanner } from "./components/site/RadioPlanner";
import { TVPlanner } from "./components/site/TVPlanner";
import { UpcomingToolExperience } from "./components/site/UpcomingToolExperience";
import { Seo } from "./components/site/Seo";
import { installLinkInterceptor, upgradeLegacyHash, useSlug } from "./lib/router";
import "./styles.css";

const TOOLS_MAP: Record<string, React.ComponentType> = {
  "ctv-planner": CTVPlanner,
  "budget-estimator": BudgetEstimator,
  "dooh-planner": DOOHPlanner,
  "ipl-budget-estimator": IPLPlanner,
  "newspaper-planner": NewspaperPlanner,
  "programmatic-planner": ProgrammaticPlanner,
  "radio-planner": RadioPlanner,
  "tv-planner": TVPlanner,
  "influencer-planner": () => <UpcomingToolExperience kind="influencer" />,
  "mash-insights": () => <UpcomingToolExperience kind="insights" />,
  "competition-benchmarking": () => <UpcomingToolExperience kind="benchmarking" />,
};

function App() {
  const activeTool = useSlug();
  const ActiveComponent = TOOLS_MAP[activeTool];

  return (
    <div className="min-h-screen bg-background flex flex-col justify-between">
      <Seo slug={ActiveComponent ? activeTool : ""} />
      <Header activeTool={activeTool} />
      <main className="flex-1">
        {ActiveComponent ? <ActiveComponent /> : <HomePage />}
      </main>
      <Footer />
    </div>
  );
}

upgradeLegacyHash();
installLinkInterceptor();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
