export default function Insights({ metrics }) {
  let insights = [];

  if (metrics.leadTime > 4) {
    insights.push(
      `Lead time is ${metrics.leadTime} days, which is higher than ideal. This suggests delays in PR review or deployment.`
    );
  }

  if (metrics.bugRate > 0.2) {
    insights.push(
      `Bug rate is ${metrics.bugRate * 100}%, indicating quality issues after release.`
    );
  }

  if (metrics.deploymentFrequency < 3) {
    insights.push(
      `Deployment frequency is low (${metrics.deploymentFrequency}/week), which may slow down feedback and delivery.`
    );
  }

  if (insights.length === 0) {
    insights.push("All metrics look healthy. Great job maintaining good development flow!");
  }
  return (
    <div>
      <h2>What’s happening?</h2>
      <ul>
        {insights.map((i, index) => (
          <li key={index}>{i}</li>
        ))}
      </ul>
    </div>
  );
}