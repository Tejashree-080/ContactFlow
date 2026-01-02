import "../styles/form.css";

function InputField({ label, type, value, onChange, error }) {
  return (
    <div className="input-group">
      <label>{label}</label>
      <input type={type} value={value} onChange={onChange} />
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default InputField;
