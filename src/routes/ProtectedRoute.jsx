import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("auth_user"));

  // No autenticado
  if (!user) {
    return <Navigate to="/" replace />;
  }

  if(!user.isAdmin){
    return <Navigate to="/" replace/>;
  }

  //  Autenticado
  return children;
}
