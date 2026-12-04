import { NavLink } from "react-router-dom"

export default function Menu() {
    return(
        <nav className="navbar navbar-expand-lg navbar-light bg-light ">
            <ul className="navbar me-auto mb-2 mb-lg-0">
                <li className="nav-item"><NavLink to="/" className="nav-link">Kezdőlap</NavLink></li>
                <li className="nav-item"><NavLink to="/rolunk" className="nav-link">Rólunk</NavLink></li>
                <li className="nav-item"><NavLink to="/kapcsolatok" className="nav-link">Kapcsolatok</NavLink></li>
            </ul>
        </nav>
    )
}