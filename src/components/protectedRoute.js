import { Navigate } from "react-router-dom";

function ProtectedRoute({ isLogged, children }) { 
/* here children prop is equilvalent to the component placed inside the ProtectedRoute
in the routes.js file like <Users {...authProps} /> and <AuthProfile {...authProps} /> */
  if (!isLogged) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default ProtectedRoute;
