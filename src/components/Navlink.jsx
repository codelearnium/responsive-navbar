import React from 'react'
import { Link } from 'react-router-dom'

export const Navlink = ({toggleNavbar}) => {

let links = [
   {
      path: "/",
      label: "Home"
   },
   {
      path: "/about",
      label: "About"
   },
   {
      path: "/products",
      label: "Product"
   },
   {
      path: "/blog",
      label: "Blog"
   },
   {
      path: "/login",
      label: "Login"
   }
]

  return (
     links.map((link,ind)=>{
        return  <Link  
        key={ind} 
        to={link.path} 
        onClick={toggleNavbar}
        className='md:text-xl font-bold py-1 px-2 rounded-xl hover:bg-blue-600'
        >
        {link.label}
        </Link>
     })
  )
}
