const Field = ({ label, value }) => {
  return (
    <div className="info-row">
      <span>{label}</span>
      <span>{value ?? "-"}</span>
    </div>
  );
};

export default Field;
