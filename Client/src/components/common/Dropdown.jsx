import React from 'react'
import { dropLink } from '../data/Navlink'
import { LuX } from 'react-icons/lu'
import { Link } from 'react-router-dom'

const Dropdown = ({isclose , open}) => {
  return (
    <div>
      <div className="">
          <LuX/>
      </div>
      <div className="">
          <ul className="flex flex-col gap-4 py-5">
               {dropLink.map((link , i) => (
                    <Link>
                         <li>{link.name}</li>
                    </Link>
               ))}
          </ul>
      </div>
    </div>
  )
}

export default Dropdown
