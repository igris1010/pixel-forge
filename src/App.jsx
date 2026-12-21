import { useState } from 'react'
import { useEffect, useRef } from 'react'
import './App.css'


const pixelWidth = 20;
const pixelHeight = 20;
const canvasWidth = 400;
const canvasHeight = 300;
let pickedColor = {r:0,g:8,b:255};


function getMouseCoordinates(e){
    const x= e.clientX;
    const y= e.clientY;
    return {
        x: x,
        y: y
    };
}

function relatedToCoordinates(e){
    const rect = e.currentTarget.getBoundingClientRect();
    let x = e.clientX;
    let y = e.clientY;
    x = x - rect.left;
    y = y - rect.top;
    return {
        x: x,
        y: y
    };
}

useEffect(() => {
    renderCanvas(canvasRef.current, canvasArray);
}, [canvasArray]);
function getPixelCoordinates(e){
    const coord = relatedToCoordinates(e);
    const x = Math.floor(coord.x/pixelWidth);
    const y = Math.floor(coord.y/pixelWidth);
    return {x, y};
}



function App() {
    const canvasRef = useRef(null);
    const [canvasArray, setCanvasArray] = useState(
        Array.from({length: canvasHeight/pixelHeight}, () => 
            Array.from({length: canvasWidth/pixelWidth}, () => (
                {
                    r:255,
                    g:255,
                    b:255
                }
            ))
        )
    )

    function renderCanvas() {
        const ctx = canvasRef.current.getContext('2d');

        for(let y=0;y<canvasHeight/pixelHeight;y++){
            for(let x=0;x<canvasWidth/pixelWidth;x++){
                const color = canvasArray[y][x];
                ctx.fillStyle = `rgb(${color.r}, ${color.g}, ${color.b})`;
                ctx.fillRect(
                    x*pixelWidth,
                    y*pixelHeight,
                    pixelWidth,
                    pixelHeight
                )
            }
        }
    }

    function handleClick(e){
        const {x, y} = getPixelCoordinates(e);
        if (x < 0 || x >= canvasWidth / pixelWidth || y < 0 || y >=canvasHeight/pixelHeight) {
            return;
        }
        const newArr = canvasArray.map((row) => [...row]);
        newArr[y][x] = pickedColor;
        setCanvasArray(newArr);
    }

    function handleMouseDown(e){

    }

    useEffect(() => {
        renderCanvas();
    }, [canvasArray]);


    return (
        <>
            <canvas ref={canvasRef} 
                height={canvasHeight}
                width={canvasWidth}
                onPointerDown={(e) => handleClick(e)}
            >
            </canvas>
        </>
    )
}

export default App
