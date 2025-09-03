import { Link } from "react-router-dom"
function Nav() {
    return(
        <div>
            <nav>
                <Link to= '/login'>Login</Link>
                <Link to='/home'> Home</Link>
            </nav>
        </div>
    )
}

export default Nav

