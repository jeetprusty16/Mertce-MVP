export default function Insights({ insights }) {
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