const SHOP={name:"Children's Departmental Store",wa:"919252610910",open:[11,0],close:[22,30]};
const CATS={
"Grains, cereals & staples":"Atta (आटा)|Maida (मैदा)|Besan (बेसन)|Rice (चावल)|Poha (पोहा)|Daliya (दलिया)|Suji / Rava (सूजी)|Seviyan (सेवई)|Sabudana (साबूदाना)|Corn flour|Ragi (रागी)",
"Pulses & lentils (दालें)":"Toor / Arhar dal|Moong dal|Moong sabut|Masoor dal|Chana dal|Urad dal|Urad dhuli|Kala chana|Rajma",
"Oils, ghee & butter":"Mustard oil|Refined soybean oil|Sunflower oil|Groundnut oil|Coconut oil|Ghee|Butter",
"Spices & masalas":"Turmeric / Haldi powder|Red chilli powder|Coriander powder|Cumin / Jeera|Mustard seeds / Rai|Fenugreek / Methi|Ajwain|Hing|Black pepper|Cloves / Laung|Cardamom / Elaichi|Cinnamon|Bay leaves|Fennel / Saunf|Kasuri methi|Garam masala|Chaat masala|Kitchen King masala|Chhole masala|Pav bhaji masala|Sabzi masala|Tea masala|Whole red chillies",
"Sugar, salt & sweeteners":"Sugar (चीनी)|Jaggery / Gud|Mishri|Iodised salt|Black salt|Rock salt / Sendha namak|Powdered sugar / Boora|Honey|Glucose powder",
"Tea, coffee & drinks":"Tea leaves / Chai patti|Tea bags|Instant coffee|Drinking chocolate|Bournvita|Boost|Horlicks|Complan|Rooh Afza|Squash / Sharbat|Bottled water|Soda|Soft drinks (Thums Up, Coca-Cola, Sprite, Fanta)|Packaged juices|Energy drinks",
"Biscuits, snacks & namkeen":"Parle-G|Marie biscuits|Good Day|Bourbon|Hide & Seek|Cream biscuits|Khari|Rusk / Toast|Mathri|Bhujia|Aloo bhujia|Mixture|Sev|Moong dal namkeen|Peanuts|Roasted chana|Chips (Lays, Kurkure, Uncle Chipps)|Papad|Fryums",
"Dairy & fridge items":"Milk packets|Curd / Dahi|Buttermilk / Chaas|Paneer|Cheese slices|Lassi|Flavoured milk|Ice cream|Kulfi",
"Breakfast & ready-to-cook":"Instant noodles (Maggi, Yippee)|Pasta|Instant soup|Oats|Cornflakes|Chocos|Peanut butter|Jam|Tomato ketchup|Mayonnaise|Pickles (अचार)|Instant idli / dosa mix",
"Dry fruits & more":"Tamarind / Imli|Dry coconut|Dry dates|Raisins|Cashews|Almonds|Makhana",
"Personal care":"Bathing soap (Lux, Lifebuoy, Santoor)|Shampoo|Conditioner|Hair oil|Hair dye|Toothpaste|Toothbrush|Mouthwash|Face wash|Cold cream|Moisturiser|Talcum powder|Deodorant|Perfume / Attar|Shaving cream|Razors & blades|Aftershave|Combs|Hair bands|Bindi|Sindoor|Kajal|Nail polish|Sanitary pads",
"Cleaning supplies":"Detergent powder (Surf Excel, Ghadi, Wheel)|Detergent bar|Dishwash bar (Vim, Exo)|Dishwash liquid|Floor cleaner (Lizol, Phenyl)|Toilet cleaner (Harpic)|Bleaching powder|Toilet freshener|Naphthalene balls|Mosquito coil (Goodknight, Mortein)|Mosquito liquid refill|Room freshener|Cleaning brush|Broom (झाड़ू)|Wiper|Dusting cloth",
"Household essentials":"Matchbox (माचिस)|Lighter|Candles|Aluminium foil|Cling film|Disposable plates|Paper cups|Plastic glasses|Disposable spoons|Garbage bags|Rubber bands|Sewing needles|Thread|Safety pins|Batteries|Torch|LED bulb",
"Pooja & religious":"Kumkum / Roli|Haldi (pooja)|Chandan|Mauli / Kalawa|Pooja cotton|Kapoor|Agarbatti|Dhoop sticks|Diya|Diya oil|Ghee wicks|Cotton wicks (बत्ती)|Small pooja thali|Gangajal|Rakhi (seasonal)|Festival decorations",
"Stationery":"Pens|Pencils|Erasers|Sharpeners|Rulers|Glue|Fevicol|Tape|Scissors|Exam pads|Chart paper|Envelopes",
"Baby & kids":"Diapers|Baby wipes|Baby powder|Baby soap|Baby shampoo|Baby oil|Baby lotion|Baby food|Lollipops|Chocolates|Eclairs|Toffees|Bubble gum|Chewing gum",
"Health & first aid":"Band-aids|Cotton|Bandages|Antiseptic liquid|ORS sachets|Glucose sachets|Hand sanitiser|Face masks|Thermometer"};
const KEY="cds_cart";let cart={};
try{cart=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){cart={}}
const $=s=>document.querySelector(s);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(cart))}catch(e){}};
const count=()=>Object.values(cart).reduce((a,b)=>a+b,0);
function updatePill(){document.querySelectorAll(".cart-count").forEach(el=>el.textContent=count())}
function isOpen(){const p=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",hour:"numeric",minute:"numeric",hour12:false}).formatToParts(new Date());
 const h=+p.find(x=>x.type==="hour").value%24,m=+p.find(x=>x.type==="minute").value,t=h*60+m;return t>=SHOP.open[0]*60+SHOP.open[1]&&t<SHOP.close[0]*60+SHOP.close[1]}
document.querySelectorAll(".open-badge").forEach(b=>{const o=isOpen();b.textContent=o?"Open now · till 10:30 PM":"Closed now · opens 11:00 AM";b.classList.add(o?"open":"closed")});
document.querySelectorAll(".year").forEach(y=>y.textContent=new Date().getFullYear());
updatePill();
function wa(text){return "https://wa.me/"+SHOP.wa+"?text="+encodeURIComponent(text)}
function delivery(km){return km<=2?0:Math.ceil(km-2)*10}

/* ---------- Shop page ---------- */
if($("#products")){
 let cat="All",q="";
 const chips=$("#chips"),box=$("#products");
 ["All",...Object.keys(CATS)].forEach(c=>{const b=document.createElement("button");b.className="chip"+(c===cat?" on":"");b.textContent=c;b.type="button";
  b.addEventListener("click",()=>{cat=c;chips.querySelectorAll(".chip").forEach(x=>x.classList.toggle("on",x===b));draw()});chips.appendChild(b)});
 $("#search").addEventListener("input",e=>{q=e.target.value.trim().toLowerCase();draw()});
 function draw(){box.innerHTML="";let n=0;
  for(const [c,items] of Object.entries(CATS)){if(cat!=="All"&&cat!==c)continue;
   for(const it of items.split("|")){if(q&&!it.toLowerCase().includes(q))continue;n++;
    const d=document.createElement("div");d.className="prod";d.innerHTML=`<div><b></b><br><small></small></div><div class="ctl"></div>`;
    d.querySelector("b").textContent=it;d.querySelector("small").textContent=c;
    box.appendChild(d);ctl(d.querySelector(".ctl"),it)}}
  $("#empty").classList.toggle("hidden",n>0)}
 function ctl(el,it){el.innerHTML="";const qn=cart[it]||0;
  if(!qn){const a=document.createElement("button");a.className="btn btn-blue add";a.type="button";a.textContent="Add";a.addEventListener("click",()=>change(it,1,el));el.appendChild(a)}
  else{el.innerHTML=`<div class="qty"><button type="button" aria-label="Remove one">−</button><b>${qn}</b><button type="button" aria-label="Add one">+</button></div>`;
   const [m,p]=el.querySelectorAll("button");m.addEventListener("click",()=>change(it,-1,el));p.addEventListener("click",()=>change(it,1,el))}}
 function change(it,d,el){cart[it]=(cart[it]||0)+d;if(cart[it]<=0)delete cart[it];save();ctl(el,it);renderCart()}
 function renderCart(){const ul=$("#cart-list");ul.innerHTML="";
  for(const [it,qn] of Object.entries(cart)){const li=document.createElement("li");const s=document.createElement("span");s.textContent=it;
   const r=document.createElement("span");r.innerHTML=`<b>× ${qn}</b> `;const x=document.createElement("button");x.type="button";x.textContent="✕";x.setAttribute("aria-label","Remove "+it);x.className="chip";
   x.addEventListener("click",()=>{delete cart[it];save();renderCart();draw()});r.appendChild(x);li.append(s,r);ul.appendChild(li)}
  $("#cart-empty").classList.toggle("hidden",count()>0);$("#cart-form").classList.toggle("hidden",count()===0);updatePill();fee()}
 function fee(){const km=parseFloat($("#km").value);const o=$("#fee");
  if(isNaN(km)||km<0){o.textContent="Enter your distance to see the delivery charge.";return}
  const c=delivery(km);o.textContent=c===0?"Delivery: FREE (within 2 km)":"Delivery: ₹"+c+" (₹10 per km after 2 km)"}
 $("#km").addEventListener("input",fee);
 $("#cart-form").addEventListener("submit",e=>{e.preventDefault();
  const f=e.target,km=parseFloat(f.km.value);
  let t=`*New order: ${SHOP.name}*\n\n`;for(const [it,qn] of Object.entries(cart))t+=`• ${it} × ${qn}\n`;
  t+=`\nName: ${f.cname.value}\nPhone: ${f.phone.value}\nArea: ${f.area.value}\nAddress: ${f.addr.value}\nDistance: ${km} km (delivery ${delivery(km)===0?"free":"₹"+delivery(km)})\nPayment: ${f.pay.value}\nNotes (brand/size/weight): ${f.notes.value||"-"}\n\nPlease confirm the total.`;
  window.open(wa(t),"_blank","noopener")});
 $("#clear").addEventListener("click",()=>{cart={};save();renderCart();draw()});
 $("#cart-toggle").addEventListener("click",()=>$("#cart").classList.toggle("show"));
 $("#cart-close").addEventListener("click",()=>$("#cart").classList.remove("show"));
 draw();renderCart();
}

/* ---------- Contact page: special order form ---------- */
const sf=$("#special-form");
if(sf)sf.addEventListener("submit",e=>{e.preventDefault();const f=e.target;
 const t=`*Special / pre-order: ${SHOP.name}*\n\nType: ${f.kind.value}\nDetails: ${f.details.value}\nNeeded by: ${f.when.value||"-"}\n\nName: ${f.cname.value}\nPhone: ${f.phone.value}`;
 window.open(wa(t),"_blank","noopener")});
