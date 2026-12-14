// import { EmployeeCard } from "../employee";

// export default function Home() {
//   const employees = [
//     {
//       id: 1,
//       name: "John Smith",
//       position: "Frontend Developer",
//       department: "Engineering",
//       email: "john.smith@company.com",
//       salary: 4500,
//       age: 28,
//       isActive: true,
//       image: "https://randomuser.me/api/portraits/men/32.jpg",
//     },
//     {
//       id: 2,
//       name: "Emily Johnson",
//       position: "UI/UX Designer",
//       department: "Design",
//       email: "emily.johnson@company.com",
//       salary: 3800,
//       age: 26,
//       isActive: true,
//       image: "https://randomuser.me/api/portraits/women/44.jpg",
//     },
//     {
//       id: 3,
//       name: "Michael Brown",
//       position: "Backend Developer",
//       department: "Engineering",
//       email: "michael.brown@company.com",
//       salary: 5000,
//       age: 32,
//       isActive: true,
//       image: "https://randomuser.me/api/portraits/men/46.jpg",
//     },
//     {
//       id: 4,
//       name: "Sophia Davis",
//       position: "Project Manager",
//       department: "Management",
//       email: "sophia.davis@company.com",
//       salary: 5500,
//       age: 31,
//       isActive: true,
//       image: "https://randomuser.me/api/portraits/women/68.jpg",
//     },
//     {
//       id: 5,
//       name: "Daniel Wilson",
//       position: "QA Engineer",
//       department: "Engineering",
//       email: "daniel.wilson@company.com",
//       salary: 3500,
//       age: 27,
//       isActive: false,
//       image: "https://randomuser.me/api/portraits/men/75.jpg",
//     },
//     {
//       id: 6,
//       name: "Olivia Martinez",
//       position: "HR Specialist",
//       department: "Human Resources",
//       email: "olivia.martinez@company.com",
//       salary: 3200,
//       age: 29,
//       isActive: true,
//       image: "https://randomuser.me/api/portraits/women/32.jpg",
//     },
//     {
//       id: 7,
//       name: "James Anderson",
//       position: "DevOps Engineer",
//       department: "Engineering",
//       email: "james.anderson@company.com",
//       salary: 5200,
//       age: 34,
//       isActive: true,
//       image: "https://randomuser.me/api/portraits/men/22.jpg",
//     },
//     {
//       id: 8,
//       name: "Isabella Taylor",
//       position: "Marketing Manager",
//       department: "Marketing",
//       email: "isabella.taylor@company.com",
//       salary: 4200,
//       age: 30,
//       isActive: true,
//       image: "https://randomuser.me/api/portraits/women/56.jpg",
//     },
//     {
//       id: 9,
//       name: "William Thomas",
//       position: "Product Designer",
//       department: "Design",
//       email: "william.thomas@company.com",
//       salary: 4000,
//       age: 25,
//       isActive: false,
//       image: "https://randomuser.me/api/portraits/men/11.jpg",
//     },
//     {
//       id: 10,
//       name: "Ava Garcia",
//       position: "Data Analyst",
//       department: "Analytics",
//       email: "ava.garcia@company.com",
//       salary: 3900,
//       age: 27,
//       isActive: true,
//       image: "https://randomuser.me/api/portraits/women/12.jpg",
//     },
//   ];

//   return (
//     <div className="min-h-screen w-full bg-white">
//       <h1 className="my-4 text-center text-2xl font-bold text-black">
//         Employees
//       </h1>
//       <div className="m-auto flex max-w-7xl flex-wrap gap-4">
//         {employees.map((emp) => (
//           <EmployeeCard key={emp.id} employee={emp} />
//         ))}
//       </div>
//     </div>
//   );
// }
// "use client";
// import { useState } from "react";

// const AdminPage = () => {
//   const [number, setNumber] = useState(0);

//   const nemehNumber = () => {
//     setNumber(number + 1);
//   };

//   const hasahNumber = () => {
//     setNumber(number - 1);
//   };
//   const resetNumber = () => {
//     setNumber(number === number);
//   };

//   return (
//     <div>
//       <p>{number}</p>
//       <button onClick={() => setNumber(number === 10 ? 10 : number + 1)}>
//         +1
//       </button>
//       <button onClick={() => setNumber(number === number)}> reset</button>
//       <button onClick={() => setNumber(number === 0 ? number : number - 1)}>
//         -1
//       </button>
//     </div>
//   );
// };
// export default AdminPage;
// "use client";
// import React, { useState } from "react";

// function home() {
//   const [isDark, setIsDark] = useState(false);

//   const changeColor = () => {
//     setIsDark(!isDark);
//   };

//   return (
//     <div
//       style={{
//         backgroundColor: isDark ? "#000000" : "#ffffff",
//         color: isDark ? "#ffffff" : "#000000",
//         height: "100vh",
//         display: "flex",
//         flexDirection: "column",
//         justifyContent: "center",
//         alignItems: "center",
//         transition: "all 0.3s ease",
//       }}
//     >
//       <h1>{isDark ? " (Dark Mode)" : " (Light Mode)"}</h1>

//       <button
//         onClick={changeColor}
//         style={{
//           padding: "10px 20px",
//           fontSize: "16px",
//           cursor: "pointer",
//           backgroundColor: isDark ? "#ffffff" : "#000000",
//           color: isDark ? "#000000" : "#ffffff",
//           border: "none",
//           borderRadius: "5px",
//         }}
//       >
//         change color
//       </button>
//     </div>
//   );
// }
// export default home;

// "use client";

// import { useState } from "react";

// export default function ColorBox() {
//   const [boxColor, setBoxColor] = useState("white");

//   return (
//     <div style={{ padding: "20px", textAlign: "center" }}>
//       <div
//         style={{
//           width: "200px",
//           height: "200px",
//           backgroundColor: boxColor,
//           margin: "0 auto 20px",
//           borderRadius: "8px",
//           transition: "background-color 0.4s ease",
//         }}
//       />

//       <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
//         <button
//           className="p2 rounded-xl bg-green-600"
//           onClick={() => setBoxColor("green")}
//         >
//           nogoon
//         </button>
//         <button
//           className="p2 rounded-xl bg-red-800 "
//           onClick={() => setBoxColor("darkred")}
//         >
//           ulaan
//         </button>
//         <button
//           className="p2 rounded-xl bg-blue-700"
//           onClick={() => setBoxColor("blue")}
//         >
//           tsenher
//         </button>
//       </div>
//       <button onClick={() => setBoxColor("white")}> reset</button>
//     </div>
//   );
// }
// "use client";

// import { useState } from "react";
// const AdminPage = () => {
//   const [name, setName] = useState("");

//   const nerUurchluh = (event) => {
//     console.log("bichlee!", event.target.value);
//     setName(event.target.value);
//   };
//   return (
//     <div className="min-h-screen w-full bg-white text-black flex justify-center items-center flex-col">
//       <input
//         onChange={nerUurchluh}
//         placeholder="ta neree bicnu"
//         type="text"
//         className="bg-slate 100 rounded-sm border p-2 text-xl"
//
//       <h1 className="text-2xl">{name}</h1>
//     </div>
//   );
// };

// export default AdminPage;
// "use client";

// import { useState } from "react";

// const AdminPage = () => {
//   const [text, setText] = useState("");
//   const maxLimit = 20;

//   const textUurchluh = (event) => {
//     setText(event.target.value);
//   };
//   const isOverLimit = text.length >= maxLimit;

//   return (
//     <div className="min-h-screen w-full bg-white text-black flex justify-center items-center flex-col gap-2">
//       <div className="w-80 flex flex-col">
//         <input
//           maxLength={maxLimit}
//           onChange={textUurchluh}
//           placeholder="type an text here!"
//           type={text}
//           className={`bg-slate-100 rounded-sm border p-2 text-lg outline-none ${
//             isOverLimit ? "border-red-500" : "border-green-600"
//           }`}
//         />
//         <h1>
//           {text.length}/{maxLimit}
//         </h1>
//       </div>
//     </div>
//   );
// };

// export default AdminPage;
"use client";
import { useState } from "react";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("All");

  const addTodo = () => {
    if (!text.trim()) return;
    setTodos([
      { id: Date.now(), name: text.trim(), isCompleted: false },
      ...todos,
    ]);
    setText("");
  };

  const toggleTodo = (id) =>
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, isCompleted: !t.isCompleted } : t,
      ),
    );

  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));

  const shown = todos.filter((t) => {
    if (filter === "Active") return !t.isCompleted;
    if (filter === "Completed") return t.isCompleted;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#ebf0eb] flex items-center justify-center p-4 text-[#283d36]">
      <main className="w-full max-w-[646px] bg-white rounded-3xl shadow-xl pb-3">
        <div className="p-8">
          <h1 className="text-2xl font-bold mb-6">My tasks.</h1>

          <div className="flex gap-2 p-2 bg-[#f6f8f7] border border-gray-200 rounded-2xl">
            <input
              className="flex-1 min-w-0 px-4 rounded-xl bg-transparent outline-none focus:bg-white"
              placeholder="Plan this weeks project?"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button
              onClick={addTodo}
              disabled={!text.trim()}
              className="h-12 px-5 rounded-xl text-sm font-semibold bg-[#3a6b54] text-white disabled:bg-[#dce4df] disabled:text-gray-500"
            >
              + Add task
            </button>
          </div>
          <p className="mt-3 text-right text-xs text-gray-400">
            ↵ Enter to add a task
          </p>
        </div>

        <div className="flex items-center gap-7 px-8 border-b border-gray-100 text-sm font-medium">
          {["All", "Active", "Completed"].map((name) => (
            <button
              key={name}
              onClick={() => setFilter(name)}
              className={`pb-3 border-b-2 ${
                filter === name
                  ? "border-[#3a6b54] text-[#3a6b54]"
                  : "border-transparent text-gray-400"
              }`}
            >
              {name}
            </button>
          ))}
          <span className="ml-auto mb-3 px-2 rounded-md bg-gray-100 text-xs">
            {shown.length}
          </span>
        </div>

        {shown.length === 0 ? (
          <div className="py-16 text-center text-sm text-gray-400">
            <p className="font-semibold text-[#283d36] mb-2">
              {todos.length === 0 ? "Your list starts here" : "No tasks here"}
            </p>
            {todos.length === 0 && <p>Add your first task above.</p>}
          </div>
        ) : (
          <div className="px-5 pt-2">
            {shown.map((todo) => (
              <div
                key={todo.id}
                className={`flex items-center gap-5 px-5 py-4 rounded-xl ${todo.isCompleted ? "bg-gray-50" : ""}`}
              >
                <button
                  onClick={() => toggleTodo(todo.id)}
                  aria-label="Toggle task"
                  className={`w-5 h-5 shrink-0 rounded-full border text-xs text-white ${
                    todo.isCompleted
                      ? "bg-[#4d8066] border-[#4d8066]"
                      : "border-gray-300"
                  }`}
                >
                  {todo.isCompleted && "✓"}
                </button>
                <span
                  className={`flex-1 text-sm ${todo.isCompleted ? "line-through text-gray-400" : ""}`}
                >
                  {todo.name}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="px-3 py-1 rounded-lg border border-red-200 text-xs font-medium text-red-500 hover:bg-red-500 hover:text-white"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
