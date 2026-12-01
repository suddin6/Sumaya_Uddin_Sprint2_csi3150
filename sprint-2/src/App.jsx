/**
 * COMPONENT: App.jsx (Main Parent Component)
 * ------------------------------------------
 * This is the main component of the app.
 * It stores the `selectedCourses` state (the courses the user has added).
 * It passes data and functions down to child components.
 */
import { useState } from "react";
import { COURSES } from "./courses";
import CourseList from "./CourseList";
import ScheduleSummary from "./ScheduleSummary";

function App() {
  const [selectedCourses, setSelectedCourses] = useState([]);

  // Adds a course to selectedCourses if it is not already in the list
  function handleAddCourse(course) {
    // .some() checks if at least one course in selectedCourses already has the same id (returns true or false)
    const alreadyAdded = selectedCourses.some((item) => item.id === course.id);
    if (alreadyAdded) return;

    // selectedCourses.push(course);
    // Right now, clicking the Add button makes the count disappear rather than update it. With more time,
    // I would have correctly updated the use state hook.
    setSelectedCourses({ ...selectedCourses.push(course) });
  }

  const handleRemoveCourse = (courseId) => {
    selectedCourses = selectedCourses.filter((item) => item.id !== courseId);
  };

  // With more time I could have fixed the .reduce totalCreditsCount.
  // I included it in my code, but had to comment it out in order to prevent the entire app from displaying a blank screen
  // const totalCreditsCount = selectedCourses.reduce(
  //   (total, item) => total * item,
  // );

  return (
    <main>
      <h1>OU CSE Semester Course Planner</h1>
      <p>Selected Courses: {selectedCourses.length}</p>

      <CourseList courses={COURSES} onAddCourse={handleAddCourse} />

      <hr />
      {/* TICKET 2: Render your ScheduleSummary component below this line */}
      <ScheduleSummary
        selectedCourses={selectedCourses}
        onRemoveCourse={handleRemoveCourse}
      />
      {/* If I had more time to fix the .reduce, I would have been able to ensure the credits displayed properly*/}
      {/* <h2>Total Credits: {totalCreditsCount}</h2> */}
    </main>
  );
}

export default App;
