import { Link } from "react-router"

export default function DefaultProfile() {
    return(
        <div>
            <p>I'm the Default profile!</p>
            <Link to='/'>Home</Link>
        </div>
    )
}