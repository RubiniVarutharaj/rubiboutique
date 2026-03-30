import {Link} from "react-router-dom"

function Footer(){

return(

<footer className="footer">

<div className="footerContainer">

<div>
<h3>Women Fashion</h3>
<p>Best trendy women's wear collection.</p>
</div>

<div>
<h4>Links</h4>
<Link to="/">Home</Link>
<Link to="/products">Products</Link>
<Link to="/cart">Cart</Link>
</div>

<div>
<h4>Contact</h4>
<p>Email: fashion@gmail.com</p>
<p>Phone: +91 9876543210</p>
</div>

</div>

<p className="copy">© 2026 Women Fashion Store</p>

</footer>

)

}

export default Footer