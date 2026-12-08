import { Link, useParams } from "react-router"

export default function ProfileConstructor() {
    const params = useParams();
    
    return(
        <div>
            <p>Hello, I'm {params.name}!</p>
            <Link to='/'>Home</Link>
        </div>
    )
}