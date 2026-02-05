import CareScale from "./CareScale"
import '../styles/PlantItem.css'

function PlantItem({name, cover, id, light, water}){
    return (
        <li key={id} className="lmj-plant-item" >
            <img className="lmj-plant-item-cover" src={cover} onClick={()=>handleClick(name)}/>
            {name}
            <div >
                <CareScale careType='light' scaleValue={light}  />
                <CareScale careType='water' scaleValue={water} />
            </div>
        </li>
    )
}
function handleClick(name){
   alert(`Vous voulez acheter une ${name}? Tres bon choix`)
}



function careInformation(light, water){
    const tab=['peu', 'modérement', 'beaucoup'];
    alert(`Cette plante necessite ${tab[light-1]} de lumière et ${tab[water-1]} d'eau`)
}
export default PlantItem;