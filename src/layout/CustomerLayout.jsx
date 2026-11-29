import React from 'react'
import { Outlet } from "react-router-dom";
import Nav from '../Components/Nav';
import Footer from '../Components/Footer';
import Logout from "../Components/Logout";
const CustomerLayout = () => {
  return (
    <div>
        
       <Nav></Nav>
        <Outlet></Outlet>
        <Footer></Footer>


    </div>
  )
}

export default CustomerLayout