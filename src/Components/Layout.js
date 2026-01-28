import React from 'react'
import "./Layout.css"
import Home from '../Pages/home'
import { AiOutlineDoubleLeft, AiOutlineDoubleRight } from "react-icons/ai"
import { useState } from "react"
import Menu from './Menu/Menu'
const Layout = () => {
    const [toggel, setToggel] = useState(false);
    // change function
    function handlChange(){
        setToggel(!toggel);
    }
    return (
        <>
            <div className='sidebar-section'>
                <div className={toggel?'sidebar-toggel sidebar':'sidebar'}>
                    <div className='sidebar-toggel-icon'>
                        <p onClick={handlChange}>
                            {
                                toggel ? (
                                    <AiOutlineDoubleLeft size={30} />
                                ) : (
                                    <AiOutlineDoubleRight size={30} />
                                )
                            }
                        </p>
                    </div>
                     <Menu toggle={toggel} />
                </div>
                <div className='container'>
                    <Home />
                </div>
            </div>
        </>
    )
}
export default Layout