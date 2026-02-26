import "./App.css";
import { RouterProvider } from "react-router-dom";
import { useState, Suspense } from "react";
import { createAppRoutes } from "./routes";

function App() {
  const [isLogged, setIsLogged] = useState(false);
  const [username, setUsername] = useState("");

  const router = createAppRoutes({ isLogged, setIsLogged, username, setUsername });

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RouterProvider router={router} />
    </Suspense>
  );
}

export default App;
