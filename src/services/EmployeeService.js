import axios from "axios";

const REACT_API_BASE_URL =  "http://localhost:8080/api/employees";

export const listOfEmployees = () => axios.get(REACT_API_BASE_URL);

export const addEmployee = () => axios.post(REACT_API_BASE_URL);