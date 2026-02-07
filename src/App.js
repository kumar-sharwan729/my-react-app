import logo from './logo.svg';
import './App.css';
import EmployeeList from './components/EmployeeList';
import AddEmployee from './components/AddEmployee';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import FooterComponent from './components/FooterComponent';
import HeaderComponent from './components/HeaderComponent';
import { useState } from 'react';

function App() {

  const [darkMode, setDarkMode] = useState(false);
  return (
    <>
    <BrowserRouter>
      <HeaderComponent
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode(!darkMode)}
      />

      <main className="flex-fill">
      </main>
      <Routes>
        <Route path='/' element = { <EmployeeList/>}></Route>
        <Route path='/empList' element = { <EmployeeList/>}></Route>
        <Route path='/addEmployee' element = { <AddEmployee/>}></Route>

      </Routes>
      
      
      <FooterComponent/>
    </BrowserRouter>
      
    </>
  );
}

export default App;
