import { registerSteps } from '../../data/mockGuides';

// "수업 신청 방법" — numbered steps.
export default function HowToRegister() {
  return (
    <ol className="howto-list">
      {registerSteps.map((s) => (
        <li key={s.step} className="howto-item">
          <span className="howto-step">{s.step}</span>
          <div className="howto-text">
            <strong>{s.title}</strong>
            <p>{s.desc}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
