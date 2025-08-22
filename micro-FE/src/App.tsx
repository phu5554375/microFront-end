import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import { lazy, Suspense } from "react";

// Import component từ remote-a (dùng dynamic import)
const RemoteAApp = lazy(() => import("remote_a/App"));

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/remote-a"
          element={
            <Suspense fallback={<div>Loading Remote...</div>}>
              <RemoteAApp />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;