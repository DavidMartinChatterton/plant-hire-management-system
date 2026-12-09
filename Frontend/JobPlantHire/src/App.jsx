import { Routes as RouterRoutes, Route } from "react-router-dom";

import Home from "./Components/Home";
import CreateOrders from "./pages/OrderHeaderPage.jsx";

import NavBar from './Components/NavBar';


function AppRoutes() {
    return (
        <div className="Routes">

            <NavBar/>
            <RouterRoutes>
                <Route path="/" element={<Home />} />
                <Route path="/CreateOrders" element={<CreateOrders />} />  
            </RouterRoutes>
        </div>
    );
}

export default AppRoutes;