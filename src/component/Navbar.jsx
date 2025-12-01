import React from 'react'
import {appleImg, bagImg, searchImg} from "../utils"
import {navLists} from "../constants"


export default function Navbar() {
  return (

    <header className='w-full py-5 px-5 sm:px-10 flex justify-between it '>
        <nav className='flex w-full screen-max-width'>
            <img src={appleImg} alt="Logo"  width={14} height={14}/>

            <div className='flex flex-1 justify-center max-sm:hidden'> 
                {
                navLists.map((nav) => (
                    <div key={nav} className='px-5 text-sm cursor-pointer text-gray-50 hover:text-white'>
                        {nav}

                    </div>
                ))
            }
            </div>
            <div className='flex items-baseline gap-7 max-sm:justify-end max-sm:flex-1'>
                <img src={searchImg} alt='search' width={18}height={18}/>
                <img src={bagImg} alt='bag' width={18}height={18}/>
            </div>

        </nav>
    </header>
  )
}
 