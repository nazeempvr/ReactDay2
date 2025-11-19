import "./EmployeeItem.css";

export default function EmployeeItem({ emp }) {
  return (
    <div className="employee-card">
      <h3>{emp.sr}. {emp.name}</h3>
      <p><b>Employee ID:</b> {emp.id}</p>
    </div>
  );
}