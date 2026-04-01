/* --- CONFIGURACIÓN --- */
const CONFIG = {
  premios:[{valor:10,prob:0.7},{valor:15,prob:0.2},{valor:20,prob:0.1}],
  canvas:{width:320,height:120,radioRascado:0.05},
  confeti:{duracionSegundos:3,cantidad:100},
  colores:{fondoPremio:"#6BBF59",capaRascable:["#bbb","#888"]},
  audio:"https://cdn.pixabay.com/download/audio/2022/03/15/audio_60b2a7e2d0.mp3?filename=ding-1.mp3"
};

/* --- PRODUCTOS DINÁMICOS --- */
const productos = [
  {nombre:"Perfume Natura", precio:"$590", img:"Perfume ISH PINK.png"},
  {nombre:"Pulpa hidratante ucuuba", precio:"$209", img:"Pulpa hidratante corporal ucuuba - 400 ml - Ekos $350.png"},
  {nombre:"Perfume Natura", precio:"$590", img:"Perfume ISH PINK.png"},
  {nombre:"Pulpa hidratante para manos ucuuba", precio:"$209", img:"Pulpa hidratante para manos ucuuba - 75 g - Ekos $ 209.png"},
  {nombre:"Shampoo equilibrante Repuesto", precio:"$144", img:"Shampoo equilibrante Repuesto - 300 ml - Lumina $ 144.png"},
  {nombre:"Shampoo matizador Repuesto", precio:"$144", img:"Shampoo matizador Repuesto - 300 ml - Lumina $144.png"},
  {nombre:"Aceite trifásico corporal maracuyá", precio:"$0", img:"Aceite trifásico corporal maracuyá - 200 ml - Ekos.png"},
  {nombre:"Aceite trifásico corporal maracuyá Repuesto", precio:"$0", img:"Aceite trifásico corporal maracuyá Repuesto - 200 ml - Ekos.png"},
  {nombre:"Bálsamo para contorno de ojos", precio:"$450", img:"Bálsamo para contorno de ojos reductor de arrugas - 15 g - Chronos $450.png"},
  {nombre:"Body splash cereza negra", precio:"$390", img:"Body splash cereza negra y almendras dulces - 200 ml - Tododia $390.png"},
  /* 33 espacios adicionales para productos */
  {nombre:"Colonia femenina violeta", precio:"$430", img:"Colonia femenina violeta - 150 ml - Aguas Natura $430.png"},
  {nombre:"Spray hidratante - 200 ml - Tododia $149.png", precio:"$149", img:"Spray hidratante - 200 ml - Tododia $149.png"},
  {nombre:"Crema para peinar reparadora", precio:"$0", img:"Crema para peinar reparadora - 180 ml - Tododia $145.png"},
  {nombre:"Desodorante antitranspirante ", precio:"$143", img:"Desodorante antitranspirante invisible roll on Erva Doce - 70 ml - Erva Doce $143.png"},
  {nombre:"Desodorante invisible antitranspirante en crema ", precio:"$0", img:"Desodorante invisible antitranspirante en crema Erva Doce - 80 g - Erva Doce.png"},
  {nombre:"EKOS SAB BAR MAR NAT SONHOS", precio:"$70", img:"EKOS SAB BAR MAR NAT SONHOS de 100 g $ 70 cada uno.png"},
  {nombre:"Esencia para cabello", precio:"$187", img:"Esencia para cabello - 60 ml - Tododia $187.png"},
  {nombre:"Frescor eau de toilette castaña", precio:"$0", img:"Frescor eau de toilette castaña - 150 ml - Ekos.png"},
  {nombre:"Frescor eau de toilette ishpink", precio:"$0", img:"Frescor eau de toilette ishpink - 150 ml - Ekos.png"},
  {nombre:"Frescor eau de toilette maracuyá", precio:"$0", img:"Frescor eau de toilette maracuyá - 150 ml - Ekos.png"},
  {nombre:"Frescor eau de toilette pitanga", precio:"$0", img:"Frescor eau de toilette pitanga - 150 ml - Ekos.png"},
  {nombre:"Humor Liberta eau de toilette unisex", precio:"$0", img:"Humor Liberta eau de toilette unisex - 75 ml - Humor.png"},
  {nombre:"Humor Próprio eau de toilette femenina", precio:"$0", img:"Humor Próprio eau de toilette femenina - 75 ml - Humor.png"},
  {nombre:"Jabón en aceite desmaquillante", precio:"$510", img:"Jabón en aceite desmaquillante - 125 ml - Chronos $510.png"},
  {nombre:"Jabones de tocador en barra cereza negra y almendras dulces", precio:"$0", img:"Jabones de tocador en barra cereza negra y almendras dulces - 5 x 90 g cu - Tododia.png"},
  {nombre:"Kaiak eau de toilette femenina clásico", precio:"$0", img:"Kaiak eau de toilette femenina clásico - 100 ml - Kaiak.png"},
  {nombre:"Kaiak eau de toilette femenino aero", precio:"$0", img:"Kaiak eau de toilette femenino aero - 100 ml - Kaiak.png"},
  {nombre:"Meu Primeiro Humor eau de toilette femenina", precio:"$0", img:"Meu Primeiro Humor eau de toilette femenina - 75 ml - Humor.png"},
  {nombre:"Natura Ilía eau de parfum femenina completa", precio:"$1020", img:"Natura Ilía eau de parfum femenina completa - 50 ml - Ilía $1020.png"},
  {nombre:"Natura Luna eau de toilette femenina absoluta", precio:"$0", img:"Natura Luna eau de toilette femenina absoluta - 75 ml - Luna.png"},
  {nombre:"Néctar hidratante corporal maracuyá", precio:"$0", img:"Néctar hidratante corporal maracuyá - 400 ml - Ekos.png"},
  {nombre:"Protector solar facial FPS 50", precio:"$460", img:"Protector solar facial FPS 50 - 50 g - Solar $460.png"},
  {nombre:"Protector solar facial stick FPS 50", precio:"$469", img:"Protector solar facial stick FPS 50 - 15 g - Solar $ 469.png"},
  {nombre:"Pulpa hidratante corporal castaña", precio:"$350", img:"Pulpa hidratante corporal castaña - 400 ml - Ekos $ 350.png"},
  {nombre:"Pulpa hidratante corporal tukumá", precio:"$350", img:"Pulpa hidratante corporal tukumá - 400 ml - Ekos $ 350.png"},
  {nombre:"Pulpa hidratante corporal ucuuba", precio:"$350", img:"Pulpa hidratante corporal ucuuba - 400 ml - Ekos $350.png"},
  {nombre:"Pulpa hidratante para manos castaña", precio:"$209", img:"Pulpa hidratante para manos castaña - 75 g - Ekos $ 209.png"},
  // ... Agrega todos tus productos aquí usando img/archivo.png

];

/* --- FUNCIONES --- */
function mostrarProductos(filtro=""){
  const grid=document.querySelector(".grid");
  grid.innerHTML="";
  const filtrados=productos.filter(p=>p.nombre.toLowerCase().includes(filtro.toLowerCase()));
  filtrados.forEach(p=>{
    const card=document.createElement("div");
    card.className="card";
    card.innerHTML=`
      <div class="badge">-</div>
      <img src="${p.img}">
      <div class="card-body">
        <h3>${p.nombre}</h3>
        <p>${p.precio}</p>
        <a class="btn buy-btn" target="_blank" href="https://wa.me/526631015940?text=Hola, me interesa el producto: ${encodeURIComponent(p.nombre)} por ${p.precio}">Comprar </a>
      </div>`;
    grid.appendChild(card);
    const btn=card.querySelector(".buy-btn");
    btn.addEventListener("click",e=>{
      e.preventDefault();
      if(descuentoGlobal===0){ alert("Primero rasca y gana tu descuento 🎁"); return; }
      const name=btn.parentElement.querySelector("h3").textContent;
      const priceText=btn.parentElement.querySelector("p").textContent;
      const price=parseFloat(priceText.replace('$',''));
      const finalPrice=(price*(1-descuentoGlobal/100)).toFixed(2);
      const message=encodeURIComponent(`Hola, me interesa el producto: ${name} por $${finalPrice}`);
      window.open(`https://wa.me/526631015940?text=${message}`,"_blank");
    });
  });
}

/* --- SCRATCH --- */
let descuentoGlobal=0,activo=false,contador=0,confetiArr=[],confetiDuracion=0;
const canvas=document.getElementById("scratch"),ctx=canvas.getContext("2d");
const sonido=document.getElementById("sonidoPremio");

function obtenerPremio(){let r=Math.random(),ac=0;for(let p of CONFIG.premios){ac+=p.prob;if(r<ac)return p.valor;}return 10;}

function ajustarCanvas(){
  let rect=canvas.getBoundingClientRect();
  const dpr=window.devicePixelRatio||1;
  canvas.width=rect.width*dpr;
  canvas.height=rect.height*dpr;
  ctx.setTransform(1,0,0,1,0,0);
  ctx.scale(dpr,dpr);
}

function iniciarCanvas(){
  ajustarCanvas();
  ctx.globalCompositeOperation="source-over";
  ctx.fillStyle="#ccc";
  ctx.fillRect(0,0,canvas.width/(window.devicePixelRatio||1),canvas.height/(window.devicePixelRatio||1));
  ctx.fillStyle="#555";
  ctx.font="bold 16px Arial";
  ctx.textAlign="center";
  ctx.textBaseline="middle";
  ctx.fillText("Rasca aquí",(canvas.width/(window.devicePixelRatio||1))/2,(canvas.height/(window.devicePixelRatio||1))/2);
}

function jugar(){
  ajustarCanvas();
  descuentoGlobal=obtenerPremio();
  activo=true;
  contador=0;
  ctx.globalCompositeOperation="source-over";
  ctx.clearRect(0,0,canvas.width/(window.devicePixelRatio||1),canvas.height/(window.devicePixelRatio||1));
  ctx.fillStyle=CONFIG.colores.fondoPremio;
  ctx.fillRect(0,0,canvas.width/(window.devicePixelRatio||1),canvas.height/(window.devicePixelRatio||1));
  ctx.fillStyle="#fff";
  ctx.font="bold 28px Arial";
  ctx.textAlign="center";
  ctx.textBaseline="middle";
  ctx.fillText(descuentoGlobal+"% OFF",(canvas.width/(window.devicePixelRatio||1))/2,(canvas.height/(window.devicePixelRatio||1))/2);
  let grad=ctx.createLinearGradient(0,0,canvas.width/(window.devicePixelRatio||1),canvas.height/(window.devicePixelRatio||1));
  grad.addColorStop(0,CONFIG.colores.capaRascable[0]);
  grad.addColorStop(1,CONFIG.colores.capaRascable[1]);
  ctx.fillStyle=grad;
  ctx.fillRect(0,0,canvas.width/(window.devicePixelRatio||1),canvas.height/(window.devicePixelRatio||1));
  ctx.globalCompositeOperation="destination-out";
}

/* --- EVENTOS --- */
canvas.addEventListener("mousemove",e=>{
  if(!activo) return;
  if(e.buttons===1){
    let r=canvas.width*CONFIG.canvas.radioRascado/(window.devicePixelRatio||1);
    ctx.beginPath();
    ctx.arc(e.offsetX,e.offsetY,r,0,Math.PI*2);
    ctx.fill();
    contador++;
    if(contador%10===0 && calcularRaspado()>60) revelarPremio();
  }
});

canvas.addEventListener("touchmove",e=>{
  e.preventDefault();
  if(!activo) return;
  const rect=canvas.getBoundingClientRect();
  const dpr=window.devicePixelRatio||1;
  const t=e.touches[0];
  const x=(t.clientX-rect.left)*dpr;
  const y=(t.clientY-rect.top)*dpr;
  const r=canvas.width*CONFIG.canvas.radioRascado;
  ctx.beginPath();
  ctx.arc(x/dpr,y/dpr,r/dpr,0,Math.PI*2);
  ctx.fill();
  contador++;
  if(contador%10===0 && calcularRaspado()>60) revelarPremio();
},{passive:false});

function calcularRaspado(){
  const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;
  let t=0;
  for(let i=0;i<data.length;i+=4){if(data[i+3]===0)t++;}
  return (t/(data.length/4))*100;
}

function revelarPremio(){
  activo=false;
  ctx.globalCompositeOperation="source-over";
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle=CONFIG.colores.fondoPremio;
  ctx.fillRect(0,0,canvas.width/(window.devicePixelRatio||1),canvas.height/(window.devicePixelRatio||1));
  ctx.fillStyle="#fff";
  ctx.font="bold 28px Arial";
  ctx.textAlign="center";
  ctx.textBaseline="middle";
  ctx.fillText(descuentoGlobal+"% OFF",(canvas.width/(window.devicePixelRatio||1))/2,(canvas.height/(window.devicePixelRatio||1))/2);
    // reproduce sonido
    const sonido = document.getElementById("sonidoPremio");
  sonido.currentTime=0;
  sonido.volume=1;
  sonido.play().catch(()=>{ console.log("Interactúa con la pantalla para reproducir audio en iPhone"); });
  iniciarConfeti(CONFIG.confeti.duracionSegundos);
}

/* --- BOTONES --- */
document.getElementById("btnIniciar").addEventListener("click",()=>{document.getElementById("promo").scrollIntoView({behavior:"smooth"});});
document.getElementById("btnJugar").addEventListener("click",()=>{ jugar(); });

/* --- CONFETI --- */
function iniciarConfeti(segundos){
  confetiArr=[];
  confetiDuracion=segundos*60;
  for(let i=0;i<CONFIG.confeti.cantidad;i++){
    confetiArr.push({
      x:Math.random()*canvas.width/(window.devicePixelRatio||1),
      y:Math.random()*canvas.height/(window.devicePixelRatio||1),
      r:Math.random()*6+2,
      color:`hsl(${Math.random()*360},100%,50%)`,
      speedY:Math.random()*3+1,
      speedX:Math.random()*2-1
    });
  }
  animarConfeti();
}
function animarConfeti(){
  if(confetiDuracion<=0) return;
  ctx.globalCompositeOperation="source-over";
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle=CONFIG.colores.fondoPremio;
  ctx.fillRect(0,0,canvas.width/(window.devicePixelRatio||1),canvas.height/(window.devicePixelRatio||1));
  ctx.fillStyle="#fff";
  ctx.font="bold 28px Arial";
  ctx.textAlign="center";
  ctx.textBaseline="middle";
  ctx.fillText(descuentoGlobal+"% OFF",(canvas.width/(window.devicePixelRatio||1))/2,(canvas.height/(window.devicePixelRatio||1))/2);
  for(let c of confetiArr){
    ctx.fillStyle=c.color;
    ctx.beginPath();
    ctx.arc(c.x,c.y,c.r,0,Math.PI*2);
    ctx.fill();
    c.y+=c.speedY;
    c.x+=c.speedX;
    if(c.y>canvas.height/(window.devicePixelRatio||1))c.y=-c.r;
  }
  confetiDuracion--;
  requestAnimationFrame(animarConfeti);
}

/* --- INICIO --- */
document.addEventListener("DOMContentLoaded",()=>{
  mostrarProductos();
  iniciarCanvas();
  document.getElementById("buscador").addEventListener("input",(e)=>{ mostrarProductos(e.target.value); });
  window.addEventListener("resize", iniciarCanvas);
  window.addEventListener("orientationchange", iniciarCanvas);
});