import React from 'react';
import Registration from "./Pages/Registration/Registration";
import Login from "./Pages/Login/Login";
import Home from "./Pages/Home/Home.jsx";
import { ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
  createBrowserRouter,
  Route,
  RouterProvider,
  createRoutesFromElements
} from "react-router-dom";
 import RootLayout from './Component/RootLayout/RootLayout.jsx';
import Chat from './Pages/Chat/Chat.jsx';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route>
      <Route path='/registration' element={<Registration />}></Route>
      <Route path='/login' element={<Login />}></Route>
      <Route path='/' element={<RootLayout />}>
        <Route index element={<Home />}></Route>
        <Route path='/chat' element={<Chat />}></Route>       
        <Route path='/setting' element="setting page"></Route>
        <Route path='/notification' element="notification page"></Route> 
      </Route>
    </Route>
  )
)
const App = () => {
  return (
    <div>
      <RouterProvider router={router} />
        <ToastContainer />  
    </div>
  )
}

export default App