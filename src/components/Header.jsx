import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Header = () => {
    return (
        <nav style={{ backgroundColor: "red", width: "100vw", position: "fixed", top: "0px", right: '0px', left: "0px", justifyContent: "space-around", height: "40px", display: "flex" }}>
          
            <div>
                <NavLink to='/' style={({ isActive }) => ({ color: isActive ? "green" : "white" })}>דף הבית</NavLink>
            </div>
            <div>
                <NavLink to='/about' style={({ isActive }) => ({ color: isActive ? "green" : "white" })}>אודות</NavLink>
            </div>
            <div>
                <NavLink to='/contact' style={({ isActive }) => ({ color: isActive ? "green" : "white" })}>צור קשר</NavLink>
            </div>
            <div>
                <NavLink to='/contry' style={({ isActive }) => ({ color: isActive ? "green" : "white" })}>דף מדינות</NavLink>
            </div>
            
            
        </nav>
    )
}

export default Header