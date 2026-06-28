const products=[
{name:"خاتمان أزرقان",price:15,img:"images/7.jpeg"},
{name:"خاتم أسود وذهبي",price:4,img:"images/4.jpeg"},
{name:"خاتم أحمر وذهبي",price:4,img:"images/4.jpeg"},
{name:"خاتم خرز ملون",price:4,img:"images/5.jpeg"},
{name:"خاتمان رصاصي",price: 8,img:"images/1.jpeg"},
{name:"خاتمان face",price:20,img:"images/6.jpeg"},
{name:"طقم أحمر",price:20,img:"images/3.jpeg"},
{name:"طقم بامبي",price:20,img:"images/2.jpeg"},
{name:"طقم خواتم",price:23,img:"images/8.jpeg"}];
let cart=[];const p=document.getElementById("products");
products.forEach(x=>{let d=document.createElement("div");d.className="card";d.innerHTML=`<img src="${x.img}" onerror="this.src='https://via.placeholder.com/300x300?text=Product'"><h3>${x.name}</h3><p>${x.price} جنيه</p><button>أضف للسلة</button>`;d.querySelector("button").onclick=()=>{cart.push(x);render()};p.appendChild(d);});
function render(){let ul=document.getElementById("cart");ul.innerHTML="";let t=0;cart.forEach(i=>{t+=i.price;let li=document.createElement("li");li.textContent=i.name+" - "+i.price+" جنيه";ul.appendChild(li)});document.getElementById("total").textContent=t;}
document.getElementById("wa").onclick=()=>{let txt=cart.map(i=>i.name).join("%0A");open("https://wa.me/201062953864?text="+txt)};