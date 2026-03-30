function Cart({cart,increase,decrease,remove}){

const total=cart.reduce((sum,item)=>sum+item.price*item.qty,0)

return(

<div className="cart">

<h1>Shopping Cart</h1>

{cart.map(item=>(

<div className="cartItem" key={item.id}>

<h3>{item.name}</h3>

<p>₹{item.price}</p>

<div>

<button onClick={()=>decrease(item.id)}>-</button>

<span>{item.qty}</span>

<button onClick={()=>increase(item.id)}>+</button>

<button onClick={()=>remove(item.id)}>Remove</button>

</div>

</div>

))}

<h2>Total ₹{total}</h2>

</div>

)

}

export default Cart