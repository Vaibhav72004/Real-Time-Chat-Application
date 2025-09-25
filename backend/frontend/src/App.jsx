// import React from 'react'
// import Left from './home/Leftpart/Left';
// import Right from './home/Rightpart/Right';
// import Signup from './components/signup';
// import Login from './components/Login';
// // import { useAuth } from './context/AuthProvider';
// import { Navigate, Route, Routes } from 'react-router-dom';
// import { useAuth } from './context/AuthProvider.jsx';
// // import Loading from './components/Loading';
// import { Toaster } from 'react-hot-toast';

// function App() {
//   const { authUser, setAuthUser } = useAuth();
//   console.log(authUser);

//   return (
//     // Routes define kre hai App.jsx me
//     <>
//       <Routes>
//         <Route
//           path='/'
//           element={
//             authUser ? (
//               // <div className='flex h-screen'>
//               //   <Left />
//               //   <Right />
//               // </div>
//               <div className="drawer">
//                 <input id="my-drawer" type="checkbox" className="drawer-toggle" />
//                 <div className="drawer-content">
//                   {/* Page content here */}
//                   <label htmlFor="my-drawer" className="btn btn-primary drawer-button">Open drawer</label>
//                 </div>
//                 <div className="drawer-side">
//                   <label htmlFor="my-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
//                   <ul className="menu bg-base-200 text-base-content min-h-full w-80 p-4">
//                     {/* Sidebar content here */}
//                     <Left />
//                   </ul>
//                 </div>
//               </div>
//             ) : (
//               <Navigate to={"/login"} />
//             )
//           }
//         />
//         <Route
//           path='/login'
//           element={authUser ? <Navigate to="/" /> : <Login />}
//         />

//         <Route
//           path='/signup'
//           element={authUser ? <Navigate to="/" /> : <Signup />} />

//       </Routes>
//       <Toaster />
//     </>
//     // <Loading/>
//   )
// }

// export default App



// Entry point for the React application



import React from "react";
import Left from "./home/Leftpart/Left";
import Right from "./home/Rightpart/Right";
import Signup from "./components/Signup";
import Login from "./components/Login";
import { useAuth } from "./context/AuthProvider.jsx";
import { Toaster } from "react-hot-toast";

import { Navigate, Route, Routes } from "react-router-dom";
function App() {
  const {authUser, setAuthUser} = useAuth();
  console.log(authUser);
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            authUser ? (
              // <div className="flex h-screen">
              //   <Left />
              //   <Right />
              // </div>
              <div className="drawer lg:drawer-open">
                <input
                  id="my-drawer-2"
                  type="checkbox"
                  className="drawer-toggle"
                />
                <div className="drawer-content flex flex-col items-center justify-center">
                  <Right />
                </div>
                <div className="drawer-side">
                  <label
                    htmlFor="my-drawer-2"
                    aria-label="close sidebar"
                    className="drawer-overlay"
                  ></label>
                  <ul className="menu w-80 min-h-full bg-black text-base-content">
                    <Left />
                  </ul>
                </div>
              </div>
            ) : (
              <Navigate to={"/login"} />
            )
          }
        />
        <Route
          path="/login"
          element={authUser ? <Navigate to="/" /> : <Login />}
        />
        <Route
          path="/signup"
          element={authUser ? <Navigate to="/" /> : <Signup />}
        />
      </Routes>
      <Toaster />
    </>
  );
}

export default App;