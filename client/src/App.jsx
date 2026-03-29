import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Users from "./Users";
import CreateUser from "./CreateUser";
import Update from "./Update";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Users />} />
                <Route path="/createUser" element={<CreateUser />} />
                <Route path="/update/:id" element={<Update />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
