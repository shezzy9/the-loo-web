import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Dashboard';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* The new Zomato-style landing page */}
        <Route path="/" element={<Home />} />
        
        {/* The admin management portal we built earlier */}
        <Route path="/admin" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;