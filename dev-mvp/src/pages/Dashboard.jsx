import MetricsCard from "../components/MetricsCard";
import Insights from "../components/Insights";
import Suggestions from "../components/Suggestions";
//import { metrics } from "../data/mockData";
import { useEffect, useState } from "react";

export default function Dashboard() {

  const [metrics, setMetrics] = useState(null);
  const [insights, setInsights] = useState([]);
  const [suggestions, setSuggestions] = useState([]);

  console.log("Insights:", insights);
  console.log("Suggestions:", suggestions);

  useEffect(() => {
  fetch("http://localhost:5000/metrics")
    .then(res => res.json())
    .then(data => setMetrics(data));

      fetch("http://localhost:5000/insights")
        .then(res => res.json())
        .then(data => {
        setInsights(data.insights);
        setSuggestions(data.suggestions);
      });
  }, []);
  
  if (!metrics) return <p>Loading...</p>;
  
  return (
      <div style={{ 
        padding: "20px",
        fontFamily: "Arial",
        backgroundColor: "#121212",
        minHeight: "100vh",
        color: "#ffffff"
      }}>
      <h1>Developer Dashboard</h1>

      <div style={{ display: "flex", gap: "10px" }}>
        <MetricsCard title="Lead Time" value={metrics.leadTime + " days"} />
        <MetricsCard title="Cycle Time" value={metrics.cycleTime + " days"} />
        <MetricsCard title="Bug Rate" value={metrics.bugRate * 100 + "%"} />
        <MetricsCard title="Deployments" value={metrics.deploymentFrequency} />
        <MetricsCard title="PR Throughput" value={metrics.prThroughput} />
      </div>

      <Insights insights={insights} />
      <Suggestions suggestions={suggestions} />
    </div>
  );
}