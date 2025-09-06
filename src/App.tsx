import { QueryClientProvider } from "@tanstack/react-query";
import queryClient from "./lib/utilities/queryClient";
import { Routes, Route } from "react-router";
import ProtectedRoute from "./components/layouts/ProtectedRoute";
import BaseLayout from "./components/layouts/BaseLayout";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Routes>
        <Route path="/" element={<></>} />
        <Route
          path="app"
          element={
            <ProtectedRoute>
              <BaseLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<></>} />
          <Route path="settings" element={<></>} />
        </Route>
      </Routes>
    </QueryClientProvider>
  );
}

export default App;
