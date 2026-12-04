import { Routes, Route } from "react-router-dom"
import Kezdolap from "../Pages/Kezdolap"
import Rolunk from "../Pages/Rolunk"
import Kapcsolatok from "../Pages/Kapcsolatok"
export default function Tartalom() {
    return(
        <main>
            <h2>Tartalom</h2>
            <Routes>
                <Route path="/" element={<Kezdolap />} />
                <Route path="/rolunk" element={<Rolunk />} />
                <Route path="/kapcsolatok" element={<Kapcsolatok />} />
            </Routes>
        </main>
    )
}