const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

// Mock data
const metrics = {
  leadTime: 5,
  cycleTime: 3,
  bugRate: 0.25,
  deploymentFrequency: 2,
  prThroughput: 15
};

// API 1 → Metrics
app.get("/metrics", (req, res) => {
  res.json(metrics);
});

// API 2 → Insights + Suggestions
app.get("/insights", (req, res) => {
  let insights = [];
  let suggestions = [];

  if (metrics.leadTime > 4) {
    insights.push("Lead time is high, indicating delays in PR process.");
    suggestions.push("Break PRs into smaller chunks.");
  }

  if (metrics.bugRate > 0.2) {
    insights.push("Bug rate is high after release.");
    suggestions.push("Improve testing before deployment.");
  }

  if (metrics.deploymentFrequency < 3) {
    insights.push("Deployment frequency is low.");
    suggestions.push("Automate deployment pipeline.");
  }

  if (insights.length === 0) {
    insights.push("All metrics look healthy.");
    suggestions.push("No action needed.");
  }

  res.json({ insights, suggestions });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});