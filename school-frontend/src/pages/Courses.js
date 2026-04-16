import { useEffect, useState } from "react";
import API from "../api/api";

export default function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    API.get("/courses")
      .then((res) => setCourses(res.data))
      .catch(() => console.log("error cursos"));
  }, []);

  return (
    <div>
      <h2>Cursos</h2>

      {courses.map((c) => (
        <div key={c.id}>
          <h3>{c.titre}</h3>
          <p>{c.description}</p>
        </div>
      ))}
    </div>
  );
}