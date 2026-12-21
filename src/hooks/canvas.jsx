import { useState } from 'react'
function canvasState() {
    const [canvasArray, setCanvasArray] = useState(
        Array.from({length: pixelHeight}, () => 
            Array.from({length: pixelHeight}, () => (
                {
                    r:0,
                    g:0,
                    b:0
                }
            ))
        )
    )
    return {canvasArray, setCanvasArray};
}

export {canvasState};
 
