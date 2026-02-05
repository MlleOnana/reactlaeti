import { useState } from "react"
import { plantList } from "../data/liste_plantes"
function Categories({categorie, updateCategorie}){
    const categories= plantList.reduce((acc, plant)=> acc.includes(plant.category)? acc: acc.concat(plant.category), [])
    //categories.splice(0,0,' ')

    const handle= (even)=>{}

    return (
        <div>
            <select value={categorie} onChange={(e)=>updateCategorie(e.target.value)}>
                <option key='none' value='' on></option>
                {categories.map((cat)=>(
                    <option key={cat}>{cat}</option>
                ))}
            </select>
            <button onClick={()=>updateCategorie('')}>Reinitialiser</button>
        </div>
        
    )
}

export default Categories