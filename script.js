const crops=[
  ["Wheat","🌾","Rust, powdery mildew, smut","Orange/brown pustules, powdery growth and discoloration.","Use healthy/resistant seed, field sanitation and crop rotation.","Confirm the disease first; use locally registered management guidance."],
  ["Rice","🍚","Blast, bacterial leaf blight, sheath blight","Spots, lesions, leaf blighting and sheath damage.","Clean seed, balanced nutrition, good spacing and water management.","Confirm the cause and follow locally validated disease management."],
  ["Maize","🌽","Leaf blight, rust, fall armyworm","Leaf lesions, rust pustules or chewing damage.","Scout early, use tolerant varieties and integrated pest management.","Identify the pest/disease before applying an approved control."],
  ["Tomato","🍅","Early blight, late blight, bacterial wilt","Dark spots, rapid blighting, yellowing or wilt.","Healthy seedlings, sanitation and reduced leaf wetness.","Confirm diagnosis and follow locally registered treatment guidance."],
  ["Potato","🥔","Late blight, early blight, bacterial wilt","Dark lesions, rapid blighting or plant collapse.","Certified seed, drainage, rotation and regular scouting.","Confirm the disease and use registered measures for the crop."],
  ["Soybean","🌱","Rust, bacterial pustule, charcoal rot","Spots, pustules, yellowing and plant decline.","Healthy seed, rotation and careful moisture management.","Use disease-specific local recommendations after confirmation."],
  ["Groundnut","🥜","Leaf spot, rust, stem/root rot","Leaf spots, rust pustules or root/stem decay.","Rotation, drainage and seed treatment where locally recommended.","Confirm the issue and follow agricultural extension guidance."],
  ["Cotton","🌿","Bacterial blight, wilt, leaf spot","Leaf spots, vein symptoms, shedding or wilt.","Clean seed, resistant varieties, sanitation and scouting.","Confirm the problem and use locally approved management." ]
];

const grid=document.getElementById("cropGrid");
grid.innerHTML=crops.map((c,i)=>`<article class="crop" tabindex="0" aria-label="${c[0]} crop card"><div class="flip"><div class="face front"><div class="crop-label"><span>${String(i+1).padStart(2,"0")} / CROP PROFILE</span><span>360°</span></div><div class="crop-stage"><div class="crop-orbit"></div><div class="crop-glow"></div><div class="crop-icon">${c[1]}</div></div><div class="crop-title"><div><small>CLICK TO FLIP</small><h3>${c[0]}</h3></div><span class="drag-hint">DRAG ↔</span></div></div><div class="face back"><small>FIELD INTELLIGENCE</small><h3>${c[0]}</h3><p><b>Common diseases:</b> ${c[2]}</p><p><b>Symptoms:</b> ${c[3]}</p><p><b>Prevention:</b> ${c[4]}</p><p><b>Management / treatment:</b> ${c[5]}</p><small>Tap again to return • Drag to rotate</small></div></div></article>`).join("");

// Lightweight 360-style pointer/touch rotation for every crop card.
document.querySelectorAll(".crop").forEach(card=>{
  const flip=card.querySelector(".flip");
  let downX=0,downY=0,startRot=0,startX=0,moved=false,dragging=false;
  const getRot=()=>parseFloat(getComputedStyle(flip).getPropertyValue("--ry"))||0;
  const start=(e)=>{const p=e.touches?e.touches[0]:e;downX=p.clientX;downY=p.clientY;startRot=getRot();startX=startRot;moved=false;dragging=true;flip.style.transition="none";card.setPointerCapture?.(e.pointerId)};
  const move=(e)=>{if(!dragging)return;const p=e.touches?e.touches[0]:e;const dx=p.clientX-downX,dy=p.clientY-downY;if(Math.abs(dx)+Math.abs(dy)>7)moved=true;const rot=startRot+dx*.48;flip.style.setProperty("--ry",`${rot}deg`);flip.style.setProperty("--rx",`${Math.max(-8,Math.min(8,-dy*.10))}deg`);};
  const end=(e)=>{if(!dragging)return;dragging=false;flip.style.transition="";flip.style.setProperty("--rx","0deg");if(!moved){card.classList.toggle("flipped");}else if(Math.abs(startX-getRot())>300){card.classList.toggle("flipped",false);}};
  card.addEventListener("pointerdown",start);card.addEventListener("pointermove",move);card.addEventListener("pointerup",end);card.addEventListener("pointercancel",end);
  card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();card.classList.toggle("flipped");}});
});

// Scroll-driven hero logo: monochrome at the top, colour + glow as the user moves down.
const hero3d=document.querySelector(".hero3d");
const updateHero=()=>{if(!hero3d)return;hero3d.classList.toggle("revealed",window.scrollY>window.innerHeight*.12)};
window.addEventListener("scroll",updateHero,{passive:true});updateHero();

// Scanner prototype
const file=document.getElementById("file"),preview=document.getElementById("preview");
file.onchange=()=>{if(file.files[0])preview.innerHTML=`<img style="max-width:220px;max-height:140px;border-radius:12px" src="${URL.createObjectURL(file.files[0])}"><br><b>${file.files[0].name}</b>`};
let currentScan=null;
document.getElementById("analyze").onclick=()=>{if(!file.files[0])return alert("Choose a crop image first.");currentScan={disease:"Early Blight (prototype)",confidence:94,crop:"Tomato",severity:"Moderate",time:new Date().toLocaleString()};document.getElementById("disease").textContent=currentScan.disease;document.getElementById("conf").textContent=currentScan.confidence+"%";document.getElementById("meter").style.width=currentScan.confidence+"%";document.getElementById("crop").textContent=currentScan.crop;document.getElementById("severity").textContent=currentScan.severity;document.getElementById("next").textContent="Improve airflow, remove severely infected leaves and confirm the disease before treatment. Low-confidence cases should be verified by an agricultural expert.";document.getElementById("historyText").textContent="Latest scan: "+currentScan.crop+" • "+currentScan.disease+" • "+currentScan.confidence+"% confidence • "+currentScan.time;};
document.getElementById("saveScan").onclick=()=>{if(!currentScan)return alert("Run the AI scanner first.");localStorage.setItem("matrixLastScan",JSON.stringify(currentScan));document.getElementById("historyText").textContent="Saved: "+currentScan.crop+" • "+currentScan.disease+" • "+currentScan.confidence+"% confidence • "+currentScan.time;};
const savedScan=localStorage.getItem("matrixLastScan");if(savedScan){try{const x=JSON.parse(savedScan);document.getElementById("historyText").textContent="Saved: "+x.crop+" • "+x.disease+" • "+x.confidence+"% confidence • "+x.time;}catch(e){}}

// Regional crop cultivation + disease-risk map
// State-level cultivation zones are a prototype layer. Connect verified district/field GIS data for production use.
const regionData={
 "Punjab":{score:"86%",risk:"High",crops:["Wheat","Rice","Cotton","Maize"],issue:"Wheat rust / leaf symptoms",action:"Increase scouting and scan representative plants; use locally validated rust-management guidance."},
 "Haryana":{score:"78%",risk:"At Risk",crops:["Wheat","Rice","Cotton","Maize"],issue:"Wheat rust / foliar symptoms",action:"Scout wheat and rice fields regularly and confirm symptoms before intervention."},
 "Himachal Pradesh":{score:"29%",risk:"Low",crops:["Wheat","Maize","Barley","Vegetables","Apple"],issue:"Low current signal",action:"Continue routine scouting and monitor crop canopies during changing weather."},
 "Uttar Pradesh":{score:"71%",risk:"At Risk",crops:["Wheat","Rice","Sugarcane","Potato","Maize"],issue:"Rust / leaf symptoms",action:"Increase scouting, scan a crop image and follow locally validated management guidance."},
 "Uttarakhand":{score:"42%",risk:"Symptoms",crops:["Rice","Wheat","Maize","Potato"],issue:"Leaf spots / blight signals",action:"Inspect affected leaves and confirm the disease before selecting management."},
 "Rajasthan":{score:"24%",risk:"Low",crops:["Wheat","Mustard","Bajra","Maize","Cotton"],issue:"Low current signal",action:"Continue routine scouting, irrigation management and preventive field hygiene."},
 "Gujarat":{score:"58%",risk:"Symptoms",crops:["Cotton","Groundnut","Wheat","Maize","Castor"],issue:"Cotton leaf symptoms / pest pressure",action:"Scout cotton and groundnut fields and use integrated management after confirmation."},
 "Bihar":{score:"49%",risk:"Symptoms",crops:["Rice","Wheat","Maize","Potato","Sugarcane"],issue:"Rice blast / leaf lesions",action:"Inspect affected leaves and confirm blast before selecting a locally approved management option."},
 "Jharkhand":{score:"44%",risk:"Symptoms",crops:["Rice","Maize","Pulses","Wheat","Vegetables"],issue:"Rice leaf lesions",action:"Increase field scouting and confirm the disease before treatment."},
 "West Bengal":{score:"46%",risk:"Symptoms",crops:["Rice","Potato","Maize","Jute","Vegetables"],issue:"Leaf lesions / blight",action:"Inspect field clusters and confirm the pathogen before intervention."},
 "Odisha":{score:"55%",risk:"At Risk",crops:["Rice","Pulses","Groundnut","Maize","Vegetables"],issue:"Rice blast / bacterial symptoms",action:"Prioritise scouting in rice-growing areas and verify symptoms before intervention."},
 "Chhattisgarh":{score:"52%",risk:"At Risk",crops:["Rice","Maize","Soybean","Pulses"],issue:"Rice leaf disease signals",action:"Scout rice fields and confirm disease identity before selecting management."},
 "Madhya Pradesh":{score:"67%",risk:"At Risk",crops:["Soybean","Wheat","Maize","Gram","Cotton"],issue:"Soybean rust / plant decline",action:"Scout lower and middle canopy and verify disease before treatment."},
 "Maharashtra":{score:"84%",risk:"High",crops:["Cotton","Soybean","Sugarcane","Maize","Wheat"],issue:"Cotton bacterial blight / wilt",action:"Prioritise field scouting, sanitation and confirmed disease-specific management."},
 "Goa":{score:"31%",risk:"Low",crops:["Rice","Cashew","Coconut","Vegetables"],issue:"Low current signal",action:"Continue routine monitoring and field sanitation."},
 "Karnataka":{score:"21%",risk:"Low",crops:["Maize","Cotton","Rice","Soybean","Ragi"],issue:"Low current signal",action:"Maintain scouting and integrated crop-management practices."},
 "Telangana":{score:"69%",risk:"At Risk",crops:["Cotton","Rice","Maize","Soybean","Chilli"],issue:"Cotton leaf spot / pest pressure",action:"Scout frequently and use integrated management after confirmation."},
 "Andhra Pradesh":{score:"57%",risk:"Symptoms",crops:["Rice","Cotton","Maize","Groundnut","Chilli"],issue:"Rice and chilli disease signals",action:"Inspect crop clusters and confirm the cause before intervention."},
 "Tamil Nadu":{score:"23%",risk:"Low",crops:["Rice","Maize","Cotton","Groundnut","Sugarcane"],issue:"Low current signal",action:"Continue routine monitoring and water/nutrition management."},
 "Kerala":{score:"28%",risk:"Low",crops:["Rice","Coconut","Rubber","Banana","Spices"],issue:"Low current signal",action:"Continue routine scouting and sanitation, especially during humid periods."},
 "Assam":{score:"47%",risk:"Symptoms",crops:["Rice","Tea","Jute","Mustard","Maize"],issue:"Rice leaf symptoms",action:"Monitor rice-growing areas and confirm disease before treatment."},
 "Sikkim":{score:"19%",risk:"Low",crops:["Maize","Rice","Large cardamom","Vegetables"],issue:"Low current signal",action:"Continue routine monitoring and field hygiene."},
 "Arunachal Pradesh":{score:"26%",risk:"Low",crops:["Rice","Maize","Millets","Vegetables"],issue:"Low current signal",action:"Maintain crop scouting and drainage management."},
 "Nagaland":{score:"34%",risk:"Low",crops:["Rice","Maize","Millets","Vegetables","Pulses"],issue:"Low current signal",action:"Continue field monitoring and sanitation."},
 "Manipur":{score:"38%",risk:"Symptoms",crops:["Rice","Maize","Pulses","Vegetables"],issue:"Leaf spot symptoms",action:"Inspect affected plots and confirm the disease before intervention."},
 "Meghalaya":{score:"33%",risk:"Low",crops:["Rice","Maize","Potato","Pineapple","Vegetables"],issue:"Low current signal",action:"Continue routine monitoring, drainage management and field hygiene."},
 "Mizoram":{score:"22%",risk:"Low",crops:["Rice","Maize","Vegetables","Ginger"],issue:"Low current signal",action:"Continue routine monitoring and drainage management."},
 "Tripura":{score:"41%",risk:"Symptoms",crops:["Rice","Rubber","Pineapple","Maize","Vegetables"],issue:"Rice leaf symptoms",action:"Increase scouting and confirm the cause before treatment."}
};
const riskClass={High:"high","At Risk":"risk",Symptoms:"symptom",Low:"low"};
const showRegion=(name)=>{const d=regionData[name]||regionData["Uttar Pradesh"];document.getElementById("region").textContent=name;document.getElementById("score").textContent=d.score;const badge=document.getElementById("riskBadge");badge.textContent=d.risk.toUpperCase();badge.className=`riskbadge ${riskClass[d.risk]}`;document.getElementById("regionIssue").textContent=d.issue;document.getElementById("regionAction").textContent=d.action;document.getElementById("cultivationList").innerHTML=d.crops.map(c=>`<span>${c}</span>`).join("");document.querySelectorAll(".hotspot").forEach(h=>h.classList.toggle("selected",h.dataset.name===name));};

document.querySelectorAll(".hotspot").forEach(h=>h.addEventListener("click",()=>showRegion(h.dataset.name)));
const applyMapFilters=()=>{const crop=document.getElementById("mapCrop").value,risk=document.getElementById("mapRisk").value;document.querySelectorAll(".hotspot").forEach(h=>{const d=regionData[h.dataset.name];const okCrop=crop==="All crops"||d?.crops.includes(crop);const okRisk=risk==="All risk levels"||h.dataset.risk===risk;h.classList.toggle("is-hidden",!(okCrop&&okRisk));});};
document.getElementById("mapCrop").addEventListener("change",applyMapFilters);document.getElementById("mapRisk").addEventListener("change",applyMapFilters);showRegion("Uttar Pradesh");
// Representative trend values for the prototype UI; production values should come from verified time-series data.
const trend={High:[55,63,72,86],"At Risk":[42,51,61,71],Symptoms:[25,31,39,49],Low:[20,22,24,26]};
const trendText=(risk)=>{const a=trend[risk]||trend.Low;return `Risk trend: ${a[0]}% → ${a[1]}% → ${a[2]}% → ${a[3]}% (prototype timeline)`};
const originalShow=showRegion;
// Append trend information after region selection without changing the core data model.
const trendBox=document.createElement("div");trendBox.className="trend-box";trendBox.id="trendBox";document.querySelector(".regional .info").after(trendBox);
const oldShowRegion=showRegion;
showRegion=(name)=>{oldShowRegion(name);const d=regionData[name]||regionData["Uttar Pradesh"];trendBox.innerHTML=`<b>4-point disease-risk trend</b><p>${trendText(d.risk)}</p>`;};
showRegion("Uttar Pradesh");

document.getElementById("locate").onclick=()=>navigator.geolocation?navigator.geolocation.getCurrentPosition(()=>alert("Location detected. Connect verified regional data to load local risk."),()=>alert("Location permission not granted.")):alert("Location unavailable.");

// Assistant prototype
 document.getElementById("ask").onclick=ask;document.getElementById("q").onkeydown=e=>e.key==="Enter"&&ask();
function ask(){let q=document.getElementById("q").value.trim();if(!q)return;let c=document.getElementById("chat");c.insertAdjacentHTML("beforeend",`<div class="bubble user">${q}</div><div class="bubble">Please upload a crop photo for a more reliable assessment. For treatment, confirm the disease and follow locally registered product labels and agricultural extension guidance.</div>`);document.getElementById("q").value="";c.scrollTop=c.scrollHeight}
document.getElementById("mic").onclick=()=>{let R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R)return alert("Voice recognition is not supported here.");let r=new R();r.lang=document.getElementById("lang").value==="हिन्दी"?"hi-IN":"en-IN";r.onresult=e=>document.getElementById("q").value=e.results[0][0].transcript;r.start()};
document.getElementById("lang").onchange=e=>{document.documentElement.lang=e.target.value==="हिन्दी"?"hi":"en";alert(e.target.value+" selected. Full content translation can be connected through a localization JSON/API.");};
