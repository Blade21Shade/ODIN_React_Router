// This is the same code as ProfileOutlet.jsx, but I'm separating them just for proof of concept

import { Link, Outlet } from "react-router"

export default function Profile() {
    return (
        <div>
            <Link to='/'>Home</Link>
            <h1>Profiles are found below</h1>
            <Outlet />
        </div>
    )
}