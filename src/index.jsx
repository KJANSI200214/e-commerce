
import "./index.css"
import ReactDOM from "react-dom/client"
import Heading from "./components'/heading"
import Hero from "./components'/hero"
import Product from "./components'/product"
import Footer from "./footer"
import ProductCard from "./components'/productcard"
import { createBrowserRouter, Form, Outlet, RouterProvider } from "react-router-dom";
import Counter from "./counter"
import Component from "./components'/component"
import ErrorPage from "./components'/errorpage"
import ProductDetails from "./components'/productdetails"
import ContactForm from "./components'/ContactForm"


const Home = () => {
    return (
        <>
            {/* <Heading /> */}
            <Hero />
            <Product />
            {/* <ProductCard/> */}
             {/* <Footer /> */}
        </>
    )
}
const AppLayout = () => {
    return (
        <>
            <Heading />
            <Outlet />
            <Footer />
        </>
    )
}
const router = createBrowserRouter([

    {
        path: "/",
        element: <AppLayout />,
        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path: "/ContactForm",
                element: <ContactForm/>
            }, {
                path: "/product/:datas_id",
                element: <ProductDetails />
            },{
                path : "/component",
                element : <Component/>
            },
        ],
        errorElement:<ErrorPage/>
    },

])
const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(<RouterProvider router={router} />);
