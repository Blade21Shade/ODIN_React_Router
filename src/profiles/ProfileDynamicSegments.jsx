import { Link, useParams } from "react-router"

import DefaultProfile from './DefaultProfile'
import Jimmy from './Jimmy'
import Donny from './Donny'

export default function Profile() {
    const params = useParams();
    
    return (
        <div>
            <Link to='/'>Home</Link>
            <h1>Profiles are found below</h1>
            {params.name === 'jimmy' ? (
                <Jimmy />
            ) : params.name === 'donny' ? (
                <Donny />
            ) : (
                <DefaultProfile />
            )}
        </div>
    )
}