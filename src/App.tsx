import "./App.scss";
import Loan from "./components/pages/Loan/Loan.tsx";
import Home from "./components/pages/Home/Home.tsx";
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/credit-card" element={<Loan />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
