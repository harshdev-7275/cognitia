import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ChatBotPage from "./pages/ChatBotPage";

import "./App.css";
import { Sidebar } from "./components/layout";

function App() {
  return (
    <Router>
      <div className="dark flex">
        <Sidebar />
        <div className="flex-1 ">
          <Routes>
            <Route path="/chat-bot" element={<ChatBotPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
