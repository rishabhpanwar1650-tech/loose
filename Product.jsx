
// function Product(props) {
//      console.log(props.title);
//     return (
//         <>
//         <h1>Title : {props.title}</h1>
//          <h1>Price : {props.price}</h1>
//         </>
//     )
// }


function Product({title , price , features}) {
    let isDiscount = price >=30000;
    let styles = {backgroundColor : isDiscount ? "lightgreen" : ""};
     const list = features.map( (item) => <li>{item}</li>)
    return (
        <>
        <div style = {styles}>
        <h1>{title}</h1>
        <h2>{price}</h2>
        <p >{isDiscount ? "Discount of 5%" : null}</p>
        <p>{list}</p>
        </div>
        </>
    );
}


export default Product;