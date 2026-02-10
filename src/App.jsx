 //import React,{ useState } from 'react'

import './App.css'
import { Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';


import Home from '../pages/cms/homepage/Home'; 
import UserType from '../pages/cms/signuptype/SignupType';
import FreelancerSignup from '../pages/auth/freelancerSignup/FreelancerSignup';
import Otp from "../pages/cms/otp/Otp";
import ClientSignup from '../pages/auth/clientSignup/ClientSignup';
import Signin from '../pages/auth/signIn/signIn';
import Contact from '../pages/cms/contact/Contact';

function App() {
  //const [count, setCount] = useState(0)
  const queryClient = new QueryClient();

  return (
    <>
      <QueryClientProvider client={queryClient}>
      <Toaster
      position="top-center"
      reverseOrder={false}
      gutter={8}
      containerClassName=""
      containerStyle={{}}
      toastOptions={{
        // Define default options
        className: "",
        duration: 5000,
        style: {
          background: "#363636",
          color: "#fff",
        },

        // Default options for specific types
        success: {
          duration: 3000,
        },
        error: {
          duration: 5000,
        },

      }}
    />
        
          <Routes>
          <Route path= "/" element= {<Home/>} />
          <Route path= "/usertype" element= {<UserType/>} />
          <Route path="/signup/freelancer" element={<FreelancerSignup/>}/>
          <Route path="/otp" element={<Otp />} />
          <Route path="/signup/client" element={<ClientSignup />} />
          <Route path="/login" element={<Signin/>}/>
          <Route path="/Contact" element={<Contact/>}/>
            
          </Routes>
      </QueryClientProvider>
    </>
  )
}

export default App
