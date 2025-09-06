import { QueryClientProvider } from "@tanstack/react-query";
import queryClient from "./lib/utilities/queryClient";
import { Routes, Route } from "react-router";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Routes>
        <Route path="/" element={<></>} />
      </Routes>
    </QueryClientProvider>
  );
}

export default App;
