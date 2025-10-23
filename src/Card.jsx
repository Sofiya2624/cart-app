function Card({index , product , cartFunction}){
    return (
        <div id={index} className="cardDiv">
            <img src={product.image} />
            <p className="title">{product.title}</p>
            <p className="price">${product.price}</p>
            <button onClick={() => cartFunction(product)} className="btn"> Add to cart </button> 
        </div>
    );
}


export default Card