"use client";
import { useEffect, useState } from "react";

const beans=[
 {origin:"ETHIOPIA",name:"Guji",process:"WASHED · 250 G",title:"Ethiopia Guji",notes:"WHITE PEACH, JASMINE, BLACK TEA",desc:"The one we drink in the morning. Bright enough to wake you up, sweet enough that you do not reach for sugar.",price:420,color:"#C0401A"},
 {origin:"COLOMBIA",name:"Huila",process:"WASHED · 250 G",title:"Colombia Huila",notes:"RED APPLE, COCOA NIB, BROWN SUGAR",desc:"The one that works with milk and without. If you are not sure what to order first, order this.",price:380,color:"#7A4A21"},
 {origin:"BRAZIL",name:"Cerrado",process:"NATURAL · 250 G",title:"Brazil Cerrado",notes:"HAZELNUT, CARAMEL, ORANGE PEEL",desc:"Round and forgiving. The one to buy when you are making coffee for a house full of people.",price:340,color:"#3E5C3A"},
];
function Bag({b,large}){
 return(<div className={`relative mx-auto ${large?"h-[440px] w-[min(300px,82vw)]":"h-[320px] w-[min(215px,70vw)]"} overflow-hidden [container-type:inline-size] rounded-b-[22px] rounded-t-[6px] text-center shadow-2xl`} style={{background:`linear-gradient(160deg, ${b.color}, #17120F)`}}>
  <div className="absolute inset-x-0 top-0 h-9 border-b border-black/30 bg-black/25"/>
  <div className="absolute inset-x-4 top-3 h-1.5 rounded-full bg-black/35"/>
  <div className="absolute inset-x-0 bottom-0 h-5 bg-black/25"/>
  <div className="absolute left-1/2 top-[22%] w-[78%] -translate-x-1/2 rounded-[10px] bg-[#FBF4E7] px-4 py-6 shadow-lg">
   <p className="mono text-[#7C6B5D]">QAMAR</p>
   <p className="serif mt-2 text-[11cqw] leading-none text-[#17120F]">{b.origin}</p>
   <p className="serif text-[7.5cqw] italic text-[#4A3F37]">{b.name}</p>
   <div className="mx-auto my-3 h-px w-10 bg-[#C0401A]"/>
   <p className="mono text-[#7C6B5D]">{b.process}</p>
   <p className="mono mt-1 text-[#7C6B5D]">ROAST 12 DEC</p>
  </div>
 </div>);
}
export default function Home(){
 const [dark,setDark]=useState(false);
 const [bag,setBag]=useState([]);
 const [freq,setFreq]=useState("EVERY 2 WEEKS");
 const [sent,setSent]=useState(false);
 const [open,setOpen]=useState(null);
 const [menu,setMenu]=useState(false);
 useEffect(()=>{document.documentElement.classList.toggle("dark",dark)},[dark]);
 useEffect(()=>{const h=new Date().getHours();const d=new Date().getDay();const friSat=d===5||d===6;const close=friSat?24:23;const openH=friSat?8:7;setOpen({isOpen:h>=openH&&h<close,close})},[]);
 const total=bag.reduce((s,i)=>s+i.price,0);
 return(<><a href="#beans" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">Skip to content</a><main>
  <header className="sticky top-0 z-50 border-b backdrop-blur" style={{borderColor:"var(--line)",background:"color-mix(in srgb, var(--paper) 88%, transparent)"}}>
   <div className="mx-auto flex h-[77px] max-w-[1240px] items-center justify-between px-4 sm:px-6">
    <a href="#top" className="leading-none"><span className="serif text-xl font-semibold min-[430px]:text-2xl tracking-wide">QAMAR</span><span className="mono hidden whitespace-nowrap text-[9px] min-[430px]:block" style={{color:"var(--muted)"}}>ROASTERS · CAIRO</span></a>
    <nav className="hidden gap-8 text-sm font-medium md:flex">
     <a href="#beans">Beans</a><a href="#roast">Roasting</a><a href="#brew">Brew</a><a href="#visit">Visit</a>
    </nav>
    <div className="flex items-center gap-2 sm:gap-3">
     <button onClick={()=>setMenu(!menu)} aria-label="Open navigation menu" aria-expanded={menu} className="rounded-full border px-2 py-2 text-lg min-[430px]:px-3 leading-none md:hidden" style={{borderColor:"var(--line)"}}>☰</button>
     <button onClick={()=>setDark(!dark)} aria-label="Toggle dark mode" className="mono rounded-full border px-2 py-2 min-[430px]:px-3" style={{borderColor:"var(--line)"}}>{dark?"LIGHT":"DARK"}</button>
     <a href="#beans" className="rounded-full whitespace-nowrap px-2.5 py-2 text-[13px] min-[430px]:px-5 min-[430px]:text-sm font-semibold text-white sm:px-5" style={{background:"var(--accent)"}}>Order beans{bag.length?` (${bag.length})`:""}</a>
    </div>
   </div>
  {menu&&<nav className="border-t px-6 py-4 md:hidden" style={{borderColor:"var(--line)"}}>
     {[["Beans","#beans"],["Roasting","#roast"],["Brew","#brew"],["Visit","#visit"]].map(([t,h])=>(
      <a key={t} href={h} onClick={()=>setMenu(false)} className="block py-3 text-lg font-medium">{t}</a>))}
    </nav>}
  </header>

  <section id="top" className="relative overflow-hidden">
   <div className="pointer-events-none absolute -right-40 -top-40 h-[640px] w-[640px] rounded-full opacity-15 blur-3xl" style={{background:"#C0401A"}}/>
   <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-6 py-20 lg:grid-cols-[1.25fr_0.75fr]">
    <div>
     <p className="mono" style={{color:"var(--accent)"}}>SMALL-BATCH ROASTERY · MAADI, CAIRO</p>
     <h1 className="serif mt-5 text-[clamp(2.9rem,6.6vw,5.6rem)] font-medium leading-[1.02] tracking-tight">Coffee that earns <br className="hidden min-[720px]:block"/><em className="italic" style={{color:"var(--accent)"}}>the second cup.</em></h1>
     <p className="mt-6 max-w-[52ch] text-[clamp(1.05rem,1.35vw,1.2rem)] leading-relaxed" style={{color:"var(--ink-soft)"}}>Three single origins, roasted on Tuesdays and on your doorstep by Thursday. No blends to hide behind, and no tasting notes you need a dictionary for.</p>
     <div className="mt-8 flex flex-wrap gap-3">
      <a href="#beans" className="rounded-full px-7 py-3.5 font-semibold text-white" style={{background:"var(--accent)"}}>See the beans</a>
      <a href="#roast" className="rounded-full border px-7 py-3.5 font-semibold" style={{borderColor:"var(--line)"}}>How we roast</a>
     </div>
     <div className="mt-12 grid grid-cols-3 gap-6 border-t pt-6" style={{borderColor:"var(--line)"}}>
      {[["ROASTED","Every Tuesday"],["DELIVERY","Cairo & Giza, 48 h"],["ROASTS","Three, this week"]].map(([k,v])=>(
       <div key={k}><p className="mono" style={{color:"var(--muted)"}}>{k}</p><p className="mt-1 font-semibold">{v}</p></div>))}
     </div>
    </div>
    <div className="relative">
     <Bag b={beans[0]} large/>
     <div className="absolute -bottom-6 left-0 max-w-[min(320px,85vw)] rounded-2xl border p-5 shadow-xl" style={{background:"var(--card)",borderColor:"var(--line)"}}>
      <p className="mono" style={{color:"var(--accent)"}}>THIS WEEK</p>
      <p className="mt-2 text-sm leading-relaxed">Ethiopia Guji, roasted 12 December. Four days rested, which is exactly when it starts tasting of peach.</p>
     </div>
    </div>
   </div>
  </section>

  <div className="overflow-hidden py-3 text-[#FBF4E7]" style={{background:"var(--panel)"}}>
   <div className="marquee flex w-max gap-8 whitespace-nowrap">
    {[0,1].map(n=>(<span key={n} className="mono flex gap-8">{["ROASTED TUESDAYS","SHIPPED THURSDAYS","MAADI, CAIRO","48-HOUR DELIVERY","SINGLE ORIGIN ONLY"].map(t=>(<span key={t}>{t} <span style={{color:"var(--accent-soft)"}}>✳</span></span>))}</span>))}
   </div>
  </div>

  <section id="beans" className="mx-auto max-w-[1240px] px-6 py-24">
   <p className="mono" style={{color:"var(--accent)"}}>01 — THE BEANS</p>
   <h2 className="serif mt-4 text-[clamp(2rem,3.9vw,3.35rem)] font-medium leading-[1.06]">Three roasts.<br/>Roasted this week.</h2>
   <p className="mt-5 max-w-[62ch] leading-relaxed" style={{color:"var(--ink-soft)"}}>We buy green coffee through one importer we have used since 2021, roast it in six-kilo batches and rest it four days. What is on this page is what was in the drum on Tuesday.</p>
   <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {beans.map(b=>(
     <article key={b.title} className="rounded-[22px] border p-7 transition hover:-translate-y-1 hover:shadow-2xl" style={{background:"var(--card)",borderColor:"var(--line)"}}>
      <Bag b={b}/>
      <h3 className="serif mt-7 text-2xl">{b.title}</h3>
      <p className="mono mt-2" style={{color:"var(--accent)"}}>{b.notes}</p>
      <p className="mt-3 text-[15px] leading-relaxed" style={{color:"var(--ink-soft)"}}>{b.desc}</p>
      <div className="mt-6 flex items-center justify-between">
       <p className="mono text-lg font-semibold normal-case tracking-normal">{b.price} <span className="text-xs">EGP</span></p>
       <button onClick={()=>setBag([...bag,b])} className="rounded-full px-5 py-2.5 text-sm font-semibold text-white" style={{background:"var(--accent)"}}>Add to bag</button>
      </div>
     </article>))}
   </div>
   {bag.length>0&&<p className="mono mt-8" role="status">Bag: {bag.length} item{bag.length>1?"s":""} · {total} EGP</p>}
  </section>

  <section id="roast" className="py-24 text-[#F3EADC]" style={{background:"var(--panel)"}}>
   <div className="mx-auto max-w-[1240px] px-6">
    <p className="mono" style={{color:"var(--accent-soft)"}}>02 — HOW WE ROAST</p>
    <h2 className="serif mt-4 text-[clamp(2rem,3.9vw,3.35rem)] font-medium leading-[1.06]">Tuesday is the only day<br/>the drum runs.</h2>
    <p className="mt-5 max-w-[62ch] leading-relaxed opacity-80">One drum, six kilos a batch, about twenty-four kilos a week. That is the whole operation, and it is deliberately small enough that we cup every batch ourselves.</p>
    <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
     {[["01","Green","We cup every lot before we buy it. If it does not score 84 or better on our own table, it does not come into the shop.","BEFORE THE DRUM"],
       ["02","First crack","Nine minutes in, the beans crack like popcorn. That is the water leaving and the sugars starting to turn. We listen for it, we do not watch a clock.","≈ 9 MIN · 198 °C"],
       ["03","Development","Sixty to ninety seconds more, depending on the lot. This is where the sweetness is decided, and where a roast is won or lost.","60–90 S"],
       ["04","Roast","Four days in a valve bag before anything ships. Coffee that is too fresh tastes of nothing at all, which is the most common mistake in the city.","4 DAYS"]].map(([n,t,d,m])=>(
      <div key={n} className="border-t border-white/15 pt-6">
       <p className="serif text-[41px] font-light" style={{color:"var(--accent-soft)"}}>{n}</p>
       <h3 className="serif mt-2 text-2xl">{t}</h3>
       <p className="mt-3 text-[15px] leading-relaxed opacity-80">{d}</p>
       <p className="mono mt-4 opacity-60">{m}</p>
      </div>))}
    </div>
   </div>
  </section>

  <section id="brew" className="mx-auto max-w-[1240px] px-6 py-24">
   <p className="mono" style={{color:"var(--accent)"}}>03 — BREW IT RIGHT</p>
   <h2 className="serif mt-4 max-w-[18ch] text-[clamp(2rem,3.9vw,3.35rem)] font-medium leading-[1.06]">A recipe is a starting point, not a rule.</h2>
   <div className="grid gap-12 lg:grid-cols-2"><div><blockquote className="serif mt-8 max-w-[46ch] text-2xl italic leading-snug">“If it tastes thin, grind finer. If it tastes bitter, grind coarser. That is the whole trick, and it takes about a week to learn.”</blockquote>
   <p className="mt-5 max-w-[62ch] leading-relaxed" style={{color:"var(--ink-soft)"}}>Every bag has the roast date stamped on the front and a starting recipe on the back. Start there, then move one thing at a time.</p>
   <p className="mono mt-12" style={{color:"var(--muted)"}}>STARTING RECIPES, FOR A 250 G BAG</p>
   <div className="mt-4 overflow-x-auto rounded-[22px] border" style={{borderColor:"var(--line)",background:"var(--card)"}}>
    <table className="w-full text-left">
     <thead><tr className="mono border-b" style={{borderColor:"var(--line)",color:"var(--muted)"}}>{["METHOD","COFFEE","WATER","TIME"].map(h=>(<th key={h} className="px-2 py-4 font-normal sm:px-6">{h}</th>))}</tr></thead>
     <tbody>{[["V60","15 g","250 g","2:45"],["Espresso","18 g","36 g","27 s"],["Moka pot","18 g","150 g","3:00"],["Cold brew","100 g","700 g","16 h"],["French press","30 g","500 g","4:00"]].map(r=>(
      <tr key={r[0]} className="border-b last:border-0" style={{borderColor:"var(--line)"}}><td className="serif px-2 py-4 text-sm sm:px-6 sm:text-lg sm:text-lg">{r[0]}</td>{r.slice(1).map(c=>(<td key={c} className="mono px-2 py-4 normal-case tracking-normal sm:px-6">{c}</td>))}</tr>))}
     </tbody>
    </table>
   </div>
   <p className="mt-4 text-sm" style={{color:"var(--muted)"}}>Grind setting is on the bag. Water at 93 °C unless the bag says otherwise.</p></div></div>
  </section>

  <section id="subscribe" className="py-24 text-[#FBF4E7]" style={{background:"var(--band)"}}>
   <div className="mx-auto grid max-w-[1240px] gap-12 px-6 lg:grid-cols-2">
    <div>
     <p className="mono opacity-80">04 — SUBSCRIBE</p>
     <h2 className="serif mt-4 text-[clamp(2rem,3.9vw,3.35rem)] font-medium leading-[1.06]">A bag every other week,<br/>cancelled whenever you like.</h2>
     <p className="mt-5 max-w-[52ch] leading-relaxed opacity-90">Pick a grind and a rhythm. We roast to the schedule, not to a warehouse, so the bag that reaches you is never older than a week.</p>
     <ul className="mt-8 space-y-3 font-medium">
      <li>✓ Free delivery in Cairo and Giza</li><li>✓ Roast date on every bag</li><li>✓ Pause from any email, no phone call</li>
     </ul>
    </div>
    <form className="rounded-[22px] p-7 shadow-2xl" style={{background:"var(--card)",color:"var(--ink)"}}
      onSubmit={e=>{e.preventDefault();setSent(true)}}>
     <label className="mono block" style={{color:"var(--muted)"}}>YOUR EMAIL
      <input required type="email" placeholder="you@example.com" className="mt-2 w-full rounded-[10px] border px-4 py-3 normal-case tracking-normal" style={{borderColor:"var(--line)",background:"var(--paper)"}}/></label>
     <label className="mono mt-5 block" style={{color:"var(--muted)"}}>GRIND
      <select className="mt-2 w-full rounded-[10px] border px-4 py-3 normal-case tracking-normal" style={{borderColor:"var(--line)",background:"var(--paper)"}}>
       <option>Whole bean</option><option>Espresso</option><option>V60 / filter</option><option>Moka pot</option><option>French press</option>
      </select></label>
     <p className="mono mt-5" style={{color:"var(--muted)"}}>HOW OFTEN</p>
     <div className="mt-2 grid grid-cols-2 gap-2">
      {["EVERY 2 WEEKS","EVERY 4 WEEKS"].map(f=>(
       <label key={f} className="cursor-pointer"><input type="radio" name="freq" className="sr-only" checked={freq===f} onChange={()=>setFreq(f)}/><span
        className="mono rounded-[10px] border px-3 py-3" style={{borderColor:freq===f?"var(--accent)":"var(--line)",background:freq===f?"var(--accent)":"transparent",color:freq===f?"#fff":"var(--ink)"}}>{f}</span></label>))}
     </div>
     <label className="mt-5 flex items-start gap-3 text-sm"><input type="checkbox" className="mt-1"/>This is a gift, do not put a price on the slip</label>
     <button className="mt-6 w-full rounded-full py-3.5 font-semibold text-white" style={{background:"var(--accent)"}}>Start the subscription</button>
     <p className="mt-4 text-center text-sm" style={{color:"var(--muted)"}} role="status">{sent?"You're in — first bag ships Thursday.":"First bag ships Thursday. Two clicks to cancel, we will not ask you why."}</p>
    </form>
   </div>
  </section>

  <section id="visit" className="mx-auto max-w-[1240px] px-6 py-24">
   <p className="mono" style={{color:"var(--accent)"}}>05 — VISIT</p>
   <h2 className="serif mt-4 text-[clamp(2rem,3.9vw,3.35rem)] font-medium">The bar is on Road 9.</h2>
   <div className="mt-10 grid gap-10 lg:grid-cols-2">
    <div>
     <address className="serif text-2xl not-italic">12 Road 9, Maadi<br/>Cairo, Egypt</address>
     <p className="mt-4"><a href="tel:+20221234567" className="font-semibold" style={{color:"var(--accent)"}}>+20 2 2123 4567</a> · @qamar.roasters</p>
     <p className="mt-4 max-w-[48ch] leading-relaxed" style={{color:"var(--ink-soft)"}}>Cash and cards. Dogs welcome outside, as long as they are on a lead and polite about it.</p>
     <p className="mono mt-10" style={{color:"var(--muted)"}}>OPENING HOURS</p>
     <div className="mt-3 space-y-2">
      <p className="flex justify-between border-b pb-2" style={{borderColor:"var(--line)"}}><span>Sunday – Thursday</span><span className="mono normal-case tracking-normal">7:00 – 23:00</span></p>
      <p className="flex justify-between border-b pb-2" style={{borderColor:"var(--line)"}}><span>Friday – Saturday</span><span className="mono normal-case tracking-normal">8:00 – 00:00</span></p>
     </div>
     {open&&<p className="mt-4 font-semibold" role="status"><span aria-hidden="true" className="pulse mr-2 inline-block h-2.5 w-2.5 rounded-full" style={{background:open.isOpen?"#3E7C3A":"#C0401A"}}/>Right now: {open.isOpen?`Open · closes ${open.close===24?"00:00":open.close+":00"}`:"Closed"}</p>}
    </div>
    <div className="relative min-h-[380px] overflow-hidden rounded-[22px] border" style={{background:"var(--map-bg)",borderColor:"var(--line)"}} aria-label="Map: QAMAR on Road 9, Maadi">
     <div className="absolute left-0 top-[38%] h-10 w-full" style={{background:"var(--map-road)"}}/>
     <div className="absolute left-[58%] top-0 h-full w-8" style={{background:"var(--map-road)"}}/>
     <div className="absolute left-[8%] top-[8%] h-24 w-32 rounded" style={{background:"var(--map-block)"}}/>
     <div className="absolute bottom-[10%] right-[8%] h-28 w-40 rounded" style={{background:"var(--map-park)"}}/>
     <p className="mono absolute left-6 top-[42%] text-[#7C6B5D]">ROAD 9</p>
     <p className="mono absolute right-6 top-6 text-[#7C6B5D]">MAADI</p>
     <p className="mono absolute bottom-6 left-6 text-[#7C6B5D]">EL NASR</p>
     <div className="absolute left-[58%] top-[38%] -translate-x-1/2 -translate-y-1/2 text-center">
      <span className="mx-auto block h-5 w-5 rounded-full border-4 border-white shadow" style={{background:"var(--accent)"}}/>
      <span className="mono mt-2 block rounded-full bg-[#17120F] px-3 py-1 text-[#FBF4E7]">QAMAR</span>
     </div>
     <a href="https://maps.google.com/?q=12+Road+9+Maadi+Cairo" target="_blank" rel="noreferrer" className="absolute bottom-5 right-5 rounded-full px-5 py-2.5 text-sm font-semibold text-white" style={{background:"var(--accent)"}}>Get directions</a>
    </div>
   </div>
  </section>

  <footer className="border-t py-14" style={{borderColor:"var(--line)",background:"var(--panel)",color:"var(--panel-ink)"}}>
   <div className="mx-auto grid max-w-[1240px] gap-10 px-6 md:grid-cols-4">
    <div><p className="serif text-3xl font-semibold">QAMAR</p><p className="mt-2 text-sm" style={{color:"var(--ink-soft)"}}>Roasted in Cairo since 2021.</p></div>
    {[["SHOP",[["Beans","#beans"],["Subscription","#subscribe"],["Brew guide","#brew"]]],
      ["ROASTERY",[["How we roast","#roast"],["Visit us","#visit"],["Wholesale","#visit"]]],
      ["ELSEWHERE",[["Instagram","https://instagram.com"],["Maps","https://maps.google.com/?q=12+Road+9+Maadi+Cairo"],["Email us","mailto:hello@qamar.example"]]]].map(([h,links])=>(
     <div key={h}><p className="mono" style={{color:"var(--muted)"}}>{h}</p>
      <ul className="mt-4 space-y-2.5">{links.map(([t,href])=>(<li key={t}><a href={href} className="hover:underline">{t}</a></li>))}</ul></div>))}
   </div>
   <div className="mx-auto mt-12 flex max-w-[1240px] flex-wrap justify-between gap-3 border-t px-6 pt-6 text-sm" style={{borderColor:"var(--line)",color:"var(--muted)"}}>
    <p>© 2026 QAMAR Coffee Roasters · 12 Road 9, Maadi, Cairo</p><p>Prices in EGP, including tax.</p>
   </div>
  </footer>
 </main></>);
}
