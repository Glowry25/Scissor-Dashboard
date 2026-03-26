import Sidebar from "../components/Sidebar";
import NavigationBar from "../components/NavigationBar";
import CourseCard from "../components/CourseCard";
import Chart from "../components/Charts";
import Calendar from "../components/MyCalendar";
import { useState } from "react";
import { useEffect } from "react";

function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        const courseTemplates = [
          {
            title: "Frontend: HTML & CSS Basics",
            level: "Beginner",
            duration: "4 weeks",
          },
          {
            title: "Frontend: JavaScript Essentials",
            level: "Beginner",
            duration: "4 weeks",
          },
          {
            title: "Frontend: React for Beginners",
            level: "Intermediate",
            duration: "5 weeks",
          },
          {
            title: "Frontend: Tailwind CSS",
            level: "Intermediate",
            duration: "3 weeks",
          },
          {
            title: "Frontend: Responsive Design",
            level: "Beginner",
            duration: "2 weeks",
          },
          {
            title: "Frontend: TypeScript",
            level: "Intermediate",
            duration: "5 weeks",
          },
        ];

        const newCourses = data.slice(0, 6).map((item, index) => ({
          id: item.id,
          image: item.image,
          description: item.description,
          title: courseTemplates[index].title,
          level: courseTemplates[index].level,
          duration: courseTemplates[index].duration,
          progress: Math.floor(Math.random() * 100),
        }));

        setCourses(newCourses);
      });
  }, []);

  return (
    <div className="flex bg-gray-100 min-h-screen">
      
      <div>
        <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
      </div>

    
      <div className="flex-1 flex flex-col gap-6 p-4">
        <NavigationBar setIsOpen={setIsOpen} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
       
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h3 className="font-semibold mb-4">My Frontend Courses</h3>

              <div className="grid sm:grid-cols-2 gap-4">
                {courses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h3 className="font-semibold mb-2">Recent Activity</h3>
              <p className="text-sm text-gray-500">
                You completed "React Basics"
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <Chart />
            <Calendar />

            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h3 className="font-semibold mb-2">Upcoming Assignment</h3>
              <p className="text-sm text-gray-500">Build a responsive navbar</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
