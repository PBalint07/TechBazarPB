import React from 'react'
import { NavLink, useNavigate } from 'react-router'
import { GrTechnology } from 'react-icons/gr'
import { MdLogin, MdLogout } from 'react-icons/md'
import { useContext } from 'react'
import { UserContext } from '../context/UserContext'
import { FaRegUserCircle } from 'react-icons/fa'

export const Header = () => {
  const { user, logoutUser, isLoggedIn } = useContext(UserContext)
  const navigate =useNavigate()

  const navLinkClass = ({ isActive }) => `tb-nav-link ${isActive ? 'tb-nav-active' : ''}`

  const handleLogout=async ()=>{
    await logoutUser()
    navigate('/')
  }

  console.log(user);
  
  return (
    <header className='tb-header'>
      <div className='tb-header-inner'>
        <NavLink to='/' className='tb-logo' aria-label='Kezdőlap'>
          <GrTechnology />
        </NavLink>

        <nav className='tb-nav'>
          <NavLink to='/' end className={navLinkClass}>Kezdőlap</NavLink>
          <NavLink to='/products' className={navLinkClass}>Termékek</NavLink>

          {isLoggedIn && user && user.photoURL ? 
            <>
              <div className="w-10 rounded-full">
                <FaRegUserCircle/>
                  <span className='text-[8px] white'>{user.displayName}</span>
              </div>
              <button onClick={handleLogout}><MdLogout /></button>
            </>
            :
            <NavLink to='/login' className={navLinkClass} aria-label='Bejelentkezés'>
              <MdLogin size={20} />
            </NavLink>
          } 
        </nav>
     </div>
    </header >
  )
}
