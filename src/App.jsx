import { useState } from 'react'
import { useEffect, useRef } from 'react'
import ColorPicker from './components/ColorPicker/colorpicker.jsx'
import Clear from './components/toolbar/clearbutton.jsx'
import './App.css'


const pixelWidth = 20;
const pixelHeight = 20;
const canvasWidth = 400;
const canvasHeight = 300;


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


function getPixelCoordinates(e){
    const coord = relatedToCoordinates(e);
    const x = Math.floor(coord.x/pixelWidth);
    const y = Math.floor(coord.y/pixelWidth);
    return {x, y};
}












// APP
function App() {
    const canvasRef = useRef(null);
    const [pickedColor, setColor] = useState({r: 0, g:0, b:0});
    const hold = useRef(false);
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
    const prevPixel = useRef(null);

    // for Bresenham's algo 
    function drawLine(x0, y0, x1, y1){
        const dx = Math.abs(x1-x0);
        const dy = Math.abs(y1-y0);
        const sx = x0<x1?1:-1;
        const sy = y0<y1?1:-1;

        let err = dx - dy;
        const newArr = canvasArray.map(row => [...row]);

        while(true) {
            if (
                x0>=0 && x0<canvasWidth/pixelWidth && 
                    y0>=0 && y0<canvasHeight/pixelHeight
            ){
                newArr[y0][x0] = pickedColor;
            }

            if(x0===x1 && y0===y1)break;
            const e2 = 2*err;
            if(e2 > -dy){
                err -= dy;
                x0 += sx;
            }

            if(e2 < dx){
                err+=dx;
                y0+=sy;
            }
        }
        setCanvasArray(newArr);
    }



    function renderGrid(){
        const ctx = canvasRef.current.getContext('2d');
        ctx.strokeStyle = '#cccccc';
        ctx.lineWidth = 0.5;
        for(let x=0; x<=canvasWidth;x+=pixelWidth){
            ctx.beginPath();
            ctx.moveTo(x,0);
            ctx.lineTo(x,canvasHeight);
            ctx.stroke();
        }
        for(let y=0;y<=canvasHeight;y+=pixelHeight){
            ctx.beginPath();
            ctx.moveTo(0,y);
            ctx.lineTo(canvasWidth, y);
            ctx.stroke();
        }
    }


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
        renderGrid();

    }


    function handleClick(e){
        const {x, y} = getPixelCoordinates(e);
        if (x < 0 || x >= canvasWidth / pixelWidth || y < 0 || y >=canvasHeight/pixelHeight) {
            hold.current = false;
            return;
        }
        drawLine(x,y,x,y);
        prevPixel.current = {x,y};
        hold.current = true;
    }

    function handleHold(e){
        if(!hold.current){
            return;
        }
        const {x,y} = getPixelCoordinates(e);
        if(!prevPixel.current)return;
        drawLine(
            prevPixel.current.x,
            prevPixel.current.y,
            x,y
        );
        prevPixel.current = {x,y};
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
                onPointerMove={(e) => handleHold(e)}
                onPointerUp={(e) => {hold.current = false}}
            >
            </canvas>
            <div className='toolbar'>
                <ColorPicker colorPicker={pickedColor} setColor={setColor}/>
                <Clear canvasColor={canvasArray} setColor={setCanvasArray}/>
            </div>
        </>
    )
}

export default App
