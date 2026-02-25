
import React from 'react'
import { useNavigate,useParams } from 'react-router-dom'
import countries from '../../data/data'

const ProductDetails = () => {
    const { countryId } = useParams()  // כתיב נכון

    const country = countries.find(p => p.id === Number(countryId))
    const navigate=useNavigate()

    if (!country) return <div>Country not found</div>

    const Handelclick=()=>{
      navigate(-1)
    }

    return (
        <div>
            <h2>Name: {country.name}</h2>
            <h3>Capital: {country.capital}</h3>
            <h4>Food: {country.food}</h4>
            <img src={country.img} alt={country.name} className='country-img' />
            <tr/>
            <button onClick={Handelclick}>לרשימת המדינות</button>
        </div>
    )
}

export default ProductDetails