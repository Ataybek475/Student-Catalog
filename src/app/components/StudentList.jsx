import React, { useState } from 'react';
import StudentCard from './StudentCard';
import students from '../../data/students';

const StudentList = ({ onStudentClick }) => {
  const [displayCount, setDisplayCount] = useState(10);

  const handleSeeMore = () => {
    setDisplayCount(20);
  };

  const displayedStudents = students.slice(0, displayCount);

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="display-4 mb-3">Student Catalog</h1>
        <p className="lead text-muted">Browse student profiles and view detailed information.</p>
        <p className="text-secondary">Showing {displayedStudents.length} of {students.length} students</p>
      </div>

      <div className="row">
        {displayedStudents.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            onClick={() => onStudentClick(student.id)}
          />
        ))}
      </div>

      {displayCount < students.length && (
        <div className="text-center mt-4">
          <button className="btn btn-primary btn-lg" onClick={handleSeeMore}>
            See more
          </button>
        </div>
      )}
    </div>
  );
};

export default StudentList;
