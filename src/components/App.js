import Banner from "./Banner";
import Cart from "./Cart";
import ShoppingList from "./ShoppingList";
import logo from '../assets/logo.jpg'
import QuestionForm from "./QuestionForm";
import Footer from "./Footer";
import { useState, useEffect } from "react";

function App() {
  const title= 'la maison jungle'
  const carts= localStorage.getItem("cart")
  const [cart, updateCart]= useState(carts? JSON.parse(carts): []);
  const [isFooterShown, updateIsFooterShown]= useState(true)
  
  useEffect(()=>{ 
    localStorage.setItem('cart', JSON.stringify(cart), [cart])
  })
  
  return ( 
    <div>
      <Banner>
        <img src={logo} className='logo-lmj' alt='la maison jungle'/>
        <h1 className='lmj-title'>{title}</h1>
      </Banner>
      <Cart cart={cart} updateCart={updateCart} />
      <ShoppingList cart={cart} updateCart={updateCart} />
      <button onClick={()=>updateIsFooterShown(!isFooterShown)}> Cacher </button>
      {isFooterShown && <Footer cart={cart}/>}
      {/*<Footer cart={cart}/>*/}
      {/*<QuestionForm />*/}
      
    </div>
    
  )
}


export default App;