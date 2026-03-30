import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "../app/layout/App";
import HomePage from "../features/home/HomePage";
import Catalog from "../features/catalog/Catalog";
import ProductDetail from "../features/catalog/ProductDetail";
import ContactPage from "../features/contact/ContactPage";
import BasketPage from "../features/basket/BasketPage";
import AboutPage from "../features/about/AboutPage";
import ServerError from "../app/error/ServerError";
import NotFound from "../app/error/NotFound";
import CheckoutPage from "../features/checkout/CheckoutPage";
import LoginForm from "../features/account/LoginForm";
import RegisterForm from "../features/account/RegisterForm";
import RequireRoute from "./RequireRoute";
import CheckoutSuccess from "../features/checkout/CheckoutSuccess";
import OrderPage from "../features/order/OrderPage";
import OrderDetailedPage from "../features/order/OrderDetailedPage";
import InventoryPage from "../features/admin/InventoryPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
    {element: <RequireRoute/>, children:[
      { path: "checkout", element: <CheckoutPage /> },
      {path : "checkout/success", element: <CheckoutSuccess/>},
      {path: "order", element: <OrderPage/>},
      {path: "order/:id", element: <OrderDetailedPage/>},
      {path: "inventory", element: <InventoryPage/>}
    ]},    

      { path: "", element: <HomePage /> },
      { path: "catalog", element: <Catalog /> },
      { path: "catalog/:id", element: <ProductDetail /> },
      { path: "about", element: <AboutPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "basket", element: <BasketPage /> },
      { path: "register", element: <RegisterForm /> },
      { path: "login", element: <LoginForm /> },
      
      { path: "server-error", element: <ServerError /> },
      { path: "not-found", element: <NotFound /> },
      { path: "*", element: <Navigate replace to="/not-found" /> },
    ],
  },
]);
