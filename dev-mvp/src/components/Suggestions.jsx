export default function Suggestions({ suggestions }) {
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