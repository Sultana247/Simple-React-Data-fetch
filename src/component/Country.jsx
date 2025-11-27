import { useState } from "react"

import './Country.css';
const Country =({country, handleVisitedCountires})=>{
    const {name, flags, cca3, population}=country;
    
    const [visited, setVisited] = useState(false);

    const handleVisited =()=>{
        setVisited(!visited);
    }
    
    return (
        <div className={`country ${visited && 'visited'}`}>
            <h4>Country name: {name.common}</h4>
            <img src={flags.png} alt="" />
            <h4>Population: {population}</h4>
            <button  onClick={handleVisited}>{visited ? 'Visited' : 'Want to visit'}</button>
            {visited && 'I have visited the country.'}
            <hr />
            <button onClick={()=>handleVisitedCountires(country)}>Mark as visited</button>
        </div>
    );
};

export default Country;