// import { useNavigate } from "react-router-dom";
// import { useEffect } from "react";
// import { useAuth } from "../hooks/useAuth";
// // import { validateActiveSession } from "./AuthorizeUser";
// import LoginPage from "./Login";

// function ProtectedRoute({ children }) {
// //   const { user, sessionIdInStore, usedToken } = useAuth();
// //   const navigate = useNavigate()

  
// // useEffect(() => {
// //   // Define an async function inside useEffect
// //   const checkSession = async () => {
// //   const validationResult = await validateActiveSession(user, sessionIdInStore, usedToken);
  
// //   if (!user || !sessionIdInStore || !usedToken || validationResult !== 'User is Logged In') {
// //     // user is not authenticated
// //     navigate("//" , { state: { error: validationResult } }); // not sure why I had to put double slash

// //   } else if (validationResult === 'User is Logged In') {
// //     // user is authenticated and has concluded 2FA
// //     return children;
// //   } 
// //   };

// //   checkSession();
// // }, [])
  
// };

// export default ProtectedRoute;