import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

function MyCalendar() {
  const [date, setDate] = useState(new Date());

  return (
   <div className="bg-white p-6 rounded-2xl border border-blue-500 shadow-lg">
  <h3 className="font-semibold mb-4">Study Calendar</h3>
  <div className="overflow-hidden rounded-xl">
    <Calendar onChange={setDate} value={date} className="w-full text-gray-700" />
  </div>
</div>
  );
}

export default MyCalendar;
