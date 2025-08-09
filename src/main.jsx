import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import {createBrowserRouter,RouterProvider,} from "react-router";
import LayOut from './LayOut.jsx';
import LoginPage from './Login/LoginPage.jsx';
import ShopNow from './Pages/ShopNow.jsx';
import CreateAccount from './Login/CreateAccount.jsx';
import Wishlist from './ProductsPage/Wishlist.jsx';
import Card from './Pages/Card.jsx';
import About from './Pages/About.jsx';
import Contact from './Pages/Contact.jsx';
import ErrorPage from './Pages/ErrorPage.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    Component: LayOut,
    children:[
      {
        index: true,
        Component: App,
      },
      {
        path: "signup",
        Component: CreateAccount,
      },
      {
        path: "login",
        Component: LoginPage,
      },
      {
        path: "shop",
        Component: ShopNow,
      },
      {
        path: "wishlist",
        Component: Wishlist,
      },
      {
        path: "cart",
        Component: Card,
      },
      {
        path: "about",
        Component: About,
      },
      {
        path: "contact",
        Component: Contact,
      },
      {
        path: "/",
        Component: ErrorPage,
      }
    ]

  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router} />

  </StrictMode>,
)
