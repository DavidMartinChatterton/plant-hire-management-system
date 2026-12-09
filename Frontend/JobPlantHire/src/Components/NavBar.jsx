import { Link } from 'react-router-dom'

function NavBar() {
  return (
    <div>
        <nav className="main-nav">
            <Link to='/CreateOrders'> Order management </Link>
        </nav>
    </div>
  )
}

export default NavBar