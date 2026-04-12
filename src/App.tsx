// App.tsx
import { Route, Routes } from "react-router-dom";
import AdminDashboard from "./admin/pages/AdminDashboard"
import ClientDashboard from "./client/pages/ClientDashboard";

const App = () => {
  return (
   <Routes>
 <Route path = "/admin" element = {<AdminDashboard/>}/>
 <Route path = "/client" element = {<ClientDashboard/>}/>
   </Routes>
  );
}

export default App








// import { useEffect } from "react";

// import { useState } from "react";
// import type { Animal,  } from "./types";
// import {
//   loadFromStorage,
//   STORAGE_KEYS,
//   defaultAnimals,
// } from "./utils/localStorage";

// const App = () => {
//   const [animals, setAnimals] = useState<Animal[]>(() => {
//    return loadFromStorage(STORAGE_KEYS.ANIMALS, defaultAnimals);
//   });
//   return (
//     <div>
//       <div className="animals0">
//         {animals.map((animal) => (
//           <div key={animal.id}>
//             <h2>{animal.name}</h2>
//             <p>{animal.description}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default App;





























































// const App = () => {
//   const fetchData = async () => {
   
//     try {
//       console.log("Fetching data...");
//       const response = await fetch(
//         "http://localhost:5000/api/v1/resource/users",
//         {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization:
//               "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsInR5cGUiOiJhY2Nlc3MiLCJpYXQiOjE3NzM5Mzc1NDAsImV4cCI6MTc3Mzk4MDc0MH0.XVTYSPXlQY1Q0KSE_RnGBucTUYCg7Laiq39PvzJlbQY",
//           },
//         },
//       );
//   console.log("Response:", response);
//       const data = await response.json();
//       console.log(data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   return <div>asddas</div>;
// };

// export default App;


// const App = () => {

//   const fetchData = async () => {
//     try {

//       const response = await fetch("http://localhost:5000/api/v1/resource/users", {
//         headers: {
//           method: "GET",
//           "Content-Type": "application/json",
//           Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsInR5cGUiOiJhY2Nlc3MiLCJpYXQiOjE3NzM5Mzc1NDAsImV4cCI6MTc3Mzk4MDc0MH0.XVTYSPXlQY1Q0KSE_RnGBucTUYCg7Laiq39PvzJlbQY",
//         }
//       })
//       console.log("Response:", response);
//       const data = await response.json();
//       console.log("data",data);
//     } catch(error) {
//       console.log(error);
//     }
//   }

//   useEffect(() => {
//     fetchData();
//   }, []);
//   return (
//     <div>
//       asdads
  
//     </div>
//   )
// }
// export default App;



// const App = () => {
// const fetchData =  () => {
//   fetch("http://localhost:5000/api/v1/resource/users", {
//     method: "GET",
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsInR5cGUiOiJhY2Nlc3MiLCJpYXQiOjE3NzM5Mzc1NDAsImV4cCI6MTc3Mzk4MDc0MH0.XVTYSPXlQY1Q0KSE_RnGBucTUYCg7Laiq39PvzJlbQY",
//     },
//   })
//   .then((res) => {
    
//     console.log("Response:", res);
//      if(!res.ok) {
//       throw new Error("Network response was not ok"); 
//      }
//      return res.json();       
    
//   })
//   .then(data => console.log("data", data))
//   .catch(error => console.log(error));
// }



//   useEffect(() => {
//     fetchData();
//   }, []);

//   return (
//     <div>
//       levani
//     </div>
//   )
// }

// export default App;






