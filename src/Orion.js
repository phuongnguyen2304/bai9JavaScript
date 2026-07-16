const canvas = document.getElementById("radarCanvas");
const ctx = canvas.getContext("2d");
const  radarRadius = 5;

// DATA từ API
const incomingFlights = [
    {id:"VN11",x:150,y:200,speed:2},
    {id:"JS404",x:null,y:"ba trăm",speed:1},
    {id:"US55",x:400,y:150,speed:3},
    null,
    {id:"ER99"},
    {id:"QH88",x:700,y:250,speed:2}
];
function cleanData(data) {
    return data.filter(flight => {
        if (!flight) {
            console.warn("Bỏ dữ liệu null");
            return false;
        }
        if(typeof flight.x!="number") {
            console.warn("Sai x", flight);
            return false;
        }
        if(typeof flight.y!="number") {
            console.warn("Sai y", flight);
            return false;
        }
        if(Number.isNaN(flight.x)||Number.isNaN(flight.y)) {
            console.warn("NaN", flight);
            return false;
        }
        if(!Number.isFinite(flight.x)||!Number.isFinite(flight.y)) {
            console.warn("Infinity", flight);
            return false;
        }
        flight.alert = false;
        return true;
        }
    );
}
let flights = cleanData(incomingFlights);
// Vẽ lưới RADAR
function drawBackground() {
    ctx.strokeStyle = "green";
    ctx.lineWidth = 1;
    for (let r = 50; r < 250; r += 50) {
        ctx.beginPath();
        ctx.arc(450, 250, r, 0, Math.PI * 2);
        ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(450,0);
    ctx.lineTo(450,500);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0,250);
    ctx.lineTo(900,250);
    ctx.stroke();
}
// vẽ máy bay
function drawFlights(){
    flights.forEach(flight=>{
        try{
            ctx.beginPath();
            ctx.arc(flight.x,flight.y,radarRadius,0,Math.PI*2);
            if(flight.alert){
                ctx.fillStyle="red";
            }else{
                ctx.fillStyle="lime";
            }
            ctx.fill();
            ctx.fillStyle="white";
            ctx.fillText(flight.id,flight.x+8,flight.y);
        }
        catch(error){
            console.warn("Render lỗi",error);

        }

    });

}

// cập nhật vị trí
function updateFlights(){
    flights.forEach(flight=>{
        try{
            flight.x+=flight.speed;
            if(flight.x>canvas.width){
                flight.x=0;
            }
        }
        catch(error){
            console.warn(error);

        }

    });

}
// ANIMATION
function animate(){
    try{
        ctx.clearRect(0,0,canvas.width,canvas.height);
        drawBackground();
        updateFlights();
        drawFlights();

    }
    catch(error){
        console.warn("Animation lỗi",error);
    }
    requestAnimationFrame(animate);
}
animate();
// click chọn máy bay
canvas.addEventListener("click",function(event){
    const rect=canvas.getBoundingClientRect();
    const mouseX=event.clientX-rect.left;
    const mouseY=event.clientY-rect.top;
    flights.forEach(flight=>{
        const dx=mouseX-flight.x;
        const dy=mouseY-flight.y;
        const distance=Math.sqrt(dx*dx+dy*dy);
        if(distance<=radarRadius){
            flight.alert=!flight.alert;
            console.log("Đã chọn",flight.id);
        }
    });

});