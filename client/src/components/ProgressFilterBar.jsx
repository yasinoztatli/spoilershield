function ProgressFilterBar({ value, max, unit, onChange }) {
  return (
    <div className="progress-bar">
      <label htmlFor="progress">
        My Current Progress: <strong>{value === 0 ? "Not started" : `${unit} ${value}`}</strong>{" "}
        of {max}
      </label>

      <input
        id="progress"
        type="range"
        min="0"
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />

      <p className="hint">Theories after this point are blurred.</p>
    </div>
  );
}

export default ProgressFilterBar;
