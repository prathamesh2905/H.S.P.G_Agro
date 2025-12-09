import React from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from './Navbar';
import Home from './Home'
import Profile from './Profile'
import CompanyInfo from './CompanyInfo';
import Contact from './Contact';
function App() {
  return (
    <div>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='profile' element={<Profile/>}/>
        <Route path='companyinfo' element={<CompanyInfo/>}/>
        <Route path='contact' element={<Contact/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App