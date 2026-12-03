import { useState, useEffect } from "react";

function EmployeeList() {

    const [employees, setEmployees] = useState([]);

    useEffect(() => {

        fetch("/api/persons")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Failed to fetch employees");
                }
                return response.json();
            })
            .then(data => setEmployees(data))
            .catch(error => console.error(error));

    }, []);

    return (
        <div>

            <h2>Employee List</h2>

            <table border="1">

                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Gender</th>
                        <th>Salary</th>
                    </tr>
                </thead>

                <tbody>

                    {employees.map(employee => (

                        <tr key={employee._id}>
                            <td>{employee.name}</td>
                            <td>{employee.age}</td>
                            <td>{employee.gender}</td>
                            <td>£{employee.salary}</td>
                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default EmployeeList;