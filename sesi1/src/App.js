import React,{useState} from "react";
import {BrowserRouter,Routes,Route} from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Peminjaman from "./pages/Peminjaman";
import User from "./pages/User";

function App(){

const [data,setData]=useState([]);


return(

<BrowserRouter>

<Navbar/>

<div style={{display:"flex"}}>

<Sidebar/>

<div style={{flex:1}}>

<Routes>

<Route path="/" element={<Dashboard data={data}/>}/>

<Route path="/peminjaman" element={<Peminjaman data={data} setData={setData}/>}/>

<Route path="/user" element={<User data={data}/>}/>

</Routes>

</div>

</div>

</BrowserRouter>

)

}

export default App;