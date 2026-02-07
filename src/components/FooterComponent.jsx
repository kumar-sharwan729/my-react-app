import React from "react";

const FooterComponent = () => {
  return (
    <footer className="bg-dark text-white py-3">
      <div className="container text-center">
        <small>
          © {new Date().getFullYear()} Employee Management System | Built with
          React & Spring Boot
        </small>
      </div>
    </footer>
  );
};

export default FooterComponent;
