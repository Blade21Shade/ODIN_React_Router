import { Link } from "react-router"

export default function ErrorPage() {
    return (
        <div>
            <p>Some routing error has occurred, leading to this page.</p>
            <Link to='/'>Return Home</Link>
        </div>
    )
}