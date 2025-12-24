import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import StudentList from './components/StudentList';
import StudentDetail from './components/StudentDetail';

function StudentListWrapper() {
  const navigate = useNavigate();

  const handleStudentClick = (studentId) => {
    navigate(`/student/${studentId}`);
  };

  return <StudentList onStudentClick={handleStudentClick} />;
}

function StudentDetailWrapper() {
  const { id } = useParams();
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/');
  };

  return <StudentDetail studentId={id} onBack={handleBack} />;
}

function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <a className="navbar-brand" href="/">EC Student Catalog</a>
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link" href="/">Home</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-vh-100">
        <Header />
        <Routes>
          <Route path="/" element={<StudentListWrapper />} />
          <Route path="/student/:id" element={<StudentDetailWrapper />} />
        </Routes>
      </div>
    </Router>
  );
}
