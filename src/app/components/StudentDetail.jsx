import React from 'react';
import students from '../../data/students';

const StudentDetail = ({ studentId, onBack }) => {
  const student = students.find(s => s.id === parseInt(studentId));

  if (!student) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger" role="alert">
          Student not found
        </div>
        <button className="btn btn-primary" onClick={onBack}>
          Back to list
        </button>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="card shadow-lg">
            <div className="card-body text-center p-5">
              <img
                src={student.image}
                alt={student.fullName}
                className="rounded-circle mb-4 img-fluid"
                style={{ width: '200px', height: '200px', objectFit: 'cover' }}
              />
              
              <h2 className="card-title mb-4">{student.fullName}</h2>
              
              <div className="row text-start mb-3">
                <div className="col-6">
                  <p className="mb-2"><strong>ID:</strong></p>
                  <p className="mb-2"><strong>Full Name:</strong></p>
                  <p className="mb-2"><strong>Group:</strong></p>
                  <p className="mb-2"><strong>Year:</strong></p>
                  <p className="mb-2"><strong>GPA:</strong></p>
                </div>
                <div className="col-6">
                  <p className="mb-2">{student.id}</p>
                  <p className="mb-2">{student.fullName}</p>
                  <p className="mb-2">{student.group}</p>
                  <p className="mb-2">{student.year}</p>
                  <p className="mb-2">
                    <span className="badge bg-success">{student.gpa}</span>
                  </p>
                </div>
              </div>
              
              <div className="mt-4">
                <button className="btn btn-primary btn-lg" onClick={onBack}>
                  Back to list
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetail;
