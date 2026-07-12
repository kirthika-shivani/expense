import "./salary.css";
import { useState, useEffect } from "react";
import axios from "axios";
import {
  FaMoneyBillWave,
  FaCalendarAlt,
  FaEdit,
  FaHistory,
} from "react-icons/fa";

function Salary() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [salary, setSalary] = useState<number | string>("");
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    if (user.id) {
      fetchSalary();
    }
  }, []);

  const fetchSalary = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/salary/${user.id}`
      );

      if (response.data.length > 0) {
        setSalary(response.data[0].salary);
        setHistory(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const saveSalary = async () => {
    if (!salary) {
      alert("Please enter your salary");
      return;
    }

    try {
      const today = new Date();

      const response = await axios.post(
        "http://localhost:5000/api/salary/add",
        {
          user_id: user.id,
          salary: Number(salary),
          month: today.toLocaleString("default", {
            month: "long",
          }),
          year: today.getFullYear(),
        }
      );

      alert(response.data.message);

      fetchSalary();
    } catch (error: any) {
      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Server Error");
      }
    }
  };

  return (
    <div className="salary-page">

      <h1 className="page-title">💰 Salary Management</h1>

      <div className="salary-card">

        <div className="salary-left">

          <FaMoneyBillWave className="salary-icon" />

          <div>

            <h2>Current Salary</h2>

            <h1>₹ {Number(salary).toLocaleString()}</h1>

            <p>
              <FaCalendarAlt /> Current Month Salary
            </p>

          </div>

        </div>

        <div className="salary-right">

          <input
            type="number"
            placeholder="Enter New Salary"
            value={salary}
            onChange={(e) => setSalary(Number(e.target.value))}
          />

          <button onClick={saveSalary}>
            <FaEdit />
            Update Salary
          </button>

        </div>

      </div>

      <div className="history-card">

        <h2>
          <FaHistory /> Salary History
        </h2>

        <table>

          <thead>

            <tr>
              <th>Month</th>
              <th>Year</th>
              <th>Salary</th>
            </tr>

          </thead>

          <tbody>

            {history.map((item) => (

              <tr key={item.id}>

                <td>{item.month}</td>

                <td>{item.year}</td>

                <td>₹ {Number(item.salary).toLocaleString()}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Salary;