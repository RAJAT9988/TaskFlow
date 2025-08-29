// import React, { useState } from "react";
// import "./App.css";

// function App() {
//   const [task, setTask] = useState("");
//   const [todos, setTodos] = useState([]);
//   const [folders, setFolders] = useState([]);
//   const [selectedFolder, setSelectedFolder] = useState(null);

//   const addTask = (e) => {
//     e.preventDefault();
//     if (task.trim() === "") return;

//     const now = new Date();
//     const timestamp = now.toLocaleString();

//     const newTask = { text: task, time: timestamp, completed: false };
//     setTodos([...todos, newTask]);
//     setTask("");
//   };

//   const deleteTask = (index) => {
//     const newTodos = todos.filter((_, i) => i !== index);
//     setTodos(newTodos);
//   };

//   const toggleComplete = (index) => {
//     const newTodos = [...todos];
//     newTodos[index].completed = !newTodos[index].completed;
//     setTodos(newTodos);
//   };

//   const collectTasks = () => {
//     if (todos.length === 0) return;

//     const folderName = prompt("Enter folder name:") || `Folder ${folders.length + 1}`;
//     const newFolder = { name: folderName, tasks: todos, id: Date.now() };

//     setFolders([...folders, newFolder]);
//     setTodos([]);
//   };

//   const deleteFolder = (folderId, e) => {
//     e.stopPropagation();
//     const newFolders = folders.filter(folder => folder.id !== folderId);
//     setFolders(newFolders);
//     if (selectedFolder && selectedFolder.id === folderId) {
//       setSelectedFolder(null);
//     }
//   };

//   return (
//     <div className="app-container">
//       {/* Header */}
//       <header className="app-header">
//         <h1>My Todo List</h1>
//         <p>Organize your tasks efficiently</p>
//       </header>

//       <div className="main-content">
//         {/* Input Section */}
//         <form onSubmit={addTask} className="input-section">
//           <div className="input-container">
//             <input
//               type="text"
//               value={task}
//               onChange={(e) => setTask(e.target.value)}
//               placeholder="Enter a new task..."
//               className="task-input"
//             />
//             <button type="submit" className="add-btn">
//               <span className="btn-icon">+</span> Add Task
//             </button>
//           </div>
//         </form>

//         {/* Collect button */}
//         {todos.length > 0 && (
//           <div className="action-section">
//             <button className="collect-btn" onClick={collectTasks}>
//               <span className="btn-icon">📂</span> Collect to Folder
//             </button>
//           </div>
//         )}

//         {/* Main List */}
//         <div className="tasks-container">
//           <h2>Current Tasks ({todos.length})</h2>
//           {todos.length === 0 ? (
//             <div className="empty-state">
//               <p>No tasks yet. Add a task to get started!</p>
//             </div>
//           ) : (
//             <ul className="tasks-list">
//               {todos.map((item, index) => (
//                 <li key={index} className={`task-item ${item.completed ? 'completed' : ''}`}>
//                   <div className="task-content">
//                     <div 
//                       className="checkbox" 
//                       onClick={() => toggleComplete(index)}
//                     >
//                       {item.completed && <span className="checkmark">✓</span>}
//                     </div>
//                     <div className="task-details">
//                       <span className="task-text">{item.text}</span>
//                       <span className="task-time">{item.time}</span>
//                     </div>
//                   </div>
//                   <button 
//                     className="delete-btn" 
//                     onClick={() => deleteTask(index)}
//                     aria-label="Delete task"
//                   >
//                     ×
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       </div>

//       {/* Sidebar with folders */}
//       <div className="sidebar">
//         <div className="sidebar-header">
//           <h2>Folders ({folders.length})</h2>
//         </div>
//         {folders.length === 0 ? (
//           <div className="empty-folders">
//             <p>No folders yet. Collect tasks to create one!</p>
//           </div>
//         ) : (
//           <ul className="folders-list">
//             {folders.map((folder) => (
//               <li
//                 key={folder.id}
//                 className={`folder-item ${selectedFolder && selectedFolder.id === folder.id ? 'active' : ''}`}
//                 onClick={() => setSelectedFolder(folder)}
//               >
//                 <span className="folder-icon">📁</span>
//                 <span className="folder-name">{folder.name}</span>
//                 <span className="task-count">{folder.tasks.length}</span>
//                 <button 
//                   className="folder-delete-btn"
//                   onClick={(e) => deleteFolder(folder.id, e)}
//                   aria-label="Delete folder"
//                 >
//                   ×
//                 </button>
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>

//       {/* Folder Details Panel */}
//       {selectedFolder && (
//         <div className="folder-panel">
//           <div className="panel-header">
//             <h3>
//               <span className="folder-icon">📁</span> 
//               {selectedFolder.name}
//             </h3>
//             <button 
//               className="close-panel-btn"
//               onClick={() => setSelectedFolder(null)}
//               aria-label="Close panel"
//             >
//               ×
//             </button>
//           </div>
//           <div className="panel-content">
//             <div className="folder-info">
//               <span className="tasks-count">{selectedFolder.tasks.length} tasks</span>
//             </div>
//             <ul className="folder-tasks-list">
//               {selectedFolder.tasks.map((item, index) => (
//                 <li key={index} className="folder-task-item">
//                   <div className="task-details">
//                     <span className="task-text">{item.text}</span>
//                     <span className="task-time">{item.time}</span>
//                   </div>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App; main code

// import React, { useState, useEffect } from "react";
// import "./App.css";

// // PDF generation function
// const generatePDF = (folder) => {
//   // Create a printable version of the folder content
//   const printContent = `
//     <!DOCTYPE html>
//     <html>
//     <head>
//       <title>${folder.name} - Todo List</title>
//       <style>
//         body { font-family: Arial, sans-serif; margin: 40px; color: #333; }
//         .header { text-align: center; margin-bottom: 30px; }
//         .folder-name { font-size: 24px; font-weight: bold; color: #2d3748; }
//         .task-count { font-size: 16px; color: #718096; margin-top: 5px; }
//         .tasks-list { margin-top: 20px; }
//         .task-item { 
//           padding: 15px; 
//           margin-bottom: 15px; 
//           border-left: 4px solid #4a7dff; 
//           background-color: #f7fafc;
//           border-radius: 4px;
//         }
//         .task-text { font-size: 16px; display: block; }
//         .task-time { font-size: 14px; color: #718096; }
//         .footer { 
//           margin-top: 40px; 
//           text-align: center; 
//           font-size: 14px; 
//           color: #a0aec0; 
//         }
//       </style>
//     </head>
//     <body>
//       <div class="header">
//         <div class="folder-name">${folder.name}</div>
//         <div class="task-count">${folder.tasks.length} tasks</div>
//       </div>
//       <div class="tasks-list">
//         ${folder.tasks.map((task, index) => `
//           <div class="task-item">
//             <span class="task-text">${index + 1}. ${task.text}</span>
//             <span class="task-time">Added: ${task.time}</span>
//           </div>
//         `).join('')}
//       </div>
//       <div class="footer">
//         Exported from Task List App on ${new Date().toLocaleString()}
//       </div>
//     </body>
//     </html>
//   `;
  
//   // Open print dialog
//   const printWindow = window.open('', '_blank');
//   printWindow.document.write(printContent);
//   printWindow.document.close();
  
//   // After content is loaded, try to print as PDF
//   printWindow.onload = function() {
//     printWindow.print();
//   };
// };

// function App() {
//   const [task, setTask] = useState("");
//   const [todos, setTodos] = useState([]);
//   const [folders, setFolders] = useState([]);
//   const [selectedFolder, setSelectedFolder] = useState(null);

//   // Load data from localStorage on component mount
//   useEffect(() => {
//     const savedTodos = localStorage.getItem('todos');
//     const savedFolders = localStorage.getItem('folders');
    
//     if (savedTodos) {
//       setTodos(JSON.parse(savedTodos));
//     }
    
//     if (savedFolders) {
//       setFolders(JSON.parse(savedFolders));
//     }
//   }, []);

//   // Save todos to localStorage whenever they change
//   useEffect(() => {
//     localStorage.setItem('todos', JSON.stringify(todos));
//   }, [todos]);

//   // Save folders to localStorage whenever they change
//   useEffect(() => {
//     localStorage.setItem('folders', JSON.stringify(folders));
//   }, [folders]);

//   const addTask = (e) => {
//     e.preventDefault();
//     if (task.trim() === "") return;

//     const now = new Date();
//     const timestamp = now.toLocaleString();

//     const newTask = { text: task, time: timestamp, completed: false };
//     setTodos([...todos, newTask]);
//     setTask("");
//   };

//   const deleteTask = (index) => {
//     const newTodos = todos.filter((_, i) => i !== index);
//     setTodos(newTodos);
//   };

//   const toggleComplete = (index) => {
//     const newTodos = [...todos];
//     newTodos[index].completed = !newTodos[index].completed;
//     setTodos(newTodos);
//   };

//   const collectTasks = () => {
//     if (todos.length === 0) return;

//     const folderName = prompt("Enter folder name:") || `Folder ${folders.length + 1}`;
//     const newFolder = { name: folderName, tasks: todos, id: Date.now() };

//     setFolders([...folders, newFolder]);
//     setTodos([]);
//   };

//   const deleteFolder = (folderId, e) => {
//     e.stopPropagation();
//     const newFolders = folders.filter(folder => folder.id !== folderId);
//     setFolders(newFolders);
//     if (selectedFolder && selectedFolder.id === folderId) {
//       setSelectedFolder(null);
//     }
//   };

//   // Export a single folder as a PDF
//   const exportFolderPDF = (folder, e) => {
//     if (e) e.stopPropagation();
//     generatePDF(folder);
//   };

//   // Export all folders as PDF
//   const exportAllPDF = () => {
//     if (folders.length === 0) return;
    
//     const allTasks = folders.flatMap(folder => folder.tasks);
//     const combinedFolder = {
//       name: "All Todo Tasks",
//       tasks: allTasks,
//       id: "all-tasks"
//     };
    
//     generatePDF(combinedFolder);
//   };

//   return (
//     <div className="app-container">
//       {/* Header */}
//       <header className="app-header">
//         <h1>My Task List</h1>
//         <p>Organize your tasks efficiently</p>
//       </header>

//       <div className="main-content">
//         {/* Input Section */}
//         <form onSubmit={addTask} className="input-section">
//           <div className="input-container">
//             <input
//               type="text"
//               value={task}
//               onChange={(e) => setTask(e.target.value)}
//               placeholder="Enter a new task..."
//               className="task-input"
//             />
//             <button type="submit" className="add-btn">
//               <span className="btn-icon">+</span> Add Task
//             </button>
//           </div>
//         </form>

//         {/* Collect button */}
//         {todos.length > 0 && (
//           <div className="action-section">
//             <button className="collect-btn" onClick={collectTasks}>
//               <span className="btn-icon">📂</span> Collect to Folder
//             </button>
//           </div>
//         )}

//         {/* Main List */}
//         <div className="tasks-container">
//           <h2>Current Tasks ({todos.length})</h2>
//           {todos.length === 0 ? (
//             <div className="empty-state">
//               <p>No tasks yet. Add a task to get started!</p>
//             </div>
//           ) : (
//             <ul className="tasks-list">
//               {todos.map((item, index) => (
//                 <li key={index} className={`task-item ${item.completed ? 'completed' : ''}`}>
//                   <div className="task-content">
//                     <div 
//                       className="checkbox" 
//                       onClick={() => toggleComplete(index)}
//                     >
//                       {item.completed && <span className="checkmark">✓</span>}
//                     </div>
//                     <div className="task-details">
//                       <span className="task-text">{item.text}</span>
//                       <span className="task-time">{item.time}</span>
//                     </div>
//                   </div>
//                   <button 
//                     className="delete-btn" 
//                     onClick={() => deleteTask(index)}
//                     aria-label="Delete task"
//                   >
//                     ×
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       </div>

//       {/* Sidebar with folders */}
//       <div className="sidebar">
//         <div className="sidebar-header">
//           <h2>Folders ({folders.length})</h2>
//           <div className="sidebar-actions">
//             {folders.length > 0 && (
//               <button 
//                 className="export-all-btn"
//                 onClick={exportAllPDF}
//                 title="Export all folders as PDF"
//               >
//                 📄 All
//               </button>
//             )}
//           </div>
//         </div>
//         {folders.length === 0 ? (
//           <div className="empty-folders">
//             <p>No folders yet. Collect tasks to create one!</p>
//           </div>
//         ) : (
//           <ul className="folders-list">
//             {folders.map((folder) => (
//               <li
//                 key={folder.id}
//                 className={`folder-item ${selectedFolder && selectedFolder.id === folder.id ? 'active' : ''}`}
//                 onClick={() => setSelectedFolder(folder)}
//               >
//                 <span className="folder-icon">📁</span>
//                 <span className="folder-name">{folder.name}</span>
//                 <span className="task-count">{folder.tasks.length}</span>
//                 <div className="folder-actions">
//                   <button 
//                     className="export-folder-btn"
//                     onClick={(e) => exportFolderPDF(folder, e)}
//                     title="Export as PDF"
//                   >
//                     📄
//                   </button>
//                   <button 
//                     className="folder-delete-btn"
//                     onClick={(e) => deleteFolder(folder.id, e)}
//                     aria-label="Delete folder"
//                   >
//                     ×
//                   </button>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>

//       {/* Folder Details Panel */}
//       {selectedFolder && (
//         <div className="folder-panel">
//           <div className="panel-header">
//             <h3>
//               <span className="folder-icon">📁</span> 
//               {selectedFolder.name}
//             </h3>
//             <button 
//               className="close-panel-btn"
//               onClick={() => setSelectedFolder(null)}
//               aria-label="Close panel"
//             >
//               ×
//             </button>
//           </div>
//           <div className="panel-content">
//             <div className="folder-info">
//               <span className="tasks-count">{selectedFolder.tasks.length} tasks</span>
//               <button 
//                 className="export-btn"
//                 onClick={() => exportFolderPDF(selectedFolder)}
//               >
//                 Export as PDF
//               </button>
//             </div>
//             <ul className="folder-tasks-list">
//               {selectedFolder.tasks.map((item, index) => (
//                 <li key={index} className="folder-task-item">
//                   <div className="task-details">
//                     <span className="task-text">{item.text}</span>
//                     <span className="task-time">{item.time}</span>
//                   </div>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App; main code with PDF export Aug 26

// import React, { useState, useEffect } from "react";
// import "./App.css";

// // Mock database service (replace with actual API calls to your backend)
// const databaseService = {
//   // In a real application, these would be API calls to your backend
//   saveData: (key, data) => {
//     localStorage.setItem(key, JSON.stringify(data));
//     console.log(`Saved ${key} to storage`);
//   },
  
//   loadData: (key) => {
//     const data = localStorage.getItem(key);
//     return data ? JSON.parse(data) : null;
//   },
  
//   // Simulate API delay
//   delay: (ms) => new Promise(resolve => setTimeout(resolve, ms))
// };

// // PDF generation function
// const generatePDF = (folder) => {
//   const printContent = `
//     <!DOCTYPE html>
//     <html>
//     <head>
//       <title>${folder.name} - Todo List</title>
//       <style>
//         body { font-family: Arial, sans-serif; margin: 40px; color: #333; }
//         .header { text-align: center; margin-bottom: 30px; }
//         .folder-name { font-size: 24px; font-weight: bold; color: #2d3748; }
//         .task-count { font-size: 16px; color: #718096; margin-top: 5px; }
//         .tasks-list { margin-top: 20px; }
//         .task-item { 
//           padding: 15px; 
//           margin-bottom: 15px; 
//           border-left: 4px solid #4a7dff; 
//           background-color: #f7fafc;
//           border-radius: 4px;
//         }
//         .task-text { font-size: 16px; display: block; }
//         .completed-time { font-size: 14px; color: #48bb78; margin-top: 5px; display: block; }
//         .footer { 
//           margin-top: 40px; 
//           text-align: center; 
//           font-size: 14px; 
//           color: #a0aec0; 
//         }
//       </style>
//     </head>
//     <body>
//       <div class="header">
//         <div class="folder-name">${folder.name}</div>
//         <div class="task-count">${folder.tasks.length} tasks</div>
//       </div>
//       <div class="tasks-list">
//         ${folder.tasks.map((task, index) => `
//           <div class="task-item">
//             <span class="task-text">${index + 1}. ${task.text}</span>
//             ${task.completedTime ? `<span class="completed-time">Completed: ${task.completedTime}</span>` : ''}
//           </div>
//         `).join('')}
//       </div>
//       <div class="footer">
//         Exported from Task List App on ${new Date().toLocaleString()}
//       </div>
//     </body>
//     </html>
//   `;
  
//   const printWindow = window.open('', '_blank');
//   printWindow.document.write(printContent);
//   printWindow.document.close();
  
//   printWindow.onload = function() {
//     printWindow.print();
//   };
// };

// function App() {
//   const [task, setTask] = useState("");
//   const [todos, setTodos] = useState([]);
//   const [folders, setFolders] = useState([]);
//   const [selectedFolder, setSelectedFolder] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);

//   // Load data from storage on component mount
//   useEffect(() => {
//     const loadData = async () => {
//       try {
//         setIsLoading(true);
//         await databaseService.delay(500); // Simulate API delay
        
//         const savedTodos = databaseService.loadData('todos') || [];
//         const savedFolders = databaseService.loadData('folders') || [];
        
//         setTodos(savedTodos);
//         setFolders(savedFolders);
//       } catch (error) {
//         console.error("Error loading data:", error);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     loadData();
//   }, []);

//   // Save todos to storage whenever they change
//   useEffect(() => {
//     if (!isLoading) {
//       databaseService.saveData('todos', todos);
//     }
//   }, [todos, isLoading]);

//   // Save folders to storage whenever they change
//   useEffect(() => {
//     if (!isLoading) {
//       databaseService.saveData('folders', folders);
//     }
//   }, [folders, isLoading]);

//   const addTask = (e) => {
//     e.preventDefault();
//     if (task.trim() === "") return;

//     const newTask = { 
//       text: task, 
//       completed: false,
//       completedTime: null 
//     };
//     setTodos([...todos, newTask]);
//     setTask("");
//   };

//   const deleteTask = (index) => {
//     const newTodos = todos.filter((_, i) => i !== index);
//     setTodos(newTodos);
//   };

//   const toggleComplete = (index) => {
//     const newTodos = [...todos];
//     const now = new Date();
//     const timestamp = now.toLocaleString();
    
//     if (newTodos[index].completed) {
//       // Marking as incomplete - remove completion time
//       newTodos[index].completed = false;
//       newTodos[index].completedTime = null;
//     } else {
//       // Marking as complete - add completion time
//       newTodos[index].completed = true;
//       newTodos[index].completedTime = timestamp;
//     }
    
//     setTodos(newTodos);
//   };

//   const collectTasks = () => {
//     if (todos.length === 0) return;

//     const folderName = prompt("Enter folder name:") || `Folder ${folders.length + 1}`;
//     const newFolder = { name: folderName, tasks: todos, id: Date.now() };

//     setFolders([...folders, newFolder]);
//     setTodos([]);
//   };

//   const deleteFolder = (folderId, e) => {
//     e.stopPropagation();
//     const newFolders = folders.filter(folder => folder.id !== folderId);
//     setFolders(newFolders);
//     if (selectedFolder && selectedFolder.id === folderId) {
//       setSelectedFolder(null);
//     }
//   };

//   // Export a single folder as a PDF
//   const exportFolderPDF = (folder, e) => {
//     if (e) e.stopPropagation();
//     generatePDF(folder);
//   };

//   // Export all folders as PDF
//   const exportAllPDF = () => {
//     if (folders.length === 0) return;
    
//     const allTasks = folders.flatMap(folder => folder.tasks);
//     const combinedFolder = {
//       name: "All Todo Tasks",
//       tasks: allTasks,
//       id: "all-tasks"
//     };
    
//     generatePDF(combinedFolder);
//   };

//   // Clear all data
//   const clearAllData = () => {
//     if (window.confirm("Are you sure you want to clear all data? This cannot be undone.")) {
//       setTodos([]);
//       setFolders([]);
//       setSelectedFolder(null);
//       localStorage.removeItem('todos');
//       localStorage.removeItem('folders');
//     }
//   };

//   if (isLoading) {
//     return (
//       <div className="app-container">
//         <div className="loading-spinner">Loading your tasks...</div>
//       </div>
//     );
//   }

//   return (
//     <div className="app-container">
//       {/* Header */}
//       <header className="app-header">
//         <h1>My Task List</h1>
//         <p>Organize your tasks efficiently</p>
//         <div className="header-actions">
//           <button className="clear-data-btn" onClick={clearAllData}>
//             Clear Data
//           </button>
//         </div>
//       </header>

//       <div className="main-content">
//         {/* Input Section */}
//         <form onSubmit={addTask} className="input-section">
//           <div className="input-container">
//             <input
//               type="text"
//               value={task}
//               onChange={(e) => setTask(e.target.value)}
//               placeholder="Enter a new task..."
//               className="task-input"
//             />
//             <button type="submit" className="add-btn">
//               <span className="btn-icon">+</span> Add Task
//             </button>
//           </div>
//         </form>

//         {/* Collect button */}
//         {todos.length > 0 && (
//           <div className="action-section">
//             <button className="collect-btn" onClick={collectTasks}>
//               <span className="btn-icon">📂</span> Collect to Folder
//             </button>
//           </div>
//         )}

//         {/* Main List */}
//         <div className="tasks-container">
//           <h2>Current Tasks ({todos.length})</h2>
//           {todos.length === 0 ? (
//             <div className="empty-state">
//               <p>No tasks yet. Add a task to get started!</p>
//             </div>
//           ) : (
//             <ul className="tasks-list">
//               {todos.map((item, index) => (
//                 <li key={index} className={`task-item ${item.completed ? 'completed' : ''}`}>
//                   <div className="task-content">
//                     <div 
//                       className="checkbox" 
//                       onClick={() => toggleComplete(index)}
//                     >
//                       {item.completed && <span className="checkmark">✓</span>}
//                     </div>
//                     <div className="task-details">
//                       <span className="task-text">{item.text}</span>
//                       {item.completedTime && (
//                         <span className="completed-time">Completed: {item.completedTime}</span>
//                       )}
//                     </div>
//                   </div>
//                   <button 
//                     className="delete-btn" 
//                     onClick={() => deleteTask(index)}
//                     aria-label="Delete task"
//                   >
//                     ×
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       </div>

//       {/* Sidebar with folders */}
//       <div className="sidebar">
//         <div className="sidebar-header">
//           <h2>Folders ({folders.length})</h2>
//           <div className="sidebar-actions">
//             {folders.length > 0 && (
//               <button 
//                 className="export-all-btn"
//                 onClick={exportAllPDF}
//                 title="Export all folders as PDF"
//               >
//                 📄 All
//               </button>
//             )}
//           </div>
//         </div>
//         {folders.length === 0 ? (
//           <div className="empty-folders">
//             <p>No folders yet. Collect tasks to create one!</p>
//           </div>
//         ) : (
//           <ul className="folders-list">
//             {folders.map((folder) => (
//               <li
//                 key={folder.id}
//                 className={`folder-item ${selectedFolder && selectedFolder.id === folder.id ? 'active' : ''}`}
//                 onClick={() => setSelectedFolder(folder)}
//               >
//                 <span className="folder-icon">📁</span>
//                 <span className="folder-name">{folder.name}</span>
//                 <span className="task-count">{folder.tasks.length}</span>
//                 <div className="folder-actions">
//                   <button 
//                     className="export-folder-btn"
//                     onClick={(e) => exportFolderPDF(folder, e)}
//                     title="Export as PDF"
//                   >
//                     📄
//                   </button>
//                   <button 
//                     className="folder-delete-btn"
//                     onClick={(e) => deleteFolder(folder.id, e)}
//                     aria-label="Delete folder"
//                   >
//                     ×
//                   </button>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>

//       {/* Folder Details Panel */}
//       {selectedFolder && (
//         <div className="folder-panel">
//           <div className="panel-header">
//             <h3>
//               <span className="folder-icon">📁</span> 
//               {selectedFolder.name}
//             </h3>
//             <button 
//               className="close-panel-btn"
//               onClick={() => setSelectedFolder(null)}
//               aria-label="Close panel"
//             >
//               ×
//             </button>
//           </div>
//           <div className="panel-content">
//             <div className="folder-info">
//               <span className="tasks-count">{selectedFolder.tasks.length} tasks</span>
//               <button 
//                 className="export-btn"
//                 onClick={() => exportFolderPDF(selectedFolder)}
//               >
//                 Export as PDF
//               </button>
//             </div>
//             <ul className="folder-tasks-list">
//               {selectedFolder.tasks.map((item, index) => (
//                 <li key={index} className="folder-task-item">
//                   <div className="task-details">
//                     <span className="task-text">{item.text}</span>
//                     {item.completedTime && (
//                       <span className="completed-time">Completed: {item.completedTime}</span>
//                     )}
//                   </div>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// import React, { useState, useEffect } from "react";
// import "./App.css";

// // Mock database service
// const databaseService = {
//   saveData: (key, data) => {
//     localStorage.setItem(key, JSON.stringify(data));
//   },
  
//   loadData: (key) => {
//     const data = localStorage.getItem(key);
//     return data ? JSON.parse(data) : null;
//   },
  
//   delay: (ms) => new Promise(resolve => setTimeout(resolve, ms))
// };

// // PDF generation function
// const generatePDF = (folder) => {
//   const printContent = `
//     <!DOCTYPE html>
//     <html>
//     <head>
//       <title>${folder.name} - Task List</title>
//       <style>
//         body { font-family: Arial, sans-serif; margin: 40px; color: #333; }
//         .header { text-align: center; margin-bottom: 30px; }
//         .folder-name { font-size: 24px; font-weight: bold; color: #2d3748; }
//         .task-count { font-size: 16px; color: #718096; margin-top: 5px; }
//         .tasks-list { margin-top: 20px; }
//         .task-item { 
//           padding: 15px; 
//           margin-bottom: 15px; 
//           border-left: 4px solid #4a7dff; 
//           background-color: #f7fafc;
//           border-radius: 4px;
//         }
//         .task-text { font-size: 16px; display: block; }
//         .completed-time { font-size: 14px; color: #48bb78; margin-top: 5px; display: block; }
//         .footer { 
//           margin-top: 40px; 
//           text-align: center; 
//           font-size: 14px; 
//           color: #a0aec0; 
//         }
//       </style>
//     </head>
//     <body>
//       <div class="header">
//         <div class="folder-name">${folder.name}</div>
//         <div class="task-count">${folder.tasks.length} tasks</div>
//       </div>
//       <div class="tasks-list">
//         ${folder.tasks.map((task, index) => `
//           <div class="task-item">
//             <span class="task-text">${index + 1}. ${task.text}</span>
//             ${task.completedTime ? `<span class="completed-time">Completed: ${task.completedTime}</span>` : ''}
//           </div>
//         `).join('')}
//       </div>
//       <div class="footer">
//         Exported from Task List App on ${new Date().toLocaleString()}
//       </div>
//     </body>
//     </html>
//   `;
  
//   const printWindow = window.open('', '_blank');
//   printWindow.document.write(printContent);
//   printWindow.document.close();
  
//   printWindow.onload = function() {
//     printWindow.print();
//   };
// };

// function App() {
//   const [task, setTask] = useState("");
//   const [todos, setTodos] = useState([]);
//   const [folders, setFolders] = useState([]);
//   const [selectedFolder, setSelectedFolder] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [folderName, setFolderName] = useState("");
//   const [theme, setTheme] = useState('light');

//   // Load data from storage on component mount
//   useEffect(() => {
//     const loadData = async () => {
//       try {
//         setIsLoading(true);
//         await databaseService.delay(500);
        
//         const savedTodos = databaseService.loadData('todos') || [];
//         const savedFolders = databaseService.loadData('folders') || [];
//         const savedTheme = databaseService.loadData('theme') || 'light';
        
//         setTodos(savedTodos);
//         setFolders(savedFolders);
//         setTheme(savedTheme);
//       } catch (error) {
//         console.error("Error loading data:", error);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     loadData();
//   }, []);

//   // Apply theme class to body
//   useEffect(() => {
//     document.body.className = theme;
//   }, [theme]);

//   // Save todos to storage whenever they change
//   useEffect(() => {
//     if (!isLoading) {
//       databaseService.saveData('todos', todos);
//     }
//   }, [todos, isLoading]);

//   // Save folders to storage whenever they change
//   useEffect(() => {
//     if (!isLoading) {
//       databaseService.saveData('folders', folders);
//     }
//   }, [folders, isLoading]);

//   // Save theme to storage whenever it changes
//   useEffect(() => {
//     if (!isLoading) {
//       databaseService.saveData('theme', theme);
//     }
//   }, [theme, isLoading]);

//   const toggleTheme = () => {
//     setTheme(theme === 'light' ? 'dark' : 'light');
//   };

//   const addTask = (e) => {
//     e.preventDefault();
//     if (task.trim() === "") return;

//     const newTask = { 
//       text: task, 
//       completed: false,
//       completedTime: null 
//     };
//     setTodos([...todos, newTask]);
//     setTask("");
//   };

//   const deleteTask = (index) => {
//     const newTodos = todos.filter((_, i) => i !== index);
//     setTodos(newTodos);
//   };

//   const toggleComplete = (index) => {
//     const newTodos = [...todos];
//     const now = new Date();
//     const timestamp = now.toLocaleString();
    
//     if (newTodos[index].completed) {
//       newTodos[index].completed = false;
//       newTodos[index].completedTime = null;
//     } else {
//       newTodos[index].completed = true;
//       newTodos[index].completedTime = timestamp;
//     }
    
//     setTodos(newTodos);
//   };

//   const collectTasks = () => {
//     if (todos.length === 0) return;

//     // Use folderName state, default to "Folder X" if empty
//     const name = folderName.trim() || `Folder ${folders.length + 1}`;
//     const newFolder = { name, tasks: todos, id: Date.now() };

//     setFolders([...folders, newFolder]);
//     setTodos([]);
//     setFolderName(""); // Reset folder name input
//   };

//   const deleteFolder = (folderId, e) => {
//     e.stopPropagation();
//     const newFolders = folders.filter(folder => folder.id !== folderId);
//     setFolders(newFolders);
//     if (selectedFolder && selectedFolder.id === folderId) {
//       setSelectedFolder(null);
//     }
//   };

//   // Export a single folder as a PDF
//   const exportFolderPDF = (folder, e) => {
//     if (e) e.stopPropagation();
//     generatePDF(folder);
//   };

//   // Export all folders as PDF
//   const exportAllPDF = () => {
//     if (folders.length === 0) return;
    
//     const allTasks = folders.flatMap(folder => folder.tasks);
//     const combinedFolder = {
//       name: "All Todo Tasks",
//       tasks: allTasks,
//       id: "all-tasks"
//     };
    
//     generatePDF(combinedFolder);
//   };

//   // Clear all data
//   const clearAllData = () => {
//     if (window.confirm("Are you sure you want to clear all data? This cannot be undone.")) {
//       setTodos([]);
//       setFolders([]);
//       setSelectedFolder(null);
//       localStorage.removeItem('todos');
//       localStorage.removeItem('folders');
//       localStorage.removeItem('theme');
//       setTheme('light');
//     }
//   };

//   if (isLoading) {
//     return (
//       <div className="app-container">
//         <div className="loading-spinner">Loading your tasks...</div>
//       </div>
//     );
//   }

//   return (
//     <div className="app-container">
//       {/* Header */}
//       <header className="app-header">
//         <div className="header-content">
//           <div className="header-text">
//             <h1>Task List</h1> 
//             <p>Task List webpage</p>
//           </div>
//           <div>
//             <button className="theme-toggle-btn" onClick={toggleTheme}>
//               {theme === 'light' ? '🌙' : '☀️'}
//             </button>
//             <button className="clear-data-btn" onClick={clearAllData}>
//               Clear Data
//             </button>
//           </div>
//         </div>
//       </header>

//       <div className="main-content">
//         {/* Input Section */}
//         <form onSubmit={addTask} className="input-section">
//           <div className="input-container">
//             <input
//               type="text"
//               value={task}
//               onChange={(e) => setTask(e.target.value)}
//               placeholder="What needs to be done?"
//               className="task-input"
//             />
//             <button type="submit" className="add-btn">
//               <span className="btn-icon">+</span> Add Task
//             </button>
//           </div>
//         </form>

//         {/* Collect button and folder name input */}
//         {todos.length > 0 && (
//           <div className="action-section">
//             <div className="collect-container">
//               <input
//                 type="text"
//                 value={folderName}
//                 onChange={(e) => setFolderName(e.target.value)}
//                 placeholder="Enter folder name (optional)"
//                 className="folder-input"
//               />
//               <button className="collect-btn" onClick={collectTasks}>
//                 <span className="btn-icon">📁</span> Collect to Folder
//               </button>
//             </div>
//           </div>
//         )}

//         {/* Main List */}
//         <div className="tasks-container">
//           <div className="tasks-header">
//             <h2>Current Tasks</h2>
//             <span className="task-count-badge">{todos.length}</span>
//           </div>
//           {todos.length === 0 ? (
//             <div className="empty-state">
//               <div className="empty-icon">📝</div>
//               <p>No tasks yet. Add a task to get started!</p>
//             </div>
//           ) : (
//             <ul className="tasks-list">
//               {todos.map((item, index) => (
//                 <li key={index} className={`task-item ${item.completed ? 'completed' : ''}`}>
//                   <div className="task-content">
//                     <div 
//                       className="checkbox" 
//                       onClick={() => toggleComplete(index)}
//                     >
//                       {item.completed && <span className="checkmark">✓</span>}
//                     </div>
//                     <div className="task-details">
//                       <span className="task-text">{item.text}</span>
//                       {item.completedTime && (
//                         <span className="completed-time">Completed: {item.completedTime}</span>
//                       )}
//                     </div>
//                   </div>
//                   <button 
//                     className="delete-btn" 
//                     onClick={() => deleteTask(index)}
//                     aria-label="Delete task"
//                   >
//                     ×
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       </div>

//       {/* Sidebar with folders */}
//       <div className="sidebar">
//         <div className="sidebar-header">
//           <h2>Folders</h2>
//           <span className="folder-count-badge">{folders.length}</span>
//         </div>
//         {folders.length === 0 ? (
//           <div className="empty-folders">
//             <div className="empty-icon">📂</div>
//             <p>No folders yet. Collect tasks to create one!</p>
//           </div>
//         ) : (
//           <ul className="folders-list">
//             {folders.map((folder) => (
//               <li
//                 key={folder.id}
//                 className={`folder-item ${selectedFolder && selectedFolder.id === folder.id ? 'active' : ''}`}
//                 onClick={() => setSelectedFolder(folder)}
//               >
//                 <span className="folder-icon">📁</span>
//                 <div className="folder-info">
//                   <span className="folder-name">{folder.name}</span>
//                   <span className="task-count">{folder.tasks.length} tasks</span>
//                 </div>
//                 <div className="folder-actions">
//                   <button 
//                     className="export-folder-btn"
//                     onClick={(e) => exportFolderPDF(folder, e)}
//                     title="Export as PDF"
//                   >
//                     📄
//                   </button>
//                   <button 
//                     className="folder-delete-btn"
//                     onClick={(e) => deleteFolder(folder.id, e)}
//                     aria-label="Delete folder"
//                   >
//                     ×
//                   </button>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         )}
//         {folders.length > 0 && (
//           <div className="sidebar-footer">
//             <button 
//               className="export-all-btn"
//               onClick={exportAllPDF}
//             >
//               Export All as PDF
//             </button>
//           </div>
//         )}
//       </div>

//       {/* Folder Details Panel */}
//       {selectedFolder && (
//         <div className="folder-panel">
//           <div className="panel-header">
//             <h3>
//               <span className="folder-icon">📁</span> 
//               {selectedFolder.name}
//             </h3>
//             <button 
//               className="close-panel-btn"
//               onClick={() => setSelectedFolder(null)}
//               aria-label="Close panel"
//             >
//               ×
//             </button>
//           </div>
//           <div className="panel-content">
//             <div className="folder-info">
//               <span className="tasks-count">{selectedFolder.tasks.length} tasks</span>
//               <button 
//                 className="export-btn"
//                 onClick={() => exportFolderPDF(selectedFolder)}
//               >
//                 Export as PDF
//               </button>
//             </div>
//             <ul className="folder-tasks-list">
//               {selectedFolder.tasks.map((item, index) => (
//                 <li key={index} className="folder-task-item">
//                   <div className="task-details">
//                     <span className="task-text">{item.text}</span>
//                     {item.completedTime && (
//                       <span className="completed-time">Completed: {item.completedTime}</span>
//                     )}
//                   </div>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App; aug 28

import React, { useState, useEffect } from "react";
import "./App.css";

// Mock database service
const databaseService = {
  saveData: (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
  },
  
  loadData: (key) => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  },
  
  delay: (ms) => new Promise(resolve => setTimeout(resolve, ms))
};

// PDF generation function (unchanged)
const generatePDF = (folder) => {
  const printContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>${folder.name} - Task List</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 40px; color: #333; }
        .header { text-align: center; margin-bottom: 30px; }
        .folder-name { font-size: 24px; font-weight: bold; color: #2d3748; }
        .task-count { font-size: 16px; color: #718096; margin-top: 5px; }
        .tasks-list { margin-top: 20px; }
        .task-item { 
          padding: 15px; 
          margin-bottom: 15px; 
          border-left: 4px solid #4a7dff; 
          background-color: #f7fafc;
          border-radius: 4px;
        }
        .task-text { font-size: 16px; display: block; }
        .completed-time { font-size: 14px; color: #48bb78; margin-top: 5px; display: block; }
        .footer { 
          margin-top: 40px; 
          text-align: center; 
          font-size: 14px; 
          color: #a0aec0; 
        }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="folder-name">${folder.name}</div>
        <div class="task-count">${folder.tasks.length} tasks</div>
      </div>
      <div class="tasks-list">
        ${folder.tasks.map((task, index) => `
          <div class="task-item">
            <span class="task-text">${index + 1}. ${task.text}</span>
            ${task.completedTime ? `<span class="completed-time">Completed: ${task.completedTime}</span>` : ''}
          </div>
        `).join('')}
      </div>
      <div class="footer">
        Exported from Task List App on ${new Date().toLocaleString()}
      </div>
    </body>
    </html>
  `;
  
  const printWindow = window.open('', '_blank');
  printWindow.document.write(printContent);
  printWindow.document.close();
  
  printWindow.onload = function() {
    printWindow.print();
  };
};

// WhatsApp Web sharing function with QR code
const shareToWhatsAppWeb = (folder) => {
  const taskList = folder.tasks.map((task, index) => 
    `${index + 1}. ${task.text}${task.completed ? ' ✅' : ''}`
  ).join('%0A');

  const message = `*${folder.name}*%0A${taskList}%0A%0A_Shared from TaskFlow App_`;
  
  // Open WhatsApp Web which will show the QR code for scanning
  window.open(`https://web.whatsapp.com/send?text=${message}`, '_blank');
};

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [folders, setFolders] = useState([]);
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [folderName, setFolderName] = useState("");
  const [theme, setTheme] = useState('light');
  const [showShareModal, setShowShareModal] = useState(false);
  const [folderToShare, setFolderToShare] = useState(null);

  // Load data from storage on component mount
  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        await databaseService.delay(500);
        
        const savedTodos = databaseService.loadData('todos') || [];
        const savedFolders = databaseService.loadData('folders') || [];
        const savedTheme = databaseService.loadData('theme') || 'light';
        
        setTodos(savedTodos);
        setFolders(savedFolders);
        setTheme(savedTheme);
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  // Apply theme class to body
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  // Save todos to storage whenever they change
  useEffect(() => {
    if (!isLoading) {
      databaseService.saveData('todos', todos);
    }
  }, [todos, isLoading]);

  // Save folders to storage whenever they change
  useEffect(() => {
    if (!isLoading) {
      databaseService.saveData('folders', folders);
    }
  }, [folders, isLoading]);

  // Save theme to storage whenever it changes
  useEffect(() => {
    if (!isLoading) {
      databaseService.saveData('theme', theme);
    }
  }, [theme, isLoading]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  // Open share modal
  const openShareModal = (folder, e) => {
    if (e) e.stopPropagation();
    setFolderToShare(folder);
    setShowShareModal(true);
  };

  // Close share modal
  const closeShareModal = () => {
    setShowShareModal(false);
    setFolderToShare(null);
  };

  // Share to WhatsApp Web
  const handleWhatsAppShare = () => {
    if (folderToShare) {
      shareToWhatsAppWeb(folderToShare);
      closeShareModal();
    }
  };

  // The rest of your functions remain unchanged
  const addTask = (e) => {
    e.preventDefault();
    if (task.trim() === "") return;

    const newTask = { 
      text: task, 
      completed: false,
      completedTime: null 
    };
    setTodos([...todos, newTask]);
    setTask("");
  };

  const deleteTask = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  const toggleComplete = (index) => {
    const newTodos = [...todos];
    const now = new Date();
    const timestamp = now.toLocaleString();
    
    if (newTodos[index].completed) {
      newTodos[index].completed = false;
      newTodos[index].completedTime = null;
    } else {
      newTodos[index].completed = true;
      newTodos[index].completedTime = timestamp;
    }
    
    setTodos(newTodos);
  };

  const collectTasks = () => {
    if (todos.length === 0) return;

    // Use folderName state, default to "Folder X" if empty
    const name = folderName.trim() || `Folder ${folders.length + 1}`;
    const newFolder = { name, tasks: todos, id: Date.now() };

    setFolders([...folders, newFolder]);
    setTodos([]);
    setFolderName(""); // Reset folder name input
  };

  const deleteFolder = (folderId, e) => {
    e.stopPropagation();
    const newFolders = folders.filter(folder => folder.id !== folderId);
    setFolders(newFolders);
    if (selectedFolder && selectedFolder.id === folderId) {
      setSelectedFolder(null);
    }
  };

  // Export a single folder as a PDF
  const exportFolderPDF = (folder, e) => {
    if (e) e.stopPropagation();
    generatePDF(folder);
  };

  // Export all folders as PDF
  const exportAllPDF = () => {
    if (folders.length === 0) return;
    
    const allTasks = folders.flatMap(folder => folder.tasks);
    const combinedFolder = {
      name: "All Todo Tasks",
      tasks: allTasks,
      id: "all-tasks"
    };
    
    generatePDF(combinedFolder);
  };

  // Clear all data
  const clearAllData = () => {
    if (window.confirm("Are you sure you want to clear all data? This cannot be undone.")) {
      setTodos([]);
      setFolders([]);
      setSelectedFolder(null);
      localStorage.removeItem('todos');
      localStorage.removeItem('folders');
      localStorage.removeItem('theme');
      setTheme('light');
    }
  };

  if (isLoading) {
    return (
      <div className="app-container">
        <div className="loading-spinner">Loading your tasks...</div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="header-text" >
            <h1>TaskFlow</h1>
            <p>Organize your work and life, finally.</p>
          </div>
          <div id="asdf" >
            <button className="theme-toggle-btn" onClick={toggleTheme}>
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
            <button className="clear-data-btn" onClick={clearAllData}>
              Clear Data
            </button>
          </div>
        </div>
      </header>

      <div className="main-content">
        {/* Input Section */}
        <form onSubmit={addTask} className="input-section">
          <div className="input-container">
            <input
              type="text"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="What needs to be done?"
              className="task-input"
            />
            <button type="submit" className="add-btn">
              <span className="btn-icon">+</span> Add Task
            </button>
          </div>
        </form>

        {/* Collect button and folder name input */}
        {todos.length > 0 && (
          <div className="action-section">
            <div className="collect-container">
              <input
                type="text"
                value={folderName}
                onChange={(e) => setFolderName(e.target.value)}
                placeholder="Enter folder name (optional)"
                className="folder-input"
              />
              <button className="collect-btn" onClick={collectTasks}>
                <span className="btn-icon">📁</span> Collect to Folder
              </button>
            </div>
          </div>
        )}

        {/* Main List */}
        <div className="tasks-container">
          <div className="tasks-header">
            <h2>Current Tasks</h2>
            <span className="task-count-badge">{todos.length}</span>
          </div>
          {todos.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📝</div>
              <p>No tasks yet. Add a task to get started!</p>
            </div>
          ) : (
            <ul className="tasks-list">
              {todos.map((item, index) => (
                <li key={index} className={`task-item ${item.completed ? 'completed' : ''}`}>
                  <div className="task-content">
                    <div 
                      className="checkbox" 
                      onClick={() => toggleComplete(index)}
                    >
                      {item.completed && <span className="checkmark">✓</span>}
                    </div>
                    <div className="task-details">
                      <span className="task-text">{item.text}</span>
                      {item.completedTime && (
                        <span className="completed-time">Completed: {item.completedTime}</span>
                      )}
                    </div>
                  </div>
                  <button 
                    className="delete-btn" 
                    onClick={() => deleteTask(index)}
                    aria-label="Delete task"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Sidebar with folders */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>Folders</h2>
          <span className="folder-count-badge">{folders.length}</span>
        </div>
        {folders.length === 0 ? (
          <div className="empty-folders">
            <div className="empty-icon">📂</div>
            <p>No folders yet. Collect tasks to create one!</p>
          </div>
        ) : (
          <ul className="folders-list">
            {folders.map((folder) => (
              <li
                key={folder.id}
                className={`folder-item ${selectedFolder && selectedFolder.id === folder.id ? 'active' : ''}`}
                onClick={() => setSelectedFolder(folder)}
              >
                <span className="folder-icon">📁</span>
                <div className="folder-info">
                  <span className="folder-name">{folder.name}</span>
                  <span className="task-count">{folder.tasks.length} tasks</span>
                </div>
                <div className="folder-actions">
                  <button 
                    className="share-folder-btn"
                    onClick={(e) => openShareModal(folder, e)}
                    title="Share folder"
                  >
                    📤
                  </button>
                  <button 
                    className="export-folder-btn"
                    onClick={(e) => exportFolderPDF(folder, e)}
                    title="Export as PDF"
                  >
                    📄
                  </button>
                  <button 
                    className="folder-delete-btn"
                    onClick={(e) => deleteFolder(folder.id, e)}
                    aria-label="Delete folder"
                  >
                    ×
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
        {folders.length > 0 && (
          <div className="sidebar-footer">
            <button 
              className="export-all-btn"
              onClick={exportAllPDF}
            >
              Export All as PDF
            </button>
          </div>
        )}
      </div>

      {/* Folder Details Panel */}
      {selectedFolder && (
        <div className="folder-panel">
          <div className="panel-header">
            <h3>
              <span className="folder-icon">📁</span> 
              {selectedFolder.name}
            </h3>
            <button 
              className="close-panel-btn"
              onClick={() => setSelectedFolder(null)}
              aria-label="Close panel"
            >
              ×
            </button>
          </div>
          <div className="panel-content">
            <div className="folder-info">
              <span className="tasks-count">{selectedFolder.tasks.length} tasks</span>
              <div>
                <button 
                  className="share-btn"
                  onClick={() => openShareModal(selectedFolder)}
                  style={{marginRight: '10px'}}
                >
                  Share
                </button>
                <button 
                  className="export-btn"
                  onClick={() => exportFolderPDF(selectedFolder)}
                >
                  Export as PDF
                </button>
              </div>
            </div>
            <ul className="folder-tasks-list">
              {selectedFolder.tasks.map((item, index) => (
                <li key={index} className="folder-task-item">
                  <div className="task-details">
                    <span className="task-text">{item.text}</span>
                    {item.completedTime && (
                      <span className="completed-time">Completed: {item.completedTime}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Share Modal */}
      {showShareModal && (
        <div className="modal-overlay">
          <div className="share-modal">
            <div className="modal-header">
              <h3>Share "{folderToShare?.name}"</h3>
              <button className="close-modal-btn" onClick={closeShareModal}>
                ×
              </button>
            </div>
            <div className="modal-content">
              <p>Share this folder via WhatsApp Web. A new tab will open with a QR code that you can scan with your phone.</p>
              <div className="share-options">
                <button className="whatsapp-share-btn" onClick={handleWhatsAppShare}>
                  <span className="whatsapp-icon">📱</span> Share on WhatsApp
                </button>
              </div>
              <div className="qr-instructions">
                <h4>How to share:</h4>
                <ol>
                  <li>Click "Open WhatsApp Web"</li>
                  <li>Scan the QR code with your phone</li>
                  <li>Select the contact or group to share with</li>
                  <li>Press send</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}
        {/* Footer */}
      <footer className="app-footer">
        <div className="footer-content">
          <p>Created by Rajat Kuchara</p>
          <div className="footer-links">
           
          </div>
        </div>
      </footer>
    </div>
  );
}


export default App;