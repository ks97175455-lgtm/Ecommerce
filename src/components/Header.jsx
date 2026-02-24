import { Link } from "react-router-dom"

function Header(){
    return(
        <>
        <header>
        <h1>🛍 KL University Shop</h1>
        <nav>
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/admin">Admin</Link>
            <Link to="/signup">Signup</Link>
       </nav>
        <div id="user-display">Welcome Kuldeep</div>
         
        </header>
        </>
        
    )
}

export default Header