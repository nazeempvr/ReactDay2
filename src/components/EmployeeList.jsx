import EmployeeItem from "./EmployeeItem";
import "./EmployeeList.css";

export default function EmployeeList({ items }) {
  return (
    <div className="list-container">
      {items.length === 0 ? (
        <p className="no-data">No employees found.</p>
      ) : (
        items.map((emp) => <EmployeeItem key={emp.sr} emp={emp} />)
      )}
    </div>
  );
}