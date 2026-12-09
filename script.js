
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const shape = document.getElementById("shape");
const color = document.getElementById("color");
const width = document.getElementById("width");

let drawing = false;
let startX = 0;
let startY = 0;
let snapshot;
let erasing = false;

function getPosition(e) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: (e.clientX - rect.left) * canvas.width / rect.width,
        y: (e.clientY - rect.top) * canvas.height / rect.height
    };
}

canvas.addEventListener("pointerdown", function(e) {
    drawing = true;
    canvas.setPointerCapture(e.pointerId);

    const pos = getPosition(e);

    startX = pos.x;
    startY = pos.y;

    snapshot = ctx.getImageData(
        0, 0, canvas.width, canvas.height
    );

    ctx.beginPath();
    ctx.moveTo(startX, startY);
});

canvas.addEventListener("pointermove", function(e) {
    if (!drawing) return;

    const pos = getPosition(e);

    ctx.lineWidth = width.value;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = erasing ? "white" : color.value;

    if (shape.value === "free") {
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
    }

    else {
        ctx.putImageData(snapshot, 0, 0);

        ctx.beginPath();

        if (shape.value === "line") {
            ctx.moveTo(startX, startY);
            ctx.lineTo(pos.x, pos.y);
        }

        else if (shape.value === "rectangle") {
            ctx.rect(
                startX,
                startY,
                pos.x - startX,
                pos.y - startY
            );
        }

        else if (shape.value === "circle") {
            let radius = Math.sqrt(
                Math.pow(pos.x - startX, 2) +
                Math.pow(pos.y - startY, 2)
            );

            ctx.arc(startX, startY, radius, 0, Math.PI * 2);
        }

        ctx.stroke();
    }
});

function stopDrawing() {
    drawing = false;
    ctx.closePath();
}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);
canvas.addEventListener("lostpointercapture", stopDrawing);

document.getElementById("clear").addEventListener("click", function() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});

document.getElementById("erase").addEventListener("click", function() {
    erasing = !erasing;
    
    this.textContent = erasing ? "Stop Erasing" : "Eraser";
});
