# Ex07 Smiley Drawing using HTML5 Canvas
## Date:09/12/2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM

<!DOCTYPE html>
<html>
  
<head>
  
    <title>Drawing Application</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>


    <div class="container">
        <h1>Drawing Application</h1>

        <div class="toolbar">
            <button onclick="setTool('draw')">Draw</button>
            <button onclick="setTool('line')">Line</button>
            <button onclick="setTool('rect')">Rectangle</button>
            <button onclick="setTool('circle')">Circle</button>
            <button onclick="setTool('eraser')">Eraser</button>

            <input type="color" id="color" value="#000000">
            <input type="range" id="size" min="1" max="20" value="3">

            <button onclick="clearCanvas()">Clear</button>
            <button onclick="downloadImage()">Download</button>
        </div>

        <canvas id="canvas" width="800" height="450"></canvas>
    </div>

    <script src="script.js"></script>
</body>
</html>


body {

    font-family: Arial, sans-serif;
    background: linear-gradient(120deg, #667eea, #764ba2);
    text-align: center;
    margin: 0;
    padding: 30px;
}

.container {

    background: white;
    padding: 25px;
    border-radius: 15px;
    max-width: 900px;
    margin: auto;
}

h1 {

    color: #333;
}

.toolbar {

    margin: 20px;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 10px;
}

button {

    padding: 10px 15px;
    border: none;
    background: #667eea;
    color: white;
    border-radius: 5px;
    cursor: pointer;
}

button:hover {

    background: #764ba2;
}

canvas {

    border: 2px solid #333;
    background: white;
    max-width: 100%;
    touch-action: none;
}



const canvas = document.getElementById("canvas");

const ctx = canvas.getContext("2d");


let drawing = false;


let tool = "draw";

let startX, startY;

let savedImage;

function setTool(selectedTool) {

    tool = selectedTool;
}

function getPosition(e) {

    const rect = canvas.getBoundingClientRect();

    return {
        x: (e.clientX - rect.left) * canvas.width / rect.width,
        y: (e.clientY - rect.top) * canvas.height / rect.height
    };
}

canvas.addEventListener("pointerdown", (e) => {

    drawing = true;
    canvas.setPointerCapture(e.pointerId);

    const pos = getPosition(e);
    startX = pos.x;
    startY = pos.y;

    ctx.beginPath();
    ctx.moveTo(startX, startY);

    savedImage = ctx.getImageData(
        0, 0, canvas.width, canvas.height
    );
});

canvas.addEventListener("pointermove", (e) => {

    if (!drawing) return;

    const pos = getPosition(e);
    const color = document.getElementById("color").value;
    const size = document.getElementById("size").value;

    ctx.lineWidth = size;
    ctx.lineCap = "round";
    ctx.strokeStyle = color;

    if (tool === "draw" || tool === "eraser") {
        ctx.globalCompositeOperation =
            tool === "eraser" ? "destination-out" : "source-over";

        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
    } else {
        ctx.globalCompositeOperation = "source-over";
        ctx.putImageData(savedImage, 0, 0);

        if (tool === "line") {
            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.lineTo(pos.x, pos.y);
            ctx.stroke();
        }

        if (tool === "rect") {
            ctx.strokeRect(
                startX, startY,
                pos.x - startX, pos.y - startY
            );
        }

        if (tool === "circle") {
            const radius = Math.hypot(
                pos.x - startX, pos.y - startY
            );

            ctx.beginPath();
            ctx.arc(startX, startY, radius, 0, Math.PI * 2);
            ctx.stroke();
        }
    }
});

function stopDrawing() {

    drawing = false;
    ctx.globalCompositeOperation = "source-over";
}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);

function clearCanvas() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function downloadImage() {

    const link = document.createElement("a");
    link.download = "my-drawing.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
}



## OUTPUT
<img width="1917" height="963" alt="Screenshot 2026-12-09 215554" src="https://github.com/user-attachments/assets/05c4ea0b-2b41-4f9f-8cc7-c9caf7ada3ed" />



## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
