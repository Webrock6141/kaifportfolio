import Home from './components/Home';


function App() {
  return(
    <>
      <Home />
    </>
  );
}

export default App;
// import React, { useState, useRef, useEffect } from 'react';
// import { Camera, UserCheck, Users, Calendar, Clock, Eye, CheckCircle, XCircle, Download } from 'lucide-react';

// const IrisAttendanceSystem = () => {
//   const [currentView, setCurrentView] = useState('home');
//   const [employees, setEmployees] = useState([
//     { id: 1, name: 'John Doe', department: 'IT', irisData: 'IRIS_001', status: 'active' },
//     { id: 2, name: 'Jane Smith', department: 'HR', irisData: 'IRIS_002', status: 'active' },
//     { id: 3, name: 'Mike Johnson', department: 'Finance', irisData: 'IRIS_003', status: 'active' },
//     { id: 4, name: 'Sarah Williams', department: 'Marketing', irisData: 'IRIS_004', status: 'active' }
//   ]);
  
//   const [attendanceRecords, setAttendanceRecords] = useState([]);
//   const [scanning, setScanning] = useState(false);
//   const [scanResult, setScanResult] = useState(null);
//   const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
//   const [newEmployee, setNewEmployee] = useState({ name: '', department: '' });
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);
//   const streamRef = useRef(null);

//   const startCamera = async () => {
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({ 
//         video: { facingMode: 'user', width: 640, height: 480 } 
//       });
//       if (videoRef.current) {
//         videoRef.current.srcObject = stream;
//         streamRef.current = stream;
//       }
//     } catch (err) {
//       console.error('Camera access denied:', err);
//       alert('Please allow camera access for iris scanning');
//     }
//   };

//   const stopCamera = () => {
//     if (streamRef.current) {
//       streamRef.current.getTracks().forEach(track => track.stop());
//       streamRef.current = null;
//     }
//   };

//   useEffect(() => {
//     if (currentView === 'scan') {
//       startCamera();
//     } else {
//       stopCamera();
//     }
//     return () => stopCamera();
//   }, [currentView]);

//   const simulateIrisScan = () => {
//     setScanning(true);
//     setScanResult(null);

//     // Simulate iris scanning process
//     setTimeout(() => {
//       // Randomly select an employee for demo purposes
//       const randomEmployee = employees[Math.floor(Math.random() * employees.length)];
//       const currentTime = new Date();
//       const timeString = currentTime.toLocaleTimeString();
//       const dateString = currentTime.toISOString().split('T')[0];

//       // Check if already marked today
//       const alreadyMarked = attendanceRecords.find(
//         record => record.employeeId === randomEmployee.id && record.date === dateString
//       );

//       if (alreadyMarked) {
//         setScanResult({
//           success: false,
//           message: 'Already marked attendance today',
//           employee: randomEmployee,
//           time: timeString
//         });
//       } else {
//         const newRecord = {
//           id: Date.now(),
//           employeeId: randomEmployee.id,
//           employeeName: randomEmployee.name,
//           department: randomEmployee.department,
//           date: dateString,
//           time: timeString,
//           status: 'Present'
//         };

//         setAttendanceRecords(prev => [newRecord, ...prev]);
//         setScanResult({
//           success: true,
//           message: 'Attendance marked successfully',
//           employee: randomEmployee,
//           time: timeString
//         });
//       }
//       setScanning(false);
//     }, 2000);
//   };

//   const registerEmployee = () => {
//     if (newEmployee.name && newEmployee.department) {
//       const irisData = `IRIS_${String(employees.length + 1).padStart(3, '0')}`;
//       const employee = {
//         id: employees.length + 1,
//         name: newEmployee.name,
//         department: newEmployee.department,
//         irisData: irisData,
//         status: 'active'
//       };
//       setEmployees(prev => [...prev, employee]);
//       setNewEmployee({ name: '', department: '' });
//       alert(`Employee registered successfully!\nIris ID: ${irisData}`);
//     }
//   };

//   const getTodayAttendance = () => {
//     const today = new Date().toISOString().split('T')[0];
//     return attendanceRecords.filter(record => record.date === today);
//   };

//   const getAttendanceByDate = () => {
//     return attendanceRecords.filter(record => record.date === selectedDate);
//   };

//   const exportReport = () => {
//     const records = getAttendanceByDate();
//     const csv = [
//       ['Employee Name', 'Department', 'Date', 'Time', 'Status'],
//       ...records.map(r => [r.employeeName, r.department, r.date, r.time, r.status])
//     ].map(row => row.join(',')).join('\n');
    
//     const blob = new Blob([csv], { type: 'text/csv' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `attendance_${selectedDate}.csv`;
//     a.click();
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
//       {/* Header */}
//       <div className="bg-indigo-600 text-white shadow-lg">
//         <div className="container mx-auto px-4 py-6">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center space-x-3">
//               <Eye className="w-10 h-10" />
//               <div>
//                 <h1 className="text-3xl font-bold">Iris Recognition</h1>
//                 <p className="text-indigo-200 text-sm">Attendance Management System</p>
//               </div>
//             </div>
//             <div className="text-right">
//               <div className="text-sm text-indigo-200">Today's Date</div>
//               <div className="text-xl font-semibold">{new Date().toLocaleDateString()}</div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Navigation */}
//       <div className="bg-white shadow-md">
//         <div className="container mx-auto px-4">
//           <div className="flex space-x-1">
//             {['home', 'scan', 'register', 'records'].map(view => (
//               <button
//                 key={view}
//                 onClick={() => setCurrentView(view)}
//                 className={`px-6 py-4 font-semibold transition-colors ${
//                   currentView === view
//                     ? 'bg-indigo-600 text-white border-b-4 border-indigo-700'
//                     : 'text-gray-600 hover:bg-gray-100'
//                 }`}
//               >
//                 {view.charAt(0).toUpperCase() + view.slice(1)}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="container mx-auto px-4 py-8">
//         {/* Home View */}
//         {currentView === 'home' && (
//           <div className="space-y-6">
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//               <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-blue-500">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-gray-500 text-sm font-semibold">Total Employees</p>
//                     <p className="text-4xl font-bold text-gray-800 mt-2">{employees.length}</p>
//                   </div>
//                   <Users className="w-12 h-12 text-blue-500" />
//                 </div>
//               </div>

//               <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-green-500">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-gray-500 text-sm font-semibold">Present Today</p>
//                     <p className="text-4xl font-bold text-gray-800 mt-2">{getTodayAttendance().length}</p>
//                   </div>
//                   <UserCheck className="w-12 h-12 text-green-500" />
//                 </div>
//               </div>

//               <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-purple-500">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-gray-500 text-sm font-semibold">Attendance Rate</p>
//                     <p className="text-4xl font-bold text-gray-800 mt-2">
//                       {employees.length > 0 ? Math.round((getTodayAttendance().length / employees.length) * 100) : 0}%
//                     </p>
//                   </div>
//                   <Calendar className="w-12 h-12 text-purple-500" />
//                 </div>
//               </div>
//             </div>

//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <h2 className="text-2xl font-bold text-gray-800 mb-4">Today's Attendance</h2>
//               <div className="overflow-x-auto">
//                 <table className="w-full">
//                   <thead className="bg-gray-50">
//                     <tr>
//                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
//                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
//                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
//                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-gray-200">
//                     {getTodayAttendance().map(record => (
//                       <tr key={record.id} className="hover:bg-gray-50">
//                         <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{record.employeeName}</td>
//                         <td className="px-6 py-4 whitespace-nowrap text-gray-600">{record.department}</td>
//                         <td className="px-6 py-4 whitespace-nowrap text-gray-600">{record.time}</td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
//                             {record.status}
//                           </span>
//                         </td>
//                       </tr>
//                     ))}
//                     {getTodayAttendance().length === 0 && (
//                       <tr>
//                         <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
//                           No attendance records for today
//                         </td>
//                       </tr>
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Scan View */}
//         {currentView === 'scan' && (
//           <div className="max-w-2xl mx-auto">
//             <div className="bg-white rounded-xl shadow-lg p-8">
//               <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Iris Scanner</h2>
              
//               <div className="relative bg-gray-900 rounded-lg overflow-hidden mb-6" style={{ height: '400px' }}>
//                 <video
//                   ref={videoRef}
//                   autoPlay
//                   playsInline
//                   className="w-full h-full object-cover"
//                 />
//                 <canvas ref={canvasRef} className="hidden" />
                
//                 {/* Scanning overlay */}
//                 <div className="absolute inset-0 flex items-center justify-center">
//                   <div className="relative">
//                     <div className="w-48 h-48 border-4 border-indigo-500 rounded-full animate-pulse"></div>
//                     <div className="absolute inset-0 flex items-center justify-center">
//                       <Eye className="w-20 h-20 text-indigo-500" />
//                     </div>
//                   </div>
//                 </div>

//                 {scanning && (
//                   <div className="absolute inset-0 bg-indigo-600 bg-opacity-30 flex items-center justify-center">
//                     <div className="text-white text-xl font-semibold animate-pulse">Scanning Iris...</div>
//                   </div>
//                 )}
//               </div>

//               <button
//                 onClick={simulateIrisScan}
//                 disabled={scanning}
//                 className={`w-full py-4 rounded-lg font-semibold text-lg transition-all ${
//                   scanning
//                     ? 'bg-gray-400 cursor-not-allowed'
//                     : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg hover:shadow-xl'
//                 }`}
//               >
//                 {scanning ? 'Scanning...' : 'Start Iris Scan'}
//               </button>

//               {scanResult && (
//                 <div className={`mt-6 p-6 rounded-lg ${
//                   scanResult.success ? 'bg-green-50 border-2 border-green-500' : 'bg-red-50 border-2 border-red-500'
//                 }`}>
//                   <div className="flex items-center space-x-3 mb-3">
//                     {scanResult.success ? (
//                       <CheckCircle className="w-8 h-8 text-green-600" />
//                     ) : (
//                       <XCircle className="w-8 h-8 text-red-600" />
//                     )}
//                     <h3 className={`text-xl font-bold ${scanResult.success ? 'text-green-800' : 'text-red-800'}`}>
//                       {scanResult.message}
//                     </h3>
//                   </div>
//                   <div className="space-y-2 text-gray-700">
//                     <p><strong>Employee:</strong> {scanResult.employee.name}</p>
//                     <p><strong>Department:</strong> {scanResult.employee.department}</p>
//                     <p><strong>Time:</strong> {scanResult.time}</p>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         )}

//         {/* Register View */}
//         {currentView === 'register' && (
//           <div className="max-w-2xl mx-auto">
//             <div className="bg-white rounded-xl shadow-lg p-8">
//               <h2 className="text-2xl font-bold text-gray-800 mb-6">Register New Employee</h2>
              
//               <div className="space-y-6">
//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">Employee Name</label>
//                   <input
//                     type="text"
//                     value={newEmployee.name}
//                     onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })}
//                     className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:outline-none"
//                     placeholder="Enter full name"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">Department</label>
//                   <select
//                     value={newEmployee.department}
//                     onChange={(e) => setNewEmployee({ ...newEmployee, department: e.target.value })}
//                     className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:outline-none"
//                   >
//                     <option value="">Select Department</option>
//                     <option value="IT">IT</option>
//                     <option value="HR">HR</option>
//                     <option value="Finance">Finance</option>
//                     <option value="Marketing">Marketing</option>
//                     <option value="Operations">Operations</option>
//                     <option value="Sales">Sales</option>
//                   </select>
//                 </div>

//                 <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
//                   <p className="text-sm text-blue-800">
//                     <strong>Note:</strong> After registration, the employee should complete iris scanning to activate their account.
//                   </p>
//                 </div>

//                 <button
//                   onClick={registerEmployee}
//                   className="w-full bg-indigo-600 text-white py-4 rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl"
//                 >
//                   Register Employee
//                 </button>
//               </div>

//               <div className="mt-8">
//                 <h3 className="text-lg font-bold text-gray-800 mb-4">Registered Employees</h3>
//                 <div className="space-y-3">
//                   {employees.map(emp => (
//                     <div key={emp.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
//                       <div>
//                         <p className="font-semibold text-gray-800">{emp.name}</p>
//                         <p className="text-sm text-gray-600">{emp.department} • {emp.irisData}</p>
//                       </div>
//                       <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
//                         {emp.status}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Records View */}
//         {currentView === 'records' && (
//           <div className="bg-white rounded-xl shadow-lg p-8">
//             <div className="flex items-center justify-between mb-6">
//               <h2 className="text-2xl font-bold text-gray-800">Attendance Records</h2>
//               <div className="flex items-center space-x-4">
//                 <input
//                   type="date"
//                   value={selectedDate}
//                   onChange={(e) => setSelectedDate(e.target.value)}
//                   className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:outline-none"
//                 />
//                 <button
//                   onClick={exportReport}
//                   className="flex items-center space-x-2 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
//                 >
//                   <Download className="w-5 h-5" />
//                   <span>Export</span>
//                 </button>
//               </div>
//             </div>

//             <div className="overflow-x-auto">
//               <table className="w-full">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-200">
//                   {getAttendanceByDate().map(record => (
//                     <tr key={record.id} className="hover:bg-gray-50">
//                       <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{record.employeeName}</td>
//                       <td className="px-6 py-4 whitespace-nowrap text-gray-600">{record.department}</td>
//                       <td className="px-6 py-4 whitespace-nowrap text-gray-600">{record.date}</td>
//                       <td className="px-6 py-4 whitespace-nowrap text-gray-600">{record.time}</td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
//                           {record.status}
//                         </span>
//                       </td>
//                     </tr>
//                   ))}
//                   {getAttendanceByDate().length === 0 && (
//                     <tr>
//                       <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
//                         No attendance records for selected date
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default IrisAttendanceSystem;