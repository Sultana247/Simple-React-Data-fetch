import { useEffect, useState } from "react"
import Country from "./Country";
import './countries.css';

const Countries=() =>{
    const [Countries, setCountries]=useState([]);
    const [visitedCountries, setVisitedCountries]=useState([]);

    useEffect(()=>{
        fetch('https://restcountries.com/v3.1/all?fields=name,capital,region,flags,cca3,population')
        .then(res=>res.json())
        .then(data=>setCountries(data));
    },[])
   
    const handleVisitedCountires=(country)=>{
        console.log(country);
        const newVisitedCountries = [...visitedCountries, country];
        setVisitedCountries(newVisitedCountries);
        
        
    }

    return(
        <div>
            <h3>Countries</h3>
            <h4>Total Countries: {Countries.length} </h4>
            <div>
                <h4>Visited Countries: {visitedCountries.length}</h4>
            {
                visitedCountries.map(country=>
                <li key={country.cca3}>{country.name.common}
                <br />
                <img className="visited-image" src={country.flags.png} alt={country.flags.alt} />
                </li>)
            }
            </div>
         <div className="country-container">
             {
            Countries.map(country=>
            <Country handleVisitedCountires={handleVisitedCountires} key={country.cca3} country={country}></Country>
        )
          }
         </div>
        </div>
    )
}

export  default  Countries;