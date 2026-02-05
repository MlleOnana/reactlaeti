import { useEffect, useState } from "react";
import '../styles/Footer.css'

function Footer({cart}){
    const [inputValue, setInputValue]= useState('')

    /*useEffect(()=>{
        console.log("Cette alerte s'affiche à chaque rendu")
    })*/

    /*useEffect(()=>{
        console.log("cette alerte s'affichera au premier rendu")
    }, [])*/

    /*useEffect(()=>{
        console.log("cette alerte s'affiche la première fois et qaund mon panier est mis à jour")
    }, [cart])*/

    /*useEffect(()=>{
        return ()=> {
            console.log("cette alerte s'affiche quand cet élément est retiré du DOM")
        }
    })*/


    return (
        <footer className="lmj-footer">
            <div className="lmj-footer-elem">
                Pour les passionné.e.s de plantes
            </div>
            <div className="lmj-footer-elem"> Laissez nous votre email: </div>
            <input onBlur={()=>valideEmail(inputValue)} value={inputValue} onChange={(e)=>setInputValue(e.target.value)} />
            
        </footer>
    )
}

function valideEmail(email){
    if(!email.includes('@')){
        alert(`Votre email n'est pas valide`)
    } else{
        alert('email validé')
    }
}
export default Footer;