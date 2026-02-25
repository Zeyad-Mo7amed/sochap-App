import { createBrowserRouter } from "react-router-dom";
import Mainlayout from "../Layouts/MainLayout/Mainlayout";
import Home from "../Pages/Home/Home";
import Profile from "../Pages/Profile/Profile";
import Notfound from "../Pages/Notfound/Notfound";
import AuthLayout from "../Layouts/AuthLayout/AuthLayout";
import Login from "../Pages/Auth/Login/Login";
import Register from "../Pages/Auth/Register/Register";
import MainProtectedRoute from "../guard/MainProtectedRoute";
import AuthProtected from "../guard/AuthProtected";
import PostDetailes from "../Pages/PostDetailes/PostDetailes";
import Settings from "../components/Settings/Settings";

export const routes = createBrowserRouter([
  {path:'' , element:<MainProtectedRoute><Mainlayout/></MainProtectedRoute>,children:[
    {index:true , element:<Home/>},
    {path:'profile', element:<Profile/>},
    {path:'postDetalis/:id', element:<PostDetailes/>},
    {path:'settings', element:<Settings/>},
    {path:'*', element:<Notfound/>},
  ]},
  {path:'auth', element:<AuthProtected><AuthLayout/></AuthProtected> , children:[
    {path:'login' , element:<Login/>},
    {path:'signup' , element:<Register/>},
  ]}
]);
