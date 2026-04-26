export default function Suggestions({ metrics }) {
  let suggestions = [];

  if (metrics.leadTime > 4) {
    suggestions.push(
      "Break large PRs into smaller ones so they can be reviewed and merged faster."
    );
  }

  if (metrics.bugRate > 0.2) {
    suggestions.push(
      "Add automated testing and improve test coverage before deployment."
    );
  }

  if (metrics.deploymentFrequency < 3) {
    suggestions.push(
      "Automate your deployment pipeline to release changes more frequently."
    );
  }

  if (suggestions.length === 0) {
    suggestions.push("No immediate action needed. Keep up the good work!");
  }

  return (
    <div>
      <h2>What should you do next?</h2>
      <ul>
        {suggestions.map((s, index) => (
          <li key={index}>{s}</li>
        ))}
      </ul>
    </div>
  );
}