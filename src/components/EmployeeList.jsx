import React, { useEffect, useState } from 'react'
import { listOfEmployees } from '../services/EmployeeService'

const EmployeeList = () => {

  const [employees, setEmployees] = useState([])
  const [search, setSearch] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const recordsPerPage = 10

  useEffect(() => {
    listOfEmployees().then(res => {
      setEmployees(res.data)
    })
  }, [])

  // 🔍 Search filter
  const filteredEmployees = employees.filter(emp =>
    emp.empName.toLowerCase().includes(search.toLowerCase()) ||
    emp.department.toLowerCase().includes(search.toLowerCase()) ||
    emp.empId.toString().includes(search) || 
    emp.designation.toLowerCase().includes(search.toLowerCase) || 
    emp.phone.includes(search) || 
    emp.email.toLowerCase().includes(search.toLowerCase)
  )

  // Pagination logic
  const lastIndex = currentPage * recordsPerPage
  const firstIndex = lastIndex - recordsPerPage
  const paginatedEmployees = filteredEmployees.slice(firstIndex, lastIndex)

  const totalPages = Math.ceil(filteredEmployees.length / recordsPerPage)

  return (
    <div className="container my-2">

      <div className="card shadow-sm">
        <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Employee List</h5>

          {/* 🔍 Search Box */}
          <input
            type="text"
            className="form-control w-25"
            placeholder="Search..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setCurrentPage(1)
            }}
          />
        </div>

        <div className="card-body p-0">
          <table className="table table-striped table-dark table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Designation</th>
                <th>Department</th>
                <th>Email</th>
                <th>Phone</th>
              </tr>
            </thead>
            <tbody>
              {
                paginatedEmployees.length > 0 ? (
                  paginatedEmployees.map(emp => (
                    <tr key={emp.empId}>
                      <td>{emp.empId}</td>
                      <td>{emp.empName}</td>
                      <td>{emp.designation}</td>
                      <td>{emp.department}</td>
                      <td>{emp.email}</td>
                      <td>{emp.phone}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center text-muted py-3">
                      No records found
                    </td>
                  </tr>
                )
              }
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="card-footer d-flex justify-content-between align-items-center">
          <span className="text-muted">
            Page {currentPage} of {totalPages || 1}
          </span>

          <div>
            <button
              className="btn btn-outline-secondary btn-sm me-2"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Previous
            </button>

            <button
              className="btn btn-outline-secondary btn-sm"
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Next
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default EmployeeList
