import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

function Home(){

const navigate = useNavigate()

const images = [
"https://img.freepik.com/free-vector/fashion-sale-with-discount-template_23-2148936503.jpg?semt=ais_rp_progressive&w=740&q=80",
"https://marketplace.canva.com/EAF0XmkzgQA/1/0/1600w/canva-gray-minimalist-new-collection-banner-O7EU5YM_MGU.jpg",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMBgjZVHVzQ_9rvAPqr-Gi0_x4B5pdVJk2Lg&s"

]

const [index,setIndex] = useState(0)

useEffect(()=>{

const interval = setInterval(()=>{

setIndex((prev)=> (prev + 1) % images.length)

},3000)

return ()=> clearInterval(interval)

},[])

return(

<div className="home">

<div className="slider">

<img src={images[index]} />

</div>

<h1>Women Fashion Store</h1>

<button onClick={()=>navigate("/products")}>
Go to Products →
</button>

</div>

)

}

export default Home