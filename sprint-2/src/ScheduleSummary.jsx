import React from "react";

const ScheduleSummary = ({ selectedCourses, onRemoveCourse }) => {
  //   const totalCreditsCount = selectedCourses.reduce((item) => 4 * item);

  if (selectedCourses.length === 0) {
    return <h2>No courses selected yet.</h2>;
  }

  // This is the code for the Overload Warning, I was not able to test it out because of the error with totalCreditsCount.
  // If I had more time I would fix the reduce and make the warning disappear automatically.
  //   if (totalCreditsCount > 16) {
  //     return <h2>Warning: Credit overload (exceeds 16 credits)</h2>;
  //   }

  return (
    <ul>
      {/* If I had more time, I would have fixed the console error that says selectedCourses.map is not a function */}
      {selectedCourses.map((course) => (
        <li key={course.id}>
          <span>
            <strong>{course.code}</strong> — {course.title} ({course.credits}{" "}
            cr)
          </span>
          <button onClick={() => onRemoveCourse(course)}>Remove</button>
        </li>
      ))}
    </ul>
  );
};

export default ScheduleSummary;
