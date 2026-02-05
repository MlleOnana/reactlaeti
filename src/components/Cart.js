import '../styles/Cart.css'
import { useEffect, useState } from 'react';



function Cart({cart, updateCart}){
    const items= Object.keys(cart)
    const total= items.reduce((acc,item)=> acc + cart[item].amount* cart[item].price, 0 )
    const [isOpen, setIsOpen]= useState(true);
    
    
    
    

    useEffect(()=>{document.title= `LMJ: ${total}$ d'achats`}, [total])

    function suprressToCart(name, price){
        const currentPlantSaved= cart.find((plant)=> plant.name===name)
        
            const cartFilteredCurrentplant= cart.filter(
                (plant)=>plant.name !==name
            )
            if(currentPlantSaved.amount>1){
                updateCart([...cartFilteredCurrentplant, {name, price, amount: currentPlantSaved.amount-1}])
            }else{
                updateCart([...cartFilteredCurrentplant])
            }
        
       
    }

    

    
     return isOpen ? (
        <div className="lmj-cart">
            {cart.length > 0 ? (
                <div>
                    <h2>Panier </h2>
                    <ul>
                        {
                            cart.map(({name, price, amount}, index)=> (
                                <div >
                                    <span key={`${name}-${index}`}>
                                        {name} {price}$ * {amount}
                                    </span>
                                    <button onClick={()=>suprressToCart(name, price)}>Retirer du panier</button>
                                </div>
                                
                            ))
                        }
                    </ul>
                </div>
            ): (
                <div> Votre panier est vide </div>
            )}

            <div>
                <h3> Total: {total}$</h3>
                <button onClick={()=> updateCart([])}> Vider le panier</button>
            </div>
            <button className='lmj-cart-toggle-button' onClick={()=>setIsOpen(false)}>Fermer le panier</button>
        </div>
        
     ): (
        <div className='lmj-cart-closed'>
            <button className='lmj-cart-toggle-button' onClick={()=>setIsOpen(true)}>Ouvrir le panier</button>
        </div>
        
     )
}


export default Cart