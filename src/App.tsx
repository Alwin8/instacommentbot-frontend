
//import 'bootstrap/dist/css/bootstrap.min.css';
import './theme.scss';
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard/DashboardPage';
import LoginPage from './pages/Home/Login';

function App() {
 
  return (
     <Router>
      <div>
        <Routes>
          <Route path="/login" element={<LoginPage/>} />
          <Route path="/" element={<LoginPage/>} />
          <Route path="/dashboard" element={<Dashboard/>} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
