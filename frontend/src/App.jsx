import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css'
import DateForm from './page/applyLeave/ui/applyLeave';
import Login from './page/ui/login';
import Navbar from './components/Navbar';
import PendingRequestsPage from './page/pendingLeaves/logic';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <Routes>
          <Route index path="/" element={<Login />} />
          <Route path="/leave-apply" element={<DateForm />} />
          <Route path="/pending-leave" element={<PendingRequestsPage />} />
          
        </Routes>
      </div>
    </Router>

  )
}
export default App
