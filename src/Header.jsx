function Header({list , cartOpen}){
    return (<div className="headerContainer clear">
        <img src="https://www.pngall.com/wp-content/uploads/15/Amazon-Logo-White.png" className="logo"></img>
        <button className="cartBtn" onClick={ () => cartOpen()}>Cart
            <span className="count">{list.length}</span>
        </button>
    </div>)
}

export default Header