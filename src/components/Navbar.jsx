import {Link} from "react-router-dom"

function Navbar({cartCount}){

return(

<div className="navbar">

<h2>Women Fashion</h2>

<div>
<Link to="/">Home</Link>
<Link to="/products">Products</Link>
<Link to="/cart">Cart ({cartCount})</Link>
</div>

</div>

)

}

export default Navbar