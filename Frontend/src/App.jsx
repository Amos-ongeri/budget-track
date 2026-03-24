import './App.css'
import { Routes, Route } from "react-router-dom";
import Dashboard from './pages/dashboard';
import LogIn from './pages/login';
import Register from './pages/register';
import Reset from './pages/Reset';
import TopBar from './Components/TopBar';
import Navigation from './Components/navigation';
import BudgetList from './pages/Budgets';



function App() {

  return (
    <div id='SPS'>
    <TopBar/>
    <section id='content'>
      <Navigation/>
      <Routes>
        <Route path="/" element={<Dashboard />}/>
        <Route path='' element={<LogIn />} />
        <Route path='/registration' element={<Register />} />
        <Route path='/reset-password' element={<Reset />} />
        <Route path='/transactions' element={<BudgetList/>} />
      </Routes>
    </section>
    </div>
  )
}

export default App
