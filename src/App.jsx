import Home from "./pages/Home";
import NewYear from "./pages/NewYear";
import {BrowserRouter, Routes, Route } from "react-router-dom";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/new-year" element={<NewYear />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
