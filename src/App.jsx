import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Desktop from "./pages/Desktop";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* The desktop is the landing page */}
        <Route path="/" element={<Desktop />} />

        {/* Deep links still open the right window on the desktop */}
        <Route path="/folder/:folderId" element={<Desktop />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
