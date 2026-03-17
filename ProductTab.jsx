import Product from "./Product.jsx";

function ProductTab() {
    let options  = ["hi-tech", "stationery", "electronics"];
    return(
        <>
        <Product title = "Phone" price = {30000} features = {options}/>
    <Product title = "Pens" price = {30} features = {["durable", "Ball ", "Long Writing"]}/>
    {/* <Product title = "Laptop" price = {50000} features = {{a:"Intel", b: "Rtx" , c: "24Gb ram"}}/> */}
    {/* is vale <Product me features me object pass kiya hai tho Product cokmponent me jake 
    features.a , features.b , features.c karke access kr skte hai 
    
    ab next ye hai ke abhi array ke elements ek sath print ho rhe hai 
    tho inhe as an list print krane ke liye : 
    1.let options  = [<li>"hi-tech"</li>, <li>"stationery"</li>,<li> "electronics"</li>];
    
    2. map function ka use krke bhi kr skte hai jaise ki niche diya hai :
    let options  = ["hi-tech", "stationery", "electronics"];
    options = options.map( (item) => <li>{item}</li> );

    isi kam ko humne product component me kr diya hai
    
    ab next hai conditional statemeent
    1. ternary operator ka use krke
     example : 
     <p>{price>30000 ? "Discount of 5%" : null}</p>
                                            |
                                            null means kuch bhi print nhi krna
    2. logical AND operator ka use krke
        example :
        <p>{price>30000 && "Discount of 5%"}</p>



    next is Dynamic Styling : 
     ex : 
      let style = {backgroundColor : isDiscount ? "lightgreen" : ""};

      now back to readme file
    
    */}
        </>
    );

}

export default ProductTab;