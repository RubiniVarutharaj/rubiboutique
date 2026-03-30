import ProductCard from "../components/ProductCard"

function Products({products,addToCart}){

return(

<div>

<h1>Women Collection</h1>

<div className="grid">

{products.map(p=>(
<ProductCard
key={p.id}
product={p}
addToCart={addToCart}
/>
))}

</div>

</div>

)

}

export default Products