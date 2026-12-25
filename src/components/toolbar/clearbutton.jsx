import { useState } from 'react'
import { useEffect, useRef } from 'react'


export default function Clear({canvasColor, setColor}){
    return(
        <button
            onClick={() => {
                setColor(prev => {
                    const newArray = Array.from({length: prev.length}, () =>{
                        return Array.from({length: prev[0].length}, () => ({
                            r:255,
                            g:255, 
                            b:255
                        }))
                    })
                    return newArray
                })
            }}
        >
            CLEAR
        </button>

    )
}
