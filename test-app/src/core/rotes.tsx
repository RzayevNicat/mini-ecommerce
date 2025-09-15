import App from "../App.jsx";
import Basket from "../views/Basket/index.js";
import Home from "../views/Home/index.js";
import Detail from "../views/ProductDetails/index.js";
import Products from "../views/Products/index.js";
import User from "../views/User/index.js";
import { paths } from "./paths.js";

export const mainRoute = [
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: paths.home,
                element: <Home />,
            },
            {
                path: paths.products,
                element: <Products />,
            },
            {
                path: paths.product_details,
                element: <Detail />,
            },
            {
                path: paths.user,
                element: <User />,
            },
            {
                path: paths.basket,
                element: <Basket />,
            },

        ]
    }]
