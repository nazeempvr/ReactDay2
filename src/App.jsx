import { useState } from "react";
import EmployeeList from "./components/EmployeeList";
import "./App.css";

const employees = [
  { sr: 1, id: "153144", name: "Pratiksha Magar" },
  { sr: 2, id: "160054", name: "Manohar Mourya" },
  { sr: 3, id: "182909", name: "Shweta Sawant" },
  { sr: 4, id: "185389", name: "Suchitra Shinde" },
  { sr: 5, id: "200319", name: "Muhammed Samjeed Ali Ali" },
  { sr: 6, id: "218759", name: "Majid Khan Pathan" },
  { sr: 7, id: "232053", name: "Mohammed Nazeem" },
  { sr: 8, id: "238480", name: "Manoj Kumar Reddy Janampally" },
  { sr: 9, id: "257682", name: "Rachit Saxena" },
  { sr: 10, id: "258854", name: "Ravi Bharti" },
  { sr: 11, id: "260236", name: "Abhishek Sharma" },
  { sr: 12, id: "263719", name: "Swati Mangal" },
  { sr: 13, id: "263749", name: "Hrushikesh Konde" },
  { sr: 14, id: "288361", name: "Yogesh Patil" },
  { sr: 15, id: "288442", name: "Afsal Abdul Rasheed" },
  { sr: 16, id: "291007", name: "Renjith Vijayammal Sachidanandan" },
  { sr: 17, id: "291593", name: "Darshan Nelamangala Renukaprasad" },
  { sr: 18, id: "294031", name: "Srinivas Sankar Sethi" },
  { sr: 19, id: "294527", name: "Rahul Satish Ban" },
  { sr: 20, id: "297952", name: "Shaik Shaheena" },
  { sr: 21, id: "302435", name: "Linga Reddy Koonreddy" },
  { sr: 22, id: "U32543", name: "Karthik Ravikumar" },
  { sr: 23, id: "U43771", name: "Amit Kumar Baijnath Prasad" }
];

export default function App() {
  const [search, setSearch] = useState("");

  // Search by Employee Name OR ID
  const filtered = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">
      <h2>Employee Search</h2>

      <input
        type="text"
        className="search-box"
        placeholder="Search by Employee Name or ID"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <EmployeeList items={filtered} />
    </div>
  );
}