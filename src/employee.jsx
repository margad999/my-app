// export const EmployeeCard = ({ employee }) => {
//   return (
//     <div className="w-full max-w-sm rounded-2xl border border-gray-300 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
//       <div className="flex items-center gap-4">
//         <img
//           src={employee.image}
//           alt={employee.name}
//           className="h-16 w-16 rounded-full object-cover"
//         />

//         <div>
//           <h2 className="text-lg font-bold text-gray-900">{employee.name}</h2>
//           <p className="text-sm text-gray-500">{employee.position}</p>
//         </div>
//       </div>
//       <div className="mt-5">
//         <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
//           {employee.department}
//         </span>
//       </div>

//       <div className="mt-5 space-y-3 border-t border-gray-100 pt-4">
//         <div className="flex justify-between">
//           <span className="text-sm text-gray-500">Email</span>
//           <span className="text-sm font-medium text-gray-800">
//             {employee.email}
//           </span>
//         </div>

//         <div className="flex justify-between">
//           <span className="text-sm text-gray-500">Age</span>
//           <span className="text-sm font-medium text-gray-800">
//             {employee.age}
//           </span>
//         </div>

//         <div className="flex justify-between">
//           <span className="text-sm text-gray-500">Salary</span>
//           <span className="text-sm font-bold text-gray-900">
//             ${employee.salary.toLocaleString()}
//           </span>
//         </div>
//       </div>

//       <div className="mt-5 border-t border-gray-100 pt-4">
//         <span
//           className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
//             employee.isActive
//               ? "bg-green-100 text-green-700"
//               : "bg-red-100 text-red-700"
//           }`}
//         >
//           <span
//             className={`h-2 w-2 rounded-full ${
//               employee.isActive ? "bg-green-500" : "bg-red-500"
//             }`}
//           />
//           {employee.isActive ? "Active" : "Inactive"}
//         </span>
//       </div>
//     </div>
//   );
// };
