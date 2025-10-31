import App from "../App.jsx";
import NotFound from "../components/layout/404/notfound.js";
import Basket from "../views/Basket/index.js";
import Home from "../views/Home/index.js";
import Detail from "../views/ProductDetails/index.js";
import Products from "../views/Products/index.js";
import { paths } from "./paths.js";
import UserProfile from "../views/UserProfile/index.js";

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
                path: paths.basket,
                element: <Basket />,
            },
            {
                path: paths.user_profile,
                element: <UserProfile />,
            },


        ]
    },
    {
        path: paths.not_found,
        element: <NotFound />,
    },
]
