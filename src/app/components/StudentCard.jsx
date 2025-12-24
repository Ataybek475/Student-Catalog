import React from 'react';

const StudentCard = ({ student, onClick }) => {
  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
      <div className="card h-100 shadow-sm" style={{ cursor: 'pointer' }} onClick={onClick}>
        <div className="card-body text-center">
          <img
            src={student.image}
            alt={student.fullName}
            className="rounded-circle mb-3"
            style={{ width: '120px', height: '120px', objectFit: 'cover' }}
          />
          <h5 className="card-title mb-2">{student.fullName}</h5>
          <p className="text-muted mb-2">Group: {student.group}</p>
          <div className="d-flex justify-content-center gap-2 mb-3">
            <span className="badge bg-primary">Year {student.year}</span>
            <span className="badge bg-success">{student.gpa}</span>
          </div>
          <button className="btn btn-primary btn-sm w-100">View details</button>
        </div>
      </div>
    </div>
  );
};

export default StudentCard;
