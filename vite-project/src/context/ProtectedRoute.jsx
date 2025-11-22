import { useContext } from "react";
import { Navigate } from "react-router-dom";
// import { StoreContext } from "../context/StoreContext";
import { StoreContext } from "./StoreContext";

const ProtectedRoute = ({ children }) => {
  const { isLoggedIn } = useContext(StoreContext);

  // If user is not logged in → redirect to home (or login popup)
  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  // If logged in → allow page
  return children;
};

export default ProtectedRoute;
