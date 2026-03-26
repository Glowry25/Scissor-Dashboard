
import { useNavigate } from "react-router-dom";

function CourseCard({ course }) {
  const navigate = useNavigate();

  if (!course) return null;

  return (
    <div
      onClick={() => navigate(`/course/${course.id}`)}
      className="bg-gray-50 p-4 rounded-xl cursor-pointer hover:shadow-md"
    >
      <h3 className="text-sm font-semibold">{course.title}</h3>

      <p className="text-xs text-gray-500 mt-1">
        {course.level} • {course.duration}
      </p>

      <div className="mt-2 h-2 bg-gray-200 rounded-full">
        <div
          className="h-2 bg-blue-500 rounded-full"
          style={{ width: `${course.progress}%` }}
        ></div>
      </div>

      <p className="text-xs text-gray-500 mt-1">
        {course.progress}% complete
      </p>
    </div>
  );
}

export default CourseCard;











// 




import { useParams } from "react-router-dom";
// import { useEffect, useState } from "react";

// function CourseCard() {
//   const { id } = useParams();
//   const [course, setCourse] = useState(null);

//   useEffect(() => {
//     fetch(`https://fakestoreapi.com/products/${id}`)
//       .then((res) => res.json())
//       .then((data) => {
//         console.log("API DATA:", data);
//         // 🔥 replace product with course-style data
//         const courseTitles = [
//           "Frontend: HTML & CSS Basics",
//           "Frontend: JavaScript Essentials",
//           "Frontend: React for Beginners",
//           "Frontend: Tailwind CSS",
//           "Frontend: Responsive Design",
//           "Frontend: TypeScript",
//         ];

//        const newCourse = {
//         ...data,
//         title: courseTitles[id - 1] || "Frontend Course",
//         level: "Intermediate",
//         duration: "6 weeks",
//         instructor: "John Doe",
//       };

//       setCourse(newCourse);
//     })
//     .catch((error) => console.log(error));
// }, [id]);

//   return (
//     <div className="p-6">
//       <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">
//         <img
//           src={course.image}
//           alt={course.title}
//           className="h-60 mx-auto object-contain mb-4"
//         />

//         <h1 className="text-xl font-bold mb-2">{course.title}</h1>

//         <p className="text-sm text-gray-500 mb-2">
//           {course.level} • {course.duration}
//         </p>

//         <p className="text-gray-600 mb-4">{course.description}</p>

//         <p className="text-sm text-gray-500">Instructor: {course.instructor}</p>
//       </div>
//     </div>
//   );
// }

// export default CourseCard;
