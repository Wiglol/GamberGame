
import { useEffect, useMemo, useRef, useState } from "react";

// ----- CASE DATA -----
const CASES = {
  "TheChosenOne!": {
    cost: 1.86,
    items: [
      { id: "fiveseven-angrymob", name: "Five-SeveN | Angry Mob (Minimal Wear)", rarity: "covert", image: "https://dummyimage.com/240x140/141e30/ffffff&text=Angry+Mob", chance: 1.0, price: 9.99 },
      { id: "sticker-koi", name: "Sticker | KOI (Gold) Copenhagen 2024", rarity: "covert", image: "https://dummyimage.com/240x140/141e30/ffffff&text=KOI+Gold", chance: 1.0, price: 8.00 },
      { id: "sg553-pulse", name: "SG 553 | Pulse (Field-Tested)", rarity: "classified", image: "https://dummyimage.com/240x140/141e30/ffffff&text=SG553+Pulse", chance: 3.0, price: 5.78 },
      { id: "p250-visions", name: "P250 | Visions (Well-Worn)", rarity: "classified", image: "https://dummyimage.com/240x140/141e30/ffffff&text=P250+Visions", chance: 3.0, price: 5.75 },
      { id: "sticker-navi", name: "Sticker | Natus Vincere (Holo) Antwerp 2022", rarity: "restricted", image: "https://dummyimage.com/240x140/141e30/ffffff&text=NaVi+Holo", chance: 5.0, price: 5.56 },
      { id: "ak-crossfade", name: "AK-47 | Crossfade (Factory New)", rarity: "restricted", image: "https://dummyimage.com/240x140/141e30/ffffff&text=AK+Crossfade", chance: 5.0, price: 4.54 },
      { id: "m4-emphorosaur", name: "M4A1-S | Emphorosaur-S (Well-Worn)", rarity: "restricted", image: "https://dummyimage.com/240x140/141e30/ffffff&text=Emphorosaur", chance: 5.0, price: 3.41 },
      { id: "p90-scarab", name: "P90 | ScaraB Rush (Battle-Scarred)", rarity: "restricted", image: "https://dummyimage.com/240x140/141e30/ffffff&text=P90+Scarab", chance: 5.0, price: 3.07 },
      { id: "ak-pinstripe", name: "AK-47 | Emerald Pinstripe (Field-Tested)", rarity: "restricted", image: "https://dummyimage.com/240x140/141e30/ffffff&text=AK+Pinstripe", chance: 5.0, price: 2.99 },
      { id: "sawedoff-yorick", name: "Sawed-Off | Yorick (Minimal Wear)", rarity: "industrial", image: "https://dummyimage.com/240x140/141e30/ffffff&text=Yorick", chance: 15.0, price: 1.00 },
      { id: "p250-boreal", name: "P250 | Boreal Forest (Well-Worn)", rarity: "consumer", image: "https://dummyimage.com/240x140/141e30/ffffff&text=P250+Boreal", chance: 26.0, price: 0.03 },
      { id: "mag7-rustcoat", name: "MAG-7 | Rust Coat (Field-Tested)", rarity: "consumer", image: "https://dummyimage.com/240x140/141e30/ffffff&text=MAG7+Rust", chance: 26.0, price: 0.03 },
    ]
  },
  "TheHolyCase!": {
    cost: 1.99,
    items: [
      { id:"ak-nightwish", name:"AK-47 | Nightwish (Battle-Scarred)", rarity:"covert", image:"https://dummyimage.com/240x140/141e30/ffffff&text=AK+Nightwish", chance:10.0, price:4.77 },
      { id:"sg-pulse", name:"SG 553 | Pulse (Well-Worn)", rarity:"classified", image:"https://dummyimage.com/240x140/141e30/ffffff&text=SG+Pulse", chance:7.0, price:4.20 },
      { id:"r8-phoenix", name:"R8 Revolver | Phoenix Marker (Field-Tested)", rarity:"restricted", image:"https://dummyimage.com/240x140/141e30/ffffff&text=R8+Phoenix", chance:10.0, price:3.28 },
      { id:"heroic-gold", name:"Sticker | Heroic (Gold) Antwerp 2022 (Vanilla)", rarity:"restricted", image:"https://dummyimage.com/240x140/141e30/ffffff&text=Heroic+Gold", chance:6.0, price:2.67 },
      { id:"mp9-airlock", name:"MP9 | Airlock (Well-Worn)", rarity:"restricted", image:"https://dummyimage.com/240x140/141e30/ffffff&text=MP9+Airlock", chance:4.0, price:2.32 },
      { id:"xm-redpython", name:"XM1014 | Red Python (Minimal Wear)", rarity:"restricted", image:"https://dummyimage.com/240x140/141e30/ffffff&text=XM+Red+Python", chance:8.0, price:2.31 },
      { id:"p90-shapewood", name:"P90 | Shapewood (Well-Worn)", rarity:"industrial", image:"https://dummyimage.com/240x140/141e30/ffffff&text=P90+Shapewood", chance:7.0, price:1.92 },
      { id:"sticker-vortigaunt", name:"Sticker | Vortigaunt (Holo) (Vanilla)", rarity:"industrial", image:"https://dummyimage.com/240x140/141e30/ffffff&text=Vortigaunt+Holo", chance:6.0, price:1.84 },
      { id:"glock-bluefissure", name:"Glock-18 | Blue Fissure (Well-Worn)", rarity:"mil-spec", image:"https://dummyimage.com/240x140/141e30/ffffff&text=Glock+Blue+Fissure", chance:17.0, price:1.57 },
      { id:"cz-pole", name:"CZ75-Auto | Pole Position (Well-Worn)", rarity:"mil-spec", image:"https://dummyimage.com/240x140/141e30/ffffff&text=CZ+Pole+Position", chance:5.0, price:1.35 },
      { id:"g3sg1-scav", name:"G3SG1 | Scavenger (Field-Tested)", rarity:"consumer", image:"https://dummyimage.com/240x140/141e30/ffffff&text=G3SG1+Scavenger", chance:20.0, price:0.44 },
    ]
  }
};

const RARITY_COLORS = {
  "consumer": "#94a3b8",
  "industrial": "#60a5fa",
  "mil-spec": "#3b82f6",
  "restricted": "#a78bfa",
  "classified": "#e879f9",
  "covert": "#fb7185",
  "special": "#facc15"
};

function pickWeighted(entries, rng) {
  const total = entries.reduce((s, e) => s + e.weight, 0);
  const r = rng() * total;
  let acc = 0;
  for (const e of entries) {
    acc += e.weight;
    if (r <= acc) return e.value;
  }
  return entries.at(-1)?.value;
}

function pct(n){return n.toFixed(3) + '%'}

export default function Home(){
  const [caseName, setCaseName] = useState("TheChosenOne!");
  const [balance, setBalance] = useState(10.00);
  const [history, setHistory] = useState([]);
  const [spinning, setSpinning] = useState(false);
  const [winning, setWinning] = useState(null);
  const [showReveal, setShowReveal] = useState(false);
  const [showFunds, setShowFunds] = useState(false);

  const currentCase = CASES[caseName];
  const reelRef = useRef(null);
  const innerRef = useRef(null);
  const ITEM_W = 150;
  const CENTER = 4; // with container width showing ~9 tiles

  // Preload images for current case (limited to 16)
  useEffect(()=>{
    const urls = currentCase.items.slice(0,16).map(x=>x.image);
    urls.forEach(u=>{ const img = new Image(); img.src = u; });
  },[caseName]);

  function spin(){
    if(spinning) return;
    if(balance < currentCase.cost) return;
    setSpinning(true);
    setBalance(b=> (b - currentCase.cost));

    const rng = Math.random;
    const item = pickWeighted(currentCase.items.map(it=>({value:it, weight:it.chance})), rng);
    setWinning(item);

    // Build tiles
    const TOTAL = 48;
    const tiles = [];
    for(let i=0;i<TOTAL-1;i++){
      const pool = currentCase.items;
      tiles.push(pool[Math.floor(rng()*pool.length)]);
    }
    tiles.push(item);

    // Render tiles
    if(innerRef.current){
      innerRef.current.style.transition = "none";
      innerRef.current.style.transform = `translateX(0px)`;
      innerRef.current.innerHTML = tiles.map(it => TileHTML(it)).join("");
      // allow next frame
      requestAnimationFrame(()=>{
        const stopIndex = tiles.length - 1;
        const offsetTiles = stopIndex - CENTER;
        const targetX = -offsetTiles * (ITEM_W + 10); // width + gap
        innerRef.current.style.transition = "transform 3s cubic-bezier(0.06, 0.9, 0.1, 1)";
        innerRef.current.style.transform = `translateX(${targetX}px)`;
        setTimeout(()=>{
          setSpinning(false);
          setHistory(h=> [{ item, ts: Date.now() }, ...h].slice(0,60));
          setShowReveal(true);
        }, 3000);
      });
    }
  }

  function TileHTML(it){
    const color = RARITY_COLORS[it.rarity] || "#94a3b8";
    return `<div class="tile">
      <div class="skin" style="border-color:${color}">
        <div class="preview"><img src="${it.image}" alt="${it.name}" /></div>
        <div class="meta">
          <div class="name" style="color:${color}">${it.name}</div>
          <div class="price">$${it.price.toFixed(2)}</div>
        </div>
      </div>
    </div>`;
  }

  function sellItem(idx){
    const val = history[idx].item.price;
    setHistory(h=> h.filter((_,i)=>i!==idx));
    setBalance(b=> b + val);
  }
  function sellAll(){
    const sum = history.reduce((s,h)=> s + h.item.price, 0);
    setHistory([]);
    setBalance(b=> b + sum);
  }

  function addFunds(amount){
    setBalance(b => b + amount);
    setShowFunds(false);
  }

  return (
    <div className="container">
      <div className="header">
        <div>
          <div className="title">The Chosen One Simulator</div>
          <div className="tabs">
            {Object.keys(CASES).map(n => (
              <button key={n} className={"tab " + (n===caseName ? "active" : "")} onClick={()=>setCaseName(n)}>{n}</button>
            ))}
          </div>
        </div>
        <div className="hstack">
          <div className="badge">Balance: ${balance.toFixed(2)}</div>
          <div className="badge">Cost: ${currentCase.cost.toFixed(2)}</div>
          <button className="button" disabled={spinning || balance < currentCase.cost} onClick={spin}>
            {spinning ? "Spinning..." : "Open Case"}
          </button>
          <button className="button secondary" onClick={()=>setShowFunds(true)}>Add Funds</button>
          {history.length>0 && (
            <button className="button green" onClick={sellAll}>Sell All (${history.reduce((s,h)=>s+h.item.price,0).toFixed(2)})</button>
          )}
        </div>
      </div>

      {/* Reel */}
      <div className="card reel" ref={reelRef}>
        <div className="center-line" />
        <div className="reel-inner" ref={innerRef}></div>
      </div>

      {/* Inventory */}
      <div className="card inventory" style={{marginTop:16}}>
        <h2 style={{marginTop:0}}>Inventory</h2>
        {history.length===0 && <div className="muted">No items yet. Open a case!</div>}
        {history.map((h, i)=> (
          <div key={i} className="row">
            <img className="thumb" src={h.item.image} alt={h.item.name} />
            <div style={{flex:1}}>
              <div style={{fontWeight:800}}>{h.item.name}</div>
              <div style={{opacity:.6,fontSize:12}}>{new Date(h.ts).toLocaleString()}</div>
            </div>
            <div style={{fontWeight:800}}>${h.item.price.toFixed(2)}</div>
            <button className="button green" onClick={()=>sellItem(i)}>Sell</button>
          </div>
        ))}
      </div>

      {/* Probabilities */}
      <div className="card" style={{marginTop:16}}>
        <h2 style={{marginTop:0}}>Item Probabilities</h2>
        <div className="grid" style={{fontSize:14,opacity:.8}}>
          <div style={{fontWeight:700}}>Item</div>
          <div style={{fontWeight:700}}>Chance</div>
          <div style={{fontWeight:700}}>Price</div>
          {currentCase.items.map((it)=> (
            <>
              <div key={it.id+"a"}>{it.name}</div>
              <div key={it.id+"b"}>{pct(it.chance)}</div>
              <div key={it.id+"c"}>${it.price.toFixed(2)}</div>
            </>
          ))}
        </div>
      </div>

      <div className="footer">For entertainment only. No real-money gambling.</div>

      {/* Reveal Modal */}
      {showReveal && winning && (
        <div className="modal-backdrop" onClick={()=>setShowReveal(false)}>
          <div className="modal" onClick={(e)=>e.stopPropagation()}>
            <div className="hstack" style={{justifyContent:"space-between"}}>
              <h3 style={{margin:0}}>You unboxed</h3>
              <button className="button ghost" onClick={()=>setShowReveal(false)}>✕</button>
            </div>
            <div className="hstack" style={{marginTop:12,gap:16}}>
              <img src={winning.image} alt={winning.name} style={{width:160,height:110,objectFit:"contain",border:"1px solid var(--ring)",borderRadius:12,background:"#0b1120"}}/>
              <div>
                <div style={{fontWeight:900, fontSize:18, color: RARITY_COLORS[winning.rarity] || "#fff"}}>{winning.name}</div>
                <div style={{opacity:.8, marginTop:6}}>Value: ${winning.price.toFixed(2)}</div>
              </div>
            </div>
            <div className="hstack" style={{marginTop:16, justifyContent:"flex-end"}}>
              <button className="button" onClick={()=>setShowReveal(false)}>Nice!</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Funds Modal */}
      {showFunds && (
        <FundsModal onClose={()=>setShowFunds(false)} onAdd={addFunds} />
      )}
    </div>
  )
}

function FundsModal({onClose, onAdd}){
  const [val,setVal] = useState("5");
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e)=>e.stopPropagation()}>
        <div className="hstack" style={{justifyContent:"space-between"}}>
          <h3 style={{margin:0}}>Add Funds</h3>
          <button className="button ghost" onClick={onClose}>✕</button>
        </div>
        <div style={{marginTop:12}}>
          <input className="input" type="number" min="0" step="0.01" value={val} onChange={e=>setVal(e.target.value)} />
        </div>
        <div className="hstack" style={{justifyContent:"flex-end",marginTop:12}}>
          <button className="button green" onClick={()=> onAdd(parseFloat(val||"0"))}>Add ${parseFloat(val||"0").toFixed(2)}</button>
        </div>
      </div>
    </div>
  )
}
