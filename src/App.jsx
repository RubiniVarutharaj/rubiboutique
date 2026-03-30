import {Routes,Route} from "react-router-dom"
import {useState} from "react"

import Navbar from "./components/Navbar"
import Cart from "./components/Cart"
import Footer from "./components/Footer"

import Home from "./pages/Home"
import Products from "./pages/Products"

function App(){

const products=[
{id:1,name:"Floral Dress",price:1200,image:"https://rukminim2.flixcart.com/image/480/640/xif0q/dress/l/u/6/l-lw-9102-bl-tilton-original-imagh2wk2suqng7z.jpeg?q=90"},
{id:2,name:"Red Top",price:900,image:"data:image/jpeg;base64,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"},
{id:3,name:"Blue Jeans",price:1500,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ48JJAnLo5aBf4M6jUxT6zYTS25dCL2whfjQ&s"},
{id:4,name:"Kurti",price:1100,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt8ORU0qPZsSAudfFulKgNiLzSZujPMbmKsg&s"},
{id:5,name:"Skirt",price:1000,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3UWGmawKspHlBAVqBhQHUIF3EYekyUR8Lqw&s"},
{id:6,name:"Jacket",price:2000,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiUrewA9ORMZgjE8T3Dat5-6khiCXX3a0l7A&s"},
{id:7,name:"Party Gown",price:2500,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXvg-uvax8MEQPoMQQutvuGTYblOg9DGuXwQ&s"},
{id:8,name:"Casual Shirt",price:800,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4JvscpWFmCynK7Kv2EBbWmVT5ZFidKykRiA&s"},
{id:9,name:"Black Dress",price:1700,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXvg-uvax8MEQPoMQQutvuGTYblOg9DGuXwQ&s"},
{id:10,name:"Summer Top",price:700,image:"https://media.istockphoto.com/id/1324844508/photo/gorgeous-woman-wearing-beautiful-maxi-dress-posing-against-wall-with-a-wild-grape.jpg?s=612x612&w=0&k=20&c=BJrcuLt0m5Hm6zOhgO-E0TGqIxzWKdecgw1xcOu1aN4="},
{id:11,name:"Pink Kurti",price:1300,image:"https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRvRdGWA89EyNu9kWfQb0Njenp0BQGkFmAn3nzeI1nmswq6vTMXbBhoWkkwiq4v0KWk2OcNLol1wLgpBd9HiePdRh1Bhij4vbHxPMT9Iwup_3hVtCq16OEbOcg"},
{id:12,name:"White Dress",price:1600,image:"https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRiPQeTiO0Fox-QoGlHToJ5ZUe_DXQBBHQWXorpnKxsKUpPThPJxAj47CQbHGLdAJFsz8NUTVub0QIKFdbMUtvnsYnCJZ2VjkXBJv_dT-zHTdFI5UHyNDds2A"},
{id:13,name:"Denim Jacket",price:2100,image:"https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRd9M2PusfyRWKQIGLe_uLZ6siQxtvqWD5ER5USGS-3fP0YVp_UPLxied3eGBpXPhY-WupRLjx8mYuEwq320Ja-vmXab-x92TtdpxzqaoxLHJkcJ6audkLrRg"},
{id:14,name:"Long Skirt",price:1400,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROLInp3WWBgxBLvytzHxkSDNTww5NRgy3BNA&s"},
{id:15,name:"Crop Top",price:600,image:"https://images.unsplash.com/photo-1618232468971-54188a224417?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2lybCUyMGRyZXNzfGVufDB8fDB8fHww"},
{id:16,name:"Fashion Coat",price:3000,image:"https://static.vecteezy.com/system/resources/thumbnails/026/680/634/small/pink-female-dress-mock-up-isolated-on-white-background-ai-generative-photo.jpg"},
{id:17,name:"Elegant Gown",price:3500,image:"https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/21334304/2023/10/4/10d96212-4d28-447f-8ab7-cd15b91e503f1696406650695-anayna-Red-Floral-Ethnic-A-Line-Cotton-Midi-Ethnic-Dress-764-6.jpg"},
{id:18,name:"Printed Kurti",price:1200,image:"https://images.unsplash.com/photo-1618232468971-54188a224417?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2lybCUyMGRyZXNzfGVufDB8fDB8fHww"},
{id:19,name:"Stylish Top",price:950,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROLInp3WWBgxBLvytzHxkSDNTww5NRgy3BNA&s"},
{id:20,name:"Designer Dress",price:4000,image:"https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRd9M2PusfyRWKQIGLe_uLZ6siQxtvqWD5ER5USGS-3fP0YVp_UPLxied3eGBpXPhY-WupRLjx8mYuEwq320Ja-vmXab-x92TtdpxzqaoxLHJkcJ6audkLrRg"}
]

const [cart,setCart]=useState([])

const addToCart=(product)=>{

const exist=cart.find(x=>x.id===product.id)

if(exist){
setCart(
cart.map(x=>
x.id===product.id
? {...x,qty:x.qty+1}
: x
)
)
}else{
setCart([...cart,{...product,qty:1}])
}

}

const increase=(id)=>{
setCart(cart.map(item=>
item.id===id
? {...item,qty:item.qty+1}
:item
))
}

const decrease=(id)=>{
setCart(
cart.map(item=>
item.id===id
? {...item,qty:item.qty-1}
:item
).filter(item=>item.qty>0)
)
}

const remove=(id)=>{
setCart(cart.filter(item=>item.id!==id))
}

return(

<>

<Navbar cartCount={cart.length}/>

<Routes>

<Route path="/" element={<Home/>}/>

<Route
path="/products"
element={<Products products={products} addToCart={addToCart}/>}
/>

<Route
path="/cart"
element={
<Cart
cart={cart}
increase={increase}
decrease={decrease}
remove={remove}
/>
}
/>

</Routes>

<Footer/>

</>

)

}

export default App