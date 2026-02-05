import { plantList } from "../data/liste_plantes"
import '../styles/ShoppingList.css'
import CareScale from "./CareScale"
import PlantItem from "./PlantItem"
import { useEffect, useState } from "react"
import Categories from "./Categories"


function ShoppingList({cart, updateCart}){
    const categories= plantList.reduce((acc, plant)=> acc.includes(plant.category)? acc: acc.concat(plant.category), [])
    const isSpecialOfer= ((solde)=> solde===true? <div className="lmj-sales">Soldes</div>: null)
    const [categorie, updateCategory]= useState('');
    const items= Object.keys(cart)
    const [modal, isModalOpen]= useState(false)
    const [modalItem, isModalItem]= useState(null)

    function addToCart (name, price){
        const currentPlantSaved= cart.find((plant)=> plant.name===name)
        if(currentPlantSaved){
            const cartFilteredCurrentplant= cart.filter(
                (plant)=>plant.name !==name
            )
            updateCart([...cartFilteredCurrentplant, {name, price, amount: currentPlantSaved.amount+1}])
        } else{
            updateCart([...cart, {name, price, amount: 1}])
        }
        
    }
    
    return (
       <div> 
            <Categories categorie={categorie} updateCategorie={updateCategory}/>
            <ul className='lmj-plant-list'>
            {plantList.map(({id, name, cover, light, water, price, category})=> !categorie || categorie=== category ? (
                <div key={id} >
                    <PlantItem id={id} cover={cover} name={name} light={light} water={water}/>
                    <button onClick={()=>addToCart(name, price)}>ajouter</button>
                    <button onClick={()=>{
                        isModalOpen(true)
                        isModalItem([name, price])
                    }} >plus</button>
                    
                </div>  
                ): null)}
                {modal && (
                        <div className="modal-over">
                            <div  className="modal" >
                                <h1>{modalItem[0]} </h1>
                                <br/>
                                <h6>le prix est de {modalItem[1]}$</h6>
                                <button onClick={()=>{
                                isModalOpen(false)
                                isModalItem(null)
                            }}>Close</button>
                            </div>
                        </div>
                    )}
            </ul>
       </div>
    )
}

export default ShoppingList