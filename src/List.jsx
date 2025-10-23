function List({index , item , removeFunction}){
    return (
        <li className="cartList" id = {index}>
            <img src= {item.image} className="listImg"></img>
            <p className="listTitle"> { item.title} </p>
            <p className="listPrice">$ {item.price} </p>
            <button className="removeBtn" onClick={() => {removeFunction(item)}}>Remove</button>
        </li>
    )
}

export default List