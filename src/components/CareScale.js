function CareScale({scaleValue, careType}){
    const range= [1, 2, 3]
    const scaleType= careType=== 'light'? '@': ' #'

    return (<div onClick={()=>careinfo(scaleValue, careType)}>
        {range.map((rangeElem)=> scaleValue>= rangeElem? (<span key={rangeElem.toString()}>{scaleType}</span>): null)}
    </div>)
}

function careinfo(care, careTyp){
    const tab=['peu', 'modérement', 'beaucoup'];
    alert(`cette plante a besoin de ${tab[care-1]} de ${careTyp}`);
}

export default CareScale