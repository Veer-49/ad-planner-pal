import React from "react";
import ReactDOM from "react-dom/client";
import { Header } from "./components/site/Header";
import { Footer } from "./components/site/Footer";
import { CTVPlanner } from "./components/site/CTVPlanner";
import { BudgetEstimator } from "./components/site/BudgetEstimator";
import { DOOHPlanner } from "./components/site/DOOHPlanner";
import { IPLPlanner } from "./components/site/IPLPlanner";
import { NewspaperPlanner } from "./components/site/NewspaperPlanner";
import { ProgrammaticPlanner } from "./components/site/ProgrammaticPlanner";
import { RadioPlanner } from "./components/site/RadioPlanner";
import "./styles.css";

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="space-y-8">
        <CTVPlanner />
        <BudgetEstimator />
        <DOOHPlanner />
        <IPLPlanner />
        <NewspaperPlanner />
        <ProgrammaticPlanner />
        <RadioPlanner />
      </main>
      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
