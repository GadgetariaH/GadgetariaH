const products=[
{id:1,name:"Suport telefon pentru birou",price:29.99,icon:"📱",desc:"Practic pentru birou, studiu și video."},
{id:2,name:"Organizator pentru cabluri",price:19.99,icon:"🔌",desc:"Ține cablurile ordonate și ușor de găsit."},
{id:3,name:"Suport pentru căști",price:39.99,icon:"🎧",desc:"Un loc simplu și elegant pentru căștile tale."},
{id:4,name:"Lampă LED pentru birou",price:49.99,icon:"💡",desc:"Lumină practică pentru birou și studiu."},
{id:5,name:"Mini trepied pentru telefon",price:34.99,icon:"📸",desc:"Ideal pentru clipuri, poze și apeluri video."},
{id:6,name:"Accesoriu auto pentru telefon",price:44.99,icon:"🚗",desc:"Ține telefonul la îndemână în mașină."}
];
let cart=[];
const money=n=>n.toLocaleString("ro-RO",{minimumFractionDigits:2,maximumFractionDigits:2})+" lei";
function renderProducts(){document.querySelector("#products").innerHTML=products.map(p=>`<article class="product"><div class="pic">${p.icon}</div><div class="body"><h3>${p.name}</h3><p>${p.desc}</p><div class="row"><span class="price">${money(p.price)}</span><button class="add" onclick="add(${p.id})">Adaugă</button></div></div></article>`).join("")}
function add(id){let x=cart.find(i=>i.id===id);x?x.qty++:cart.push({...products.find(p=>p.id===id),qty:1});renderCart();openCart()}
function remove(id){cart=cart.filter(x=>x.id!==id);renderCart()}
function renderCart(){document.querySelector("#count").textContent=cart.reduce((s,x)=>s+x.qty,0);document.querySelector("#items").innerHTML=cart.length?cart.map(x=>`<div class="cart-row"><div><b>${x.name}</b><br><small>${x.qty} × ${money(x.price)}</small></div><button class="add" onclick="remove(${x.id})">Șterge</button></div>`).join(""):`<div class="empty">Coșul este gol.</div>`;document.querySelector("#total").textContent=money(cart.reduce((s,x)=>s+x.price*x.qty,0))}
function openCart(){document.querySelector("#cart").classList.add("open");document.querySelector("#shade").classList.add("open")}
function closeCart(){document.querySelector("#cart").classList.remove("open");document.querySelector("#shade").classList.remove("open")}
document.querySelector("#cartBtn").onclick=openCart;document.querySelector("#close").onclick=closeCart;document.querySelector("#shade").onclick=closeCart;
document.querySelector("#order").onclick=()=>{if(!cart.length)return alert("Coșul este gol.");alert("Următorul pas: adăugăm formularul de comandă, plata și livrarea.");};
renderProducts();renderCart();
