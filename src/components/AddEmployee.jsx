import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from 'react-router-dom';


const AddEmployee = () => {
    const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);

  const [employee, setEmployee] = useState({
    empId: "",
    empName: "",
    designation: "",
    department: "",
    email: "",
    phone: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let temp = {};
    if (!employee.empId) temp.empId = "Employee ID required";
    if (!employee.empName) temp.empName = "Name required";
    if (!employee.designation) temp.designation = "Designation required";
    if (!employee.department) temp.department = "Department required";
    if (!employee.email || !/^\S+@\S+\.\S+$/.test(employee.email))
      temp.email = "Valid email required";
    if (!employee.phone || !/^[0-9]{10}$/.test(employee.phone))
      temp.phone = "Valid phone required";
    if (!/^\d{0,10}$/.test(employee.phone))
        temp.phone = "Valid phone required";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");

    if (!validate()) return;

    try {
      await axios.post("http://localhost:8080/api/employees", employee);
      setSuccess("Employee saved successfully ✔");

      setEmployee({
        empId: "",
        empName: "",
        designation: "",
        department: "",
        email: "",
        phone: ""
      });

      navigate("/")
    } catch {
      alert("Error saving employee");
    }
  };

  return (
      <div className="container py-2 body">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-8">
            <div className="card shadow-lg border-0 rounded-4 bg-dark">
              <div className="card-header text-center bg-primary text-white">
                <h4>
                  <i className="bi bi-person-plus-fill me-2"></i>
                  Employee Form
                </h4>
              </div>

              <div className="card-body p-4">
                {success && (
                  <div className="alert alert-success text-center">
                    {success}
                  </div>
                )}

                <form onSubmit={handleSubmit}>

                  {/* Employee ID */}
                  <div className="form-floating mb-3">
                    <input
                      type="number"
                      className={`form-control text-dark ${errors.empId && "is-invalid"}`}
                      placeholder="Employee ID"
                      name="empId"
                      value={employee.empId}
                      onChange={handleChange}
                    />
                    <label>
                      <i className="bi bi-hash me-2"></i>Employee ID
                    </label>
                    <div className="invalid-feedback">{errors.empId}</div>
                  </div>

                  {/* Name */}
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className={`form-control ${errors.empName && "is-invalid"}`}
                      placeholder="Name"
                      name="empName"
                      value={employee.empName}
                      onChange={handleChange}
                    />
                    <label>
                      <i className="bi bi-person me-2"></i>Name
                    </label>
                    <div className="invalid-feedback">{errors.empName}</div>
                  </div>

                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-floating mb-3">
                        <input
                          type="text"
                          className={`form-control ${errors.designation && "is-invalid"}`}
                          placeholder="Designation"
                          name="designation"
                          value={employee.designation}
                          onChange={handleChange}
                        />
                        <label>
                          <i className="bi bi-briefcase me-2"></i>Designation
                        </label>
                        <div className="invalid-feedback">{errors.designation}</div>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="form-floating mb-3">
                        <input
                          type="text"
                          className={`form-control ${errors.department && "is-invalid"}`}
                          placeholder="Department"
                          name="department"
                          value={employee.department}
                          onChange={handleChange}
                        />
                        <label>
                          <i className="bi bi-building me-2"></i>Department
                        </label>
                        <div className="invalid-feedback">{errors.department}</div>
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="form-floating mb-3">
                    <input
                      type="email"
                      className={`form-control ${errors.email && "is-invalid"}`}
                      placeholder="Email"
                      name="email"
                      value={employee.email}
                      onChange={handleChange}
                    />
                    <label>
                      <i className="bi bi-envelope me-2"></i>Email
                    </label>
                    <div className="invalid-feedback">{errors.email}</div>
                  </div>

                  {/* Phone */}
                  <div className="form-floating mb-4">
                    <input
                      type="text"
                      className={`form-control ${errors.phone && "is-invalid"}`}
                      placeholder="Phone"
                      name="phone"
                      value={employee.phone}
                      onChange={handleChange}
                      maxLength={10}
                    />
                    <label>
                      <i className="bi bi-telephone me-2"></i>Phone
                    </label>
                    <div className="invalid-feedback">{errors.phone}</div>
                  </div>

                  <div className="d-grid">
                    <button className="btn btn-primary btn-lg">
                      <i className="bi bi-save me-2"></i>Save Employee
                    </button>
                  </div>

                </form>
              </div>

              <div className="card-footer text-center small text-muted">
                Employee Management System
              </div>
            </div>
          </div>
        </div>
      </div>
  );
};

export default AddEmployee;
