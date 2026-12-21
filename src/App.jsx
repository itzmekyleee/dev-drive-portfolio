import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ExplorerLayout from "./pages/ExplorerLayout";
import FolderPage from "./pages/FolderPages";
import GitHubFolder from "./pages/GitHubFolder";
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* The Layout wraps all pages */}
        <Route path="/" element={<ExplorerLayout />}>

          {/* Default redirect to root folder */}
          <Route index element={<Navigate to="/folder/root" replace />} />

          {/* Live GitHub repositories */}
          <Route path="folder/github" element={<GitHubFolder />} />

          {/* Dynamic route for different folders */}
          <Route path="folder/:folderId" element={<FolderPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App
