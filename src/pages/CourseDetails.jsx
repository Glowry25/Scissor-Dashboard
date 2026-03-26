import { useParams } from "react-router-dom";
import Html from "../assets/Html.jpg";
import js from "../assets/js.png";
import reactImage from "../assets/reactImage.jpg";
import tailwindcss from "../assets/tailwindcss.jpg";
import responsiveDesign from "../assets/responsiveDesign.jpg";
import typescript from "../assets/typescript.jpg";

function CourseDetails() {
  const { id } = useParams();

  const courseData = [
    {
      title: "Frontend: HTML & CSS",
      image: Html,
      description:
        "HTML is the markup language that you surround content with,to tell browsers about headings, lists, tables, and more. CSS is the stylesheet language that you style the page with, to tell browsers to change the color, font, layout, and more",
    },
    {
      title: "Frontend: JavaScript",
      image: js,
      description: "Understand JavaScript fundamentals and logic.",
    },
    {
      title: "Frontend: React",
      image: reactImage,
      description: "Build modern UI with React.",
    },
    {
      title: "Frontend: Tailwind CSS",
      image: tailwindcss,
      description: "Style faster using Tailwind.",
    },
    {
      title: "Responsive Design",
      image: responsiveDesign,
      description: "Make websites mobile-friendly.",
    },
    {
      title: "TypeScript",
      image: typescript,
      description: "Write safer JavaScript with types.",
    },
  ];

  const index = Number(id) - 1;
  const course = courseData[index];

  if (!course) return <p>Course not found</p>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">
        <img
          src={course.image}
          alt={course.title}
          className="h-60 mx-auto object-contain mb-4"
        />

        <h1 className="text-xl text-blue-500 font-bold mb-2">{course.title}</h1>

        <p className="text-gray-600 mb-4">{course.description}</p>
        <button className="mt-6 w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl font-medium transition">
          Start Course
        </button>
      </div>
    </div>
  );
}

export default CourseDetails;


