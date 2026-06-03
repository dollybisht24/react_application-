import "./App.css";

function App() {
  const student = {
    name: "Dolly",
    course: "B.Tech CSE",
    college: "ABC College",
    email: "dolly@example.com",
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Student Profile</h1>

        <p>
          <strong>Name:</strong> {student.name}
        </p>

        <p>
          <strong>Course:</strong> {student.course}
        </p>

        <p>
          <strong>College:</strong> {student.college}
        </p>

        <p>
          <strong>Email:</strong> {student.email}
        </p>

        <button>Contact Student</button>
      </div>
    </div>
  );
}

export default App;