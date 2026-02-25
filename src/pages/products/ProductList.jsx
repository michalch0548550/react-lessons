import React from 'react'
import countries from '../../data/data'
import { Link} from 'react-router-dom'

const ProductList = () => {

  return (
    <div>
        <h2>Hello contry list</h2>
        {countries.map(p => (
            <div key={p.id}>
                <Link to={`${p.id}`}>{p.name}</Link>
            </div>
        ))}
    </div>
  )
}

export default ProductList