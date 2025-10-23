import Card from "./Card"
import Header from "./Header"
import { useEffect , useState} from "react"
import List from "./List"

function App() {
  
  const [product , setproduct] = useState([])
  const [list , addtocard] = useState([])
  const [price , setprice] = useState([0])
 
  let getproduct = async () => {
    const result = await fetch("https://fakestoreapi.com/products");
    const data = await result.json()
    setproduct(data)
  }

  let cartFunction = (item) => {
    if (!list.includes(item)){
        addtocard ([...list , item])
        setprice( parseInt(price) + parseInt(item.price))
    }
    else{
      alert("This item already added")
    }

  }

  let removeFunction = (item) => {
    let indexNumber = list.findIndex((i) => i.title == item.title);
    list.splice(indexNumber , 1)
    addtocard ([...list])
    setprice( parseInt(price) - parseInt(item.price))
  }

  let cartOpen = () => {
    document.getElementsByClassName("cartContain")[0].style.display = "block"
  }

  let cartclose = () => {
    document.getElementsByClassName("cartContain")[0].style.display = "none"
  }

  useEffect (() => {
    getproduct()
  } , [])

  return ( <div className="wholeContainer">
    <Header list = {list} cartOpen = {cartOpen }></Header>
    <div className="cardParant">
      {
        product.map((item , key) => {
          return <Card index = {key} product = {item} cartFunction = {cartFunction}></Card>
        })
      }
    </div>
    
    <div className="cartContain">
      <div className="cartBx">
        <div className="clear">
          <p className="cartTitleTxt">Your Cart</p>
          <img src="https://flaticons.net/icon.php?slug_category=mobile-application&slug_icon=close" className="closeIcon" onClick={ () => cartclose()}></img>
        </div>
        <ul className="listParent">
          {
            list.length == 0 ? <li className="emptyTxt">Cart it empty...</li> : 
              list.map((item , index) => {
                return  (item.lenght == 0) ? <li>Cart it empty</li> : <List index = {index} item = {item} removeFunction = {removeFunction}></List>
              })
          }
        </ul>
        <div className="totalBx">
          <p className="totalTx">Total</p>
          <p className="totalValue">$ {price}</p>
        </div>
      </div>
    </div>

  </div> )
}

export default App
