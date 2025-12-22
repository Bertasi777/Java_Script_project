import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar       from "./components/Navbar";
import Table        from "./components/Table";      
import HomePage     from "./pages/HomePage";
import Page         from "./pages/page";
import axios        from "axios";
import "./App.css";

axios.defaults.baseURL = 'http://localhost:5000';

function App() {
    
    return(

        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <Routes>
                <Route 
                    path="/"
                    element={
                        <>
                            <Navbar/>
                            <HomePage/>
                        </>
                    }
                />

                <Route
                    path="/page"
                    element={

                        <>
                            <Navbar/>
                            <Page/>
                        </>
                    }
                />

            </Routes>

        </Router>

    )
}

export default App;
