import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing.jsx';
import Registration from './pages/Registration.jsx';
import SuccessPage from './pages/SuccessPage.jsx';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/success" element={<SuccessPage />} /> 
      </Routes>
    </Router>
  );
}

export default App;
