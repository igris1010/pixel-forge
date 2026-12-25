import './colorpicker.css'

function hexToRgb(hex) {
    hex = hex.replace("#", "");

    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);

    return { r, g, b };
}

export default function ColorPicker({ colorPicker, setColor }) {
    function colorSelected(color) {
        setColor(color);
    }

    return (
        <div id="colorMenu">
            <div style={{backgroundColor: `rgb(${colorPicker.r}, ${colorPicker.g}, ${colorPicker.b})`, width: 50, height: 50, borderRadius: 15}}>
            </div>
            <div id="colorPalette" style={{ backgroundColor: "#252535" }}>
                <button className="colorButton" style={{ backgroundColor: "#FF0000" }} onClick={() => colorSelected(hexToRgb("#FF0000"))}></button>
                <button className="colorButton" style={{ backgroundColor: "#FF8000" }} onClick={() => colorSelected(hexToRgb("#FF8000"))}></button>
                <button className="colorButton" style={{ backgroundColor: "#FFFF00" }} onClick={() => colorSelected(hexToRgb("#FFFF00"))}></button>
                <button className="colorButton" style={{ backgroundColor: "#00FF00" }} onClick={() => colorSelected(hexToRgb("#00FF00"))}></button>
                <button className="colorButton" style={{ backgroundColor: "#00FFFF" }} onClick={() => colorSelected(hexToRgb("#00FFFF"))}></button>
                <button className="colorButton" style={{ backgroundColor: "#0000FF" }} onClick={() => colorSelected(hexToRgb("#0000FF"))}></button>
                <button className="colorButton" style={{ backgroundColor: "#8000FF" }} onClick={() => colorSelected(hexToRgb("#8000FF"))}></button>
                <button className="colorButton" style={{ backgroundColor: "#000000" }} onClick={() => colorSelected(hexToRgb("#000000"))}></button>
                <button className="colorButton" style={{ backgroundColor: "#FFFFFF" }} onClick={() => colorSelected(hexToRgb("#FFFFFF"))}></button>
            </div>
        </div>
    )
}
