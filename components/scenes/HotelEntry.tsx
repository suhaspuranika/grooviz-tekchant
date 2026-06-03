'use client'
import { useRef, useCallback } from 'react'
import HotelSuiteRoom from './HotelSuiteRoom'
import FloorLobby from './FloorLobby'
import RoomEntry from './RoomEntry'
import TVWelcome from './TVWelcome'
import KitchenDepartment from './kitchen/KitchenScene'
import { useGuest } from '../GuestContext'

export default function HotelEntry() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const keyboardAudioRef = useRef<HTMLAudioElement | null>(null)
  const { guestName, setGuestName } = useGuest()

  const playKeySound = useCallback(() => {
    if (!keyboardAudioRef.current) {
      keyboardAudioRef.current = new Audio('/sound/keyboard.mp3')
      keyboardAudioRef.current.volume = 0.3
    }
    const audio = keyboardAudioRef.current
    audio.currentTime = 0
    audio.play().catch(() => {})
  }, [])

  return (
    <section ref={sectionRef} id="scene-hotel-entry" className="scene" style={{ background: '#f0ede8', overflow: 'hidden' }}>

      {/* ── LAYER 1: Sky ── */}
      <div id="entry-sky" className="absolute inset-0" style={{ background: 'linear-gradient(180deg,#e8e4df 0%,#d4cfc8 40%,#c8c2ba 100%)', transformOrigin: '50% 60%' }}>
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={i} style={{ position:'absolute', width: i%5===0?'2px':'1px', height: i%5===0?'2px':'1px', borderRadius:'50%', background:`rgba(153,107,31,${0.2+(i%4)*0.1})`, top:`${5+(i*37)%45}%`, left:`${(i*73)%100}%` }} />
        ))}
      </div>

      {/* ── LAYER 2: Skyline ── */}
      <div id="entry-skyline" className="absolute" style={{ bottom:'38%',left:0,right:0,height:'220px',transformOrigin:'50% 60%' }}>
        {[{l:'2%',w:60,h:90},{l:'7%',w:40,h:60},{l:'12%',w:80,h:130},{l:'20%',w:50,h:80},{l:'26%',w:35,h:55},{l:'68%',w:50,h:75},{l:'74%',w:80,h:120},{l:'82%',w:40,h:65},{l:'87%',w:60,h:95},{l:'93%',w:45,h:70}].map((b,i) => (
          <div key={i} style={{ position:'absolute',bottom:0,left:b.l,width:b.w,height:b.h,background:'rgba(160,150,140,0.4)',borderTop:'1px solid rgba(153,107,31,0.2)' }}>
            {Array.from({length:Math.floor(b.h/18)}).map((_,j)=>(<div key={j} style={{position:'absolute',width:'4px',height:'4px',background:(i+j)%3===0?'rgba(153,107,31,0.6)':'rgba(100,130,180,0.3)',top:`${10+j*18}px`,left:`${8+(j%3)*14}px`,opacity:(i+j)%4===0?0:1}}/>))}
          </div>
        ))}
      </div>

      {/* ── LAYER 3: Ground ── */}
      <div id="entry-ground" className="absolute" style={{ bottom:0,left:0,right:0,height:'30%',transformOrigin:'50% 60%',background:'linear-gradient(180deg,#c8c2ba 0%,#b8b2a8 100%)',borderTop:'1px solid rgba(153,107,31,0.2)' }}>
        <div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,rgba(153,107,31,0.1) 0%,transparent 60%)'}}/>
      </div>

      {/* ── LAYER 4: Facade — wide bungalow building ── */}
      <div id="entry-facade" className="absolute" style={{ bottom:'25%',left:'50%',transform:'translateX(-50%)',width:'85vw',maxWidth:'900px',transformOrigin:'50% 60%' }}>
        <div style={{height:'380px',background:'linear-gradient(180deg,#1a2a4a 0%,#152040 50%,#0f1830 100%)',border:'1px solid rgba(100,140,200,0.2)',position:'relative',overflow:'hidden',borderRadius:'2px 2px 0 0'}}>
          {/* Windows grid — wider building */}
          <div style={{position:'absolute',top:'20px',left:'20px',right:'20px',bottom:'80px',display:'grid',gridTemplateColumns:'repeat(10,1fr)',gridTemplateRows:'repeat(5,1fr)',gap:'6px'}}>
            {Array.from({length:50}).map((_,i)=>(<div key={i} style={{background:[3,7,12,16,21,25,30,34,38,42,47].includes(i)?'rgba(255,240,180,0.7)':[1,9,14,19,24,29,33,37,44,48].includes(i)?'rgba(200,230,255,0.35)':'rgba(120,160,220,0.15)',border:'1px solid rgba(100,140,200,0.12)',borderRadius:'2px'}}/>))}
          </div>
          {/* Ground floor — darker base */}
          <div style={{position:'absolute',bottom:0,left:0,right:0,height:'80px',background:'linear-gradient(180deg,#0f1830 0%,#0a1020 100%)',borderTop:'2px solid rgba(100,140,200,0.2)'}}>
            {/* Side windows on ground floor */}
            {[8,18,72,82].map((l,i) => (
              <div key={i} style={{position:'absolute',left:`${l}%`,top:'15%',width:'8%',height:'65%',background:'rgba(255,220,120,0.2)',border:'1px solid rgba(100,140,200,0.15)',borderRadius:'2px'}}/>
            ))}
          </div>
          {/* Rooftop decorative parapet */}
          <div style={{position:'absolute',top:0,left:0,right:0,height:'8px',background:'#1a2a4a',borderBottom:'2px solid rgba(100,140,200,0.2)'}}>
            {Array.from({length:20}).map((_,i) => (
              <div key={i} style={{position:'absolute',top:'0',left:`${i*5+2.5}%`,width:'2%',height:'100%',borderRight:'1px solid rgba(100,140,200,0.08)'}}/>
            ))}
          </div>
        </div>
      </div>

      {/* ── LAYER 5: Canopy / Portico ── */}
      <div id="entry-canopy" className="absolute" style={{ bottom:'calc(25% + 80px)',left:'50%',transform:'translateX(-50%)',width:'280px',transformOrigin:'50% 60%' }}>
        <div style={{height:'24px',background:'linear-gradient(180deg,#1a2a4a 0%,#0f1830 100%)',border:'1px solid rgba(100,140,200,0.3)',borderBottom:'3px solid #996B1F',boxShadow:'0 4px 20px rgba(0,0,0,0.2)',borderRadius:'2px'}}/>
      </div>

      {/* ── LAYER 6: Arch + hotel doors ── */}
      <div id="entry-arch" className="absolute" style={{ bottom:'25%',left:'50%',transform:'translateX(-50%)',width:'180px',transformOrigin:'50% 60%' }}>
        <div style={{height:'220px',border:'2px solid rgba(153,107,31,0.4)',borderBottom:'none',borderRadius:'90px 90px 0 0',position:'relative',overflow:'hidden',boxShadow:'0 0 40px rgba(153,107,31,0.15)'}}>
          <div id="lobby-glow" style={{position:'absolute',inset:0,borderRadius:'88px 88px 0 0',background:'radial-gradient(ellipse at 50% 80%,rgba(153,107,31,0.35) 0%,transparent 70%)',opacity:0.5}}/>
          <div id="entry-door-left" style={{position:'absolute',top:0,left:0,width:'50%',height:'100%',background:'linear-gradient(180deg,#1a1428 0%,#120f1e 100%)',borderRight:'1px solid rgba(153,107,31,0.3)',zIndex:2}}>
            <div style={{position:'absolute',right:'6px',top:'50%',transform:'translateY(-50%)',width:'3px',height:'28px',background:'rgba(153,107,31,0.5)',borderRadius:'2px'}}/>
          </div>
          <div id="entry-door-right" style={{position:'absolute',top:0,right:0,width:'50%',height:'100%',background:'linear-gradient(180deg,#1a1428 0%,#120f1e 100%)',borderLeft:'1px solid rgba(153,107,31,0.3)',zIndex:2}}>
            <div style={{position:'absolute',left:'6px',top:'50%',transform:'translateY(-50%)',width:'3px',height:'28px',background:'rgba(153,107,31,0.5)',borderRadius:'2px'}}/>
          </div>
          <div style={{position:'absolute',top:'-1px',left:'50%',transform:'translateX(-50%)',width:'24px',height:'16px',background:'rgba(153,107,31,0.5)',borderRadius:'0 0 4px 4px',zIndex:3}}/>
        </div>
      </div>

      {/* ── LAYER 7: Grand Pillars flanking entrance ── */}
      <div id="entry-pillars" className="absolute" style={{ bottom:'25%',left:'50%',transform:'translateX(-50%)',width:'320px',transformOrigin:'50% 60%' }}>
        {/* Left pillar */}
        <div style={{position:'absolute',left:'-10px',bottom:0,width:'32px',height:'300px'}}>
          <div style={{position:'absolute',top:0,left:'-4px',width:'40px',height:'14px',background:'linear-gradient(180deg,#2a3a5a 0%,#1a2a4a 100%)',borderRadius:'2px',border:'1px solid rgba(100,140,200,0.2)'}}/>
          <div style={{position:'absolute',top:'14px',left:'2px',width:'28px',bottom:'14px',background:'linear-gradient(90deg,#1a2a4a 0%,#253858 50%,#1a2a4a 100%)',border:'1px solid rgba(100,140,200,0.1)'}}/>
          <div style={{position:'absolute',bottom:0,left:'-4px',width:'40px',height:'14px',background:'linear-gradient(180deg,#1a2a4a 0%,#152040 100%)',borderRadius:'2px',border:'1px solid rgba(100,140,200,0.15)'}}/>
        </div>
        {/* Right pillar */}
        <div style={{position:'absolute',right:'-10px',bottom:0,width:'32px',height:'300px'}}>
          <div style={{position:'absolute',top:0,left:'-4px',width:'40px',height:'14px',background:'linear-gradient(180deg,#2a3a5a 0%,#1a2a4a 100%)',borderRadius:'2px',border:'1px solid rgba(100,140,200,0.2)'}}/>
          <div style={{position:'absolute',top:'14px',left:'2px',width:'28px',bottom:'14px',background:'linear-gradient(90deg,#1a2a4a 0%,#253858 50%,#1a2a4a 100%)',border:'1px solid rgba(100,140,200,0.1)'}}/>
          <div style={{position:'absolute',bottom:0,left:'-4px',width:'40px',height:'14px',background:'linear-gradient(180deg,#1a2a4a 0%,#152040 100%)',borderRadius:'2px',border:'1px solid rgba(100,140,200,0.15)'}}/>
        </div>
      </div>

      {/* ── Vignette (also used for fade-to-black) ── */}
      <div id="entry-vignette" className="absolute inset-0 pointer-events-none" style={{background:'radial-gradient(ellipse at 50% 50%,transparent 40%,rgba(0,0,0,0.2) 100%)',opacity:0.4,zIndex:30}}/>

      {/* ── Hotel Name Board — positioned above entrance/pillars ── */}
      <div id="hotel-logo" className="absolute" style={{bottom:'calc(25% + 305px)',left:'50%',transform:'translateX(-50%)',textAlign:'center',zIndex:5}}>
        {/* Physical sign board */}
        <div style={{
          background:'linear-gradient(180deg, #2a3a5a 0%, #1a2a4a 100%)',
          border:'2px solid #B8860B',
          borderRadius:'4px',
          padding:'14px 32px 12px',
          boxShadow:'0 0 20px rgba(184,134,11,0.2), inset 0 1px 0 rgba(255,255,255,0.05)',
          position:'relative',
        }}>
          {/* Top decorative line */}
          <div style={{position:'absolute',top:'5px',left:'10px',right:'10px',height:'1px',background:'linear-gradient(90deg,transparent,#B8860B,transparent)'}}/>
          {/* Hotel name */}
          <div style={{fontSize:'clamp(22px,4.5vw,40px)',fontWeight:'700',letterSpacing:'10px',color:'#B8860B',textTransform:'uppercase'}}>GROOVIZ</div>
          {/* Subtitle */}
          <div style={{fontSize:'8px',letterSpacing:'5px',color:'rgba(184,134,11,0.7)',textTransform:'uppercase',marginTop:'4px',fontWeight:500}}>HOTEL & RESORTS</div>
          {/* Bottom decorative line */}
          <div style={{position:'absolute',bottom:'5px',left:'10px',right:'10px',height:'1px',background:'linear-gradient(90deg,transparent,#B8860B,transparent)'}}/>
          {/* Stars */}
          <div style={{display:'flex',justifyContent:'center',gap:'3px',marginTop:'6px'}}>
            {[0,1,2,3,4].map(i => (
              <div key={i} style={{width:'3px',height:'3px',background:'#B8860B',transform:'rotate(45deg)'}}/>
            ))}
          </div>
        </div>
      </div>
      <div id="hotel-tagline" className="absolute" style={{top:0,left:0,width:0,height:0,opacity:0,pointerEvents:'none'}}>
        <div style={{fontSize:'1px',color:'transparent'}}>.</div>
      </div>

{/* ══════════════════════════════════════════════════════════
          LOBBY — fades in after entering hotel
      ══════════════════════════════════════════════════════════ */}
      <div id="lobby-interior" className="absolute inset-0" style={{opacity:0,zIndex:2}}>
        {/* Lobby walls — warm with vertical stripe wallpaper */}
        <div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,#f0ebe4 0%,#e8e3db 50%,#e0dbd3 100%)'}}>
          <div style={{position:'absolute',inset:0,opacity:0.07,backgroundImage:'repeating-linear-gradient(90deg,transparent,transparent 28px,rgba(153,107,31,0.4) 28px,rgba(153,107,31,0.4) 29px)'}}/>
          <div style={{position:'absolute',top:'55%',left:0,right:0,height:'3px',background:'linear-gradient(90deg,rgba(153,107,31,0.1),rgba(153,107,31,0.25),rgba(153,107,31,0.1))'}}/>
          <div style={{position:'absolute',top:'55%',left:0,right:0,bottom:0,background:'#e5e0d8'}}/>
        </div>

        {/* Back wall — warm wood panel */}
        <div style={{position:'absolute',top:'10%',left:'30%',right:'30%',bottom:'30%',background:'linear-gradient(180deg,#4a3a28 0%,#3a2a1a 100%)',borderRadius:'2px'}}>
          <div style={{position:'absolute',inset:0,opacity:0.08,backgroundImage:'repeating-linear-gradient(0deg,transparent,transparent 8px,rgba(255,255,255,0.04) 8px,rgba(255,255,255,0.04) 9px)'}}/>
          <div style={{position:'absolute',top:'15%',left:'50%',transform:'translateX(-50%)',textAlign:'center'}}>
            <div style={{fontSize:'18px',letterSpacing:'8px',color:'#B8860B',fontWeight:300}}>GROOVIZ</div>
            <div style={{width:'50px',height:'1px',background:'linear-gradient(90deg,transparent,#B8860B,transparent)',margin:'8px auto'}}/>
          </div>
          <div style={{position:'absolute',bottom:'12%',left:'12%',right:'12%',height:'35%',display:'grid',gridTemplateColumns:'repeat(5,1fr)',gridTemplateRows:'repeat(2,1fr)',gap:'3px'}}>
            {Array.from({length:10}).map((_,i) => (<div key={i} style={{background:'rgba(0,0,0,0.15)',borderRadius:'2px',border:'1px solid rgba(184,134,11,0.1)'}}/>))}
          </div>
        </div>

        {/* Left painting — landscape scene */}
        <div style={{position:'absolute',top:'18%',left:'5%',width:'90px',height:'65px',background:'#3a3020',borderRadius:'2px',padding:'4px',boxShadow:'0 3px 10px rgba(0,0,0,0.12)'}}>
          <div style={{width:'100%',height:'100%',borderRadius:'1px',overflow:'hidden',position:'relative'}}>
            <div style={{position:'absolute',bottom:0,left:0,right:0,height:'45%',background:'linear-gradient(180deg,#5a8a4a,#3a6a2a)'}}/>
            <div style={{position:'absolute',top:0,left:0,right:0,height:'55%',background:'linear-gradient(180deg,#87CEEB,#b0d4e8)'}}/>
          </div>
        </div>

        {/* Right painting — warm abstract */}
        <div style={{position:'absolute',top:'18%',right:'5%',width:'90px',height:'65px',background:'#3a3020',borderRadius:'2px',padding:'4px',boxShadow:'0 3px 10px rgba(0,0,0,0.12)'}}>
          <div style={{width:'100%',height:'100%',borderRadius:'1px',background:'linear-gradient(135deg,#d4a060 0%,#8b4513 50%,#996B1F 100%)'}}/>
        </div>

        {/* Wall sconces */}
        <div style={{position:'absolute',top:'28%',left:'20%',width:'8px',height:'14px',background:'linear-gradient(180deg,#B8860B,#996B1F)',borderRadius:'4px 4px 0 0',boxShadow:'0 -6px 12px rgba(255,200,100,0.15)'}}/>
        <div style={{position:'absolute',top:'28%',right:'20%',width:'8px',height:'14px',background:'linear-gradient(180deg,#B8860B,#996B1F)',borderRadius:'4px 4px 0 0',boxShadow:'0 -6px 12px rgba(255,200,100,0.15)'}}/>

        {/* Indoor plants */}
        <div style={{position:'absolute',bottom:'28%',left:'6%'}}>
          <div style={{width:'22px',height:'32px',background:'radial-gradient(ellipse at 50% 80%,#3a7a3a,#2a5a2a)',borderRadius:'50% 50% 30% 30%'}}/>
          <div style={{width:'14px',height:'14px',background:'#5a4a35',borderRadius:'2px',margin:'0 auto',marginTop:'-2px'}}/>
        </div>
        <div style={{position:'absolute',bottom:'28%',right:'6%'}}>
          <div style={{width:'22px',height:'32px',background:'radial-gradient(ellipse at 50% 80%,#3a7a3a,#2a5a2a)',borderRadius:'50% 50% 30% 30%'}}/>
          <div style={{width:'14px',height:'14px',background:'#5a4a35',borderRadius:'2px',margin:'0 auto',marginTop:'-2px'}}/>
        </div>

        {/* Marble floor */}
        <div style={{position:'absolute',bottom:0,left:0,right:0,height:'18%',background:'linear-gradient(180deg,#e0dbd3,#d8d2c8)'}}>
          <div style={{position:'absolute',inset:0,opacity:0.06,backgroundImage:'repeating-linear-gradient(45deg,transparent,transparent 40px,rgba(100,80,50,0.2) 40px,rgba(100,80,50,0.2) 41px),repeating-linear-gradient(-45deg,transparent,transparent 40px,rgba(100,80,50,0.2) 40px,rgba(100,80,50,0.2) 41px)'}}/>
        </div>

        {/* Ceiling */}
        <div style={{position:'absolute',top:0,left:0,right:0,height:'8%',background:'#f5f2ed',borderBottom:'2px solid rgba(153,107,31,0.08)'}}>
          <div style={{position:'absolute',bottom:'-15px',left:'50%',transform:'translateX(-50%)',width:'200px',height:'15px',background:'radial-gradient(ellipse at 50% 0%,rgba(255,200,100,0.08),transparent)'}}/>
        </div>

        {/* Reception desk */}
        <div style={{position:'absolute',bottom:'12%',left:'50%',transform:'translateX(-50%)',width:'90%',maxWidth:'700px'}}>
          <div style={{height:'80px',background:'linear-gradient(180deg,#5a4a35 0%,#4a3a28 100%)',borderTop:'3px solid #996B1F',borderRadius:'3px 3px 0 0',position:'relative'}}>
            <div style={{position:'absolute',top:0,left:0,right:0,height:'2px',background:'linear-gradient(90deg,#ddd4c4,#f0e8dc,#ddd4c4)'}}/>
            <div style={{position:'absolute',top:'12px',left:'20px',right:'20px',bottom:'12px',border:'1px solid rgba(153,107,31,0.15)',borderRadius:'2px'}}/>
            <div style={{position:'absolute',top:'10px',right:'30px',fontSize:'9px',letterSpacing:'3px',color:'rgba(240,230,210,0.5)',textTransform:'uppercase'}}>GROOVIZ</div>
          </div>
        </div>

        {/* Receptionist — larger, more visible */}
        <div id="receptionist" style={{position:'absolute',bottom:'calc(12% + 80px)',left:'50%',transform:'translateX(-50%)',opacity:1}}>
          <div style={{display:'flex',flexDirection:'column',alignItems:'center',position:'relative'}}>
            {/* Speech bubble — welcome message */}
            <div id="receptionist-speech" style={{position:'absolute',top:'-55px',left:'50%',transform:'translateX(-50%)',background:'#fff',borderRadius:'12px',padding:'8px 14px',boxShadow:'0 2px 12px rgba(0,0,0,0.08)',border:'1px solid rgba(153,107,31,0.15)',whiteSpace:'nowrap',zIndex:5}}>
              <div style={{fontSize:'10px',color:'#3a3020',fontWeight:500}}>Welcome! May I have your name?</div>
              <div style={{position:'absolute',bottom:'-6px',left:'50%',transform:'translateX(-50%) rotate(45deg)',width:'10px',height:'10px',background:'#fff',border:'1px solid rgba(153,107,31,0.15)',borderTop:'none',borderLeft:'none'}}/>
            </div>
            {/* Head */}
            <div style={{width:'42px',height:'42px',borderRadius:'50%',background:'linear-gradient(180deg,#d4a574 0%,#c49060 100%)',marginBottom:'3px',position:'relative',boxShadow:'0 2px 8px rgba(0,0,0,0.1)'}}>
              {/* Hair */}
              <div style={{position:'absolute',top:'-2px',left:'-2px',right:'-2px',height:'22px',background:'#2a1a0a',borderRadius:'50% 50% 0 0'}}/>
              {/* Eyes */}
              <div style={{position:'absolute',top:'18px',left:'11px',display:'flex',gap:'10px'}}>
                <div style={{width:'4px',height:'4px',borderRadius:'50%',background:'#1a0a00'}}/>
                <div style={{width:'4px',height:'4px',borderRadius:'50%',background:'#1a0a00'}}/>
              </div>
              {/* Smile */}
              <div style={{position:'absolute',bottom:'9px',left:'50%',transform:'translateX(-50%)',width:'12px',height:'5px',borderBottom:'2px solid #8a5a30',borderRadius:'0 0 6px 6px'}}/>
            </div>
            {/* Neck */}
            <div style={{width:'14px',height:'6px',background:'#c49060'}}/>
            {/* Body — hotel blazer */}
            <div style={{width:'56px',height:'70px',background:'linear-gradient(180deg,#2a2218 0%,#1a1810 100%)',borderRadius:'4px 4px 0 0',position:'relative'}}>
              {/* White shirt collar */}
              <div style={{position:'absolute',top:0,left:'14px',right:'14px',height:'10px',background:'#f5f5f5',clipPath:'polygon(0 0, 100% 0, 80% 100%, 20% 100%)'}}/>
              {/* Tie */}
              <div style={{position:'absolute',top:'8px',left:'50%',transform:'translateX(-50%)',width:'6px',height:'25px',background:'#996B1F',borderRadius:'0 0 3px 3px'}}/>
              {/* Name badge */}
              <div style={{position:'absolute',top:'38px',left:'8px',width:'18px',height:'8px',background:'rgba(153,107,31,0.6)',borderRadius:'2px'}}/>
              {/* Lapels */}
              <div style={{position:'absolute',top:'10px',left:'4px',width:'12px',height:'30px',borderRight:'1px solid rgba(153,107,31,0.2)',transform:'skewX(5deg)'}}/>
              <div style={{position:'absolute',top:'10px',right:'4px',width:'12px',height:'30px',borderLeft:'1px solid rgba(153,107,31,0.2)',transform:'skewX(-5deg)'}}/>
            </div>
          </div>

          {/* Laptop */}
          <div id="reception-laptop" style={{position:'absolute',bottom:'-75px',left:'50%',transform:'translateX(-50%)',width:'240px',pointerEvents:'auto',zIndex:10}}>
            <div style={{position:'relative'}}>
              <div style={{width:'240px',height:'148px',background:'#0c0c1a',border:'2px solid #2a2a3a',borderRadius:'8px 8px 0 0',position:'relative',overflow:'hidden',boxShadow:'0 0 20px rgba(100,150,255,0.08)'}}>
                <div style={{position:'absolute',top:'5px',left:'50%',transform:'translateX(-50%)',width:'4px',height:'4px',borderRadius:'50%',background:'#1a1a2a'}}/>
                <div style={{position:'absolute',top:'13px',left:'7px',right:'7px',bottom:'7px',background:'#080814',borderRadius:'4px',overflow:'hidden'}}>
                  <div style={{height:'18px',background:'#1a1830',display:'flex',alignItems:'center',padding:'0 7px',gap:'3px',borderBottom:'1px solid rgba(153,107,31,0.1)'}}>
                    <div style={{width:'5px',height:'5px',borderRadius:'50%',background:'#ef4444'}}/>
                    <div style={{width:'5px',height:'5px',borderRadius:'50%',background:'#fbbf24'}}/>
                    <div style={{width:'5px',height:'5px',borderRadius:'50%',background:'#4ade80'}}/>
                    <div style={{flex:1,textAlign:'center',fontSize:'6px',color:'rgba(153,107,31,0.5)',letterSpacing:'1px'}}>GROOVIZ PMS</div>
                  </div>
                  <div style={{padding:'8px 10px'}}>
                    <div style={{marginBottom:'6px'}}>
                      <div style={{fontSize:'6px',color:'rgba(153,107,31,0.6)',letterSpacing:'1px',marginBottom:'3px',textTransform:'uppercase',fontWeight:'600'}}>Guest Name</div>
                      <div style={{height:'20px',background:'rgba(255,255,255,0.04)',border:'1px solid rgba(153,107,31,0.3)',borderRadius:'3px',display:'flex',alignItems:'center',paddingLeft:'5px',paddingRight:'5px'}}>
                        <input id="laptop-typing-text" type="text" value={guestName} onChange={(e)=>{setGuestName(e.target.value);playKeySound()}} onKeyDown={()=>playKeySound()} placeholder="Enter guest name..." style={{fontSize:'9px',color:'#B8860B',fontFamily:'monospace',background:'transparent',border:'none',outline:'none',width:'100%',height:'100%',padding:0,margin:0,caretColor:'#B8860B'}}/>
                      </div>
                    </div>
                    <div style={{marginBottom:'6px'}}>
                      <div style={{fontSize:'6px',color:'rgba(153,107,31,0.6)',letterSpacing:'1px',marginBottom:'3px',textTransform:'uppercase',fontWeight:'600'}}>Room</div>
                      <div style={{height:'20px',background:'rgba(255,255,255,0.04)',border:'1px solid rgba(153,107,31,0.12)',borderRadius:'3px',display:'flex',alignItems:'center',paddingLeft:'5px'}}>
                        <span style={{fontSize:'9px',color:'#5a5040',fontFamily:'monospace'}}>Suite 2401 · Floor 24</span>
                      </div>
                    </div>
                    <div style={{display:'flex',alignItems:'center',gap:'4px'}}>
                      <div style={{width:'4px',height:'4px',borderRadius:'50%',background:guestName?'#4ade80':'#fbbf24'}}/>
                      <span style={{fontSize:'6px',color:'#7a6a55'}}>{guestName?'Ready to check in':'Awaiting guest name'}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div style={{width:'100%',height:'4px',background:'#2a2a38',borderRadius:'0 0 2px 2px'}}/>
            </div>
            <div style={{width:'240px',height:'11px',background:'#2a2a3a',borderRadius:'0 0 5px 5px',border:'1px solid rgba(255,255,255,0.04)',borderTop:'none'}}/>
          </div>
        </div>

        {/* Welcome card */}
        <div id="welcome-card" className="glass-card" style={{position:'absolute',top:'40%',right:'4%',transform:'translateY(-50%)',padding:'22px 28px',maxWidth:'300px',width:'75%',opacity:1}}>
          <div style={{fontSize:'9px',letterSpacing:'4px',color:'#996B1F',textTransform:'uppercase',marginBottom:'10px'}}>Check-in</div>
          <div style={{fontSize:'clamp(16px,2.2vw,22px)',fontWeight:'300',color:'#2a2520',lineHeight:1.4,marginBottom:'4px'}}>Welcome,</div>
          <div style={{fontSize:'clamp(18px,2.8vw,28px)',fontWeight:'600',color:'#996B1F',lineHeight:1.2,marginBottom:'14px'}}>{guestName || 'Guest'}</div>
          <div className="neon-line" style={{marginBottom:'14px'}}/>
          <div style={{fontSize:'11px',color:'#5a4a35',lineHeight:1.7}}>Your luxury experience begins now.<br/><span style={{color:'#996B1F',fontWeight:500}}>Suite 2401</span> is ready for you.</div>
        </div>

        {/* Hotel info */}
        <div id="hotel-info" style={{position:'absolute',top:'40%',left:'3%',transform:'translateY(-50%)',opacity:1}}>
          <div style={{fontSize:'9px',letterSpacing:'3px',color:'#6b5a30',textTransform:'uppercase',marginBottom:'18px'}}>Grooviz Hotel</div>
          {[{icon:'◈',label:'Floor 24',sub:'Penthouse Suite'},{icon:'◉',label:'Check-in',sub:'May 25, 2026'},{icon:'◎',label:'Check-out',sub:'May 28, 2026'}].map((item,i)=>(
            <div key={i} style={{display:'flex',alignItems:'flex-start',gap:'8px',marginBottom:'14px'}}>
              <div style={{color:'#996B1F',fontSize:'13px',marginTop:'1px'}}>{item.icon}</div>
              <div>
                <div style={{fontSize:'11px',color:'#3a3020',fontWeight:'500'}}>{item.label}</div>
                <div style={{fontSize:'9px',color:'#7a6a50',marginTop:'1px'}}>{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>


      {/* ══════════════════════════════════════════════════════════
          ELEVATOR WORLD
      ══════════════════════════════════════════════════════════ */}
      <div id="elevator-world" className="absolute inset-0" style={{opacity:0,pointerEvents:'none',zIndex:4,display:'flex',alignItems:'center',justifyContent:'center'}}>
        {/* Corridor bg — light theme */}
        <div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,#e8e4df 0%,#ddd8d2 100%)'}}>
          {/* Corridor ceiling strip */}
          <div style={{position:'absolute',top:0,left:'50%',transform:'translateX(-50%)',width:'40%',height:'3px',background:'linear-gradient(90deg,transparent,rgba(153,107,31,0.4),transparent)'}}/>
          {/* Corridor floor strip */}
          <div style={{position:'absolute',bottom:0,left:'50%',transform:'translateX(-50%)',width:'60%',height:'2px',background:'linear-gradient(90deg,transparent,rgba(153,107,31,0.2),transparent)'}}/>
          {/* Wall panels left */}
          <div style={{position:'absolute',top:'10%',left:'5%',width:'18%',height:'80%',border:'1px solid rgba(153,107,31,0.15)',borderRadius:'2px'}}/>
          {/* Wall panels right */}
          <div style={{position:'absolute',top:'10%',right:'5%',width:'18%',height:'80%',border:'1px solid rgba(153,107,31,0.15)',borderRadius:'2px'}}/>
        </div>

        {/* Keycard — left side */}
        <div id="keycard-scene" style={{position:'absolute',left:'8%',top:'50%',transform:'translateY(-50%)',opacity:0,zIndex:6}}>
          <div style={{fontSize:'10px',letterSpacing:'4px',color:'rgba(120,90,20,0.7)',textTransform:'uppercase',marginBottom:'24px'}}>Your Keycard</div>
          <div className="keycard-shimmer" style={{width:'220px',height:'140px',borderRadius:'12px',border:'1px solid rgba(153,107,31,0.5)',position:'relative',overflow:'hidden',boxShadow:'0 4px 20px rgba(153,107,31,0.15),0 10px 40px rgba(0,0,0,0.1)'}}>
            <div style={{position:'absolute',top:'20px',left:'20px',width:'36px',height:'28px',background:'linear-gradient(135deg,rgba(153,107,31,0.8),rgba(153,107,31,0.4))',borderRadius:'4px',border:'1px solid rgba(153,107,31,0.6)'}}/>
            <div style={{position:'absolute',top:'20px',right:'16px',fontSize:'14px',fontWeight:'600',letterSpacing:'3px',color:'rgba(153,107,31,0.9)'}}>GROOVIZ</div>
            <div style={{position:'absolute',bottom:'16px',left:'20px'}}>
              <div style={{fontSize:'10px',color:'#7a6a55',letterSpacing:'2px',marginBottom:'4px'}}>SUITE</div>
              <div style={{fontSize:'18px',fontWeight:'300',color:'rgba(153,107,31,0.9)',letterSpacing:'4px'}}>2401</div>
            </div>
            <div id="keycard-guest-name" style={{position:'absolute',bottom:'44px',left:'20px',fontSize:'9px',color:'#4a4030',letterSpacing:'1px',fontWeight:'500'}}>{guestName || 'Guest'}</div>
            <div style={{position:'absolute',bottom:'16px',right:'16px',fontSize:'20px',color:'rgba(153,107,31,0.5)'}}>)))</div>
          </div>
          <div id="tap-instruction" style={{marginTop:'24px',display:'flex',alignItems:'center',gap:'12px',opacity:0}}>
            <div style={{width:'32px',height:'32px',borderRadius:'50%',border:'1px solid rgba(153,107,31,0.4)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'14px',color:'rgba(153,107,31,0.7)'}}>↑</div>
            <span style={{fontSize:'12px',color:'#7a6a55',letterSpacing:'2px'}}>TAP TO ACCESS</span>
          </div>
        </div>

        {/* Floor panel — right side */}
        <div id="floor-panel" style={{position:'absolute',right:'8%',top:'50%',transform:'translateY(-50%)',padding:'24px',width:'160px',opacity:0,background:'rgba(255,255,255,0.8)',border:'1px solid rgba(153,107,31,0.2)',backdropFilter:'blur(20px)',borderRadius:'16px',zIndex:6}}>
          <div style={{fontSize:'9px',letterSpacing:'3px',color:'rgba(120,90,20,0.7)',textTransform:'uppercase',marginBottom:'16px',textAlign:'center'}}>Select Floor</div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'8px'}}>
            {['L','1','2','3','5','8','12','24'].map((floor,i)=>(
              <div key={i} style={{height:'36px',display:'flex',alignItems:'center',justifyContent:'center',background:floor==='24'?'rgba(153,107,31,0.2)':'rgba(0,0,0,0.03)',border:`1px solid ${floor==='24'?'rgba(153,107,31,0.5)':'rgba(0,0,0,0.08)'}`,borderRadius:'4px',fontSize:'13px',color:floor==='24'?'#996B1F':'rgba(60,50,40,0.6)'}}>{floor}</div>
            ))}
          </div>
        </div>

        {/* ── THE ELEVATOR UNIT ─────────────────────────────────────────
            300×500 box that GSAP scales up to fill the viewport.
            overflow:hidden on the container clips the doors perfectly.
        ──────────────────────────────────────────────────────────────── */}
        <div
          id="elevator-container"
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%,-50%)',
            width: '300px',
            height: '500px',
            transformOrigin: '50% 50%',
            overflow: 'hidden',   /* ← clips doors as they slide */
          }}
        >
          {/* ── Gold frame around the whole unit (sits outside overflow clip) ── */}
          <div style={{
            position:'absolute', inset:'-14px', pointerEvents:'none',
            border:'2px solid rgba(153,107,31,0.3)',
            borderRadius:'4px',
            boxShadow:'0 0 50px rgba(153,107,31,0.18), inset 0 0 30px rgba(153,107,31,0.04)',
            zIndex:30,
          }}/>

          {/* ── Floor indicator above the doors ── */}
          <div id="floor-display" style={{
            position:'absolute', top:'-48px', left:'50%', transform:'translateX(-50%)',
            background:'#080818', border:'1px solid rgba(153,107,31,0.4)',
            borderRadius:'6px', padding:'6px 20px',
            display:'flex', alignItems:'center', gap:'12px', whiteSpace:'nowrap', zIndex:30,
          }}>
            <span style={{fontSize:'9px',color:'#9a8a75',letterSpacing:'3px',textTransform:'uppercase'}}>FLOOR</span>
            <span id="floor-number" style={{
              fontSize:'26px', fontWeight:'200', color:'#B8860B',
              fontFamily:'monospace', textShadow:'0 0 16px rgba(153,107,31,0.9)',
              minWidth:'36px', textAlign:'center',
            }}>L</span>
            {/* Ascending arrow */}
            <span id="ascending-label" style={{
              fontSize:'14px', color:'rgba(153,107,31,0.7)',
              textShadow:'0 0 8px rgba(153,107,31,0.6)', opacity:0,
            }}>▲</span>
          </div>

          {/* ── ROOM revealed behind doors (z:1, lowest) ── */}
          <div id="room-reveal" style={{
            position:'absolute', inset:0, zIndex:1, background:'#000', opacity:0,
          }}>
            <HotelSuiteRoom idPrefix="elev" variant="doorway" />
            <div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,rgba(0,0,0,0.15) 0%,rgba(0,0,0,0.5) 100%)',pointerEvents:'none',zIndex:2}}/>
            <div style={{position:'absolute',top:'6%',right:'6%',fontSize:9,letterSpacing:4,color:'rgba(153,107,31,0.55)',textTransform:'uppercase',zIndex:3}}>Suite 2401</div>
          </div>

          {/* ── ELEVATOR INTERIOR — shaft visible through open doors ── */}
          <div id="elevator-interior" style={{
            position:'absolute', inset:0, zIndex:3, opacity:0,
            background:'linear-gradient(180deg,#080818 0%,#050510 100%)',
            overflow:'hidden',
          }}>
            {/* Ceiling light bar */}
            <div style={{position:'absolute',top:0,left:'20%',right:'20%',height:'3px',background:'linear-gradient(90deg,transparent,rgba(153,107,31,0.6),transparent)',boxShadow:'0 0 20px rgba(153,107,31,0.4)'}}/>
            {/* Floor light bar */}
            <div style={{position:'absolute',bottom:0,left:'10%',right:'10%',height:'2px',background:'linear-gradient(90deg,transparent,rgba(153,107,31,0.25),transparent)'}}/>
            {/* Side wall panels */}
            <div style={{position:'absolute',top:'8%',left:'8px',width:'18px',bottom:'8%',background:'linear-gradient(180deg,rgba(153,107,31,0.06),rgba(153,107,31,0.02))',borderRight:'1px solid rgba(153,107,31,0.12)'}}/>
            <div style={{position:'absolute',top:'8%',right:'8px',width:'18px',bottom:'8%',background:'linear-gradient(180deg,rgba(153,107,31,0.06),rgba(153,107,31,0.02))',borderLeft:'1px solid rgba(153,107,31,0.12)'}}/>

            {/* ── SHAFT — scrolls upward during ride ── */}
            <div id="elevator-shaft" style={{
              position:'absolute', left:'10%', right:'10%',
              top:'-2400px', height:'4000px',
            }}>
              {Array.from({length:60}).map((_,i)=>{
                const fn = 24 - i
                return (
                  <div key={i} style={{
                    position:'absolute', left:0, right:0,
                    top:`${i*66}px`, height:'66px',
                    borderBottom:'1px solid rgba(153,107,31,0.08)',
                    display:'flex', alignItems:'center', justifyContent:'space-between',
                    padding:'0 16px',
                    background: i%2===0 ? 'rgba(255,255,255,0.004)' : 'transparent',
                  }}>
                    <div style={{width:'20px',height:'1px',background:'rgba(153,107,31,0.18)'}}/>
                    <span style={{fontSize:'11px',letterSpacing:'5px',color:'rgba(153,107,31,0.22)',fontFamily:'monospace'}}>
                      {fn>0?fn:'L'}
                    </span>
                    <div style={{width:'20px',height:'1px',background:'rgba(153,107,31,0.18)'}}/>
                  </div>
                )
              })}
            </div>

            {/* Ambient glow from ceiling */}
            <div style={{position:'absolute',top:0,left:0,right:0,height:'120px',background:'radial-gradient(ellipse at 50% 0%,rgba(153,107,31,0.12) 0%,transparent 70%)',pointerEvents:'none'}}/>
          </div>

          {/* ── LEFT DOOR ── sits at z:20, slides left out of overflow clip ── */}
          <div id="elevator-door-left" style={{
            position:'absolute', top:0, left:0,
            width:'50%', height:'100%', zIndex:20,
            background:'linear-gradient(180deg,#1c1830 0%,#0f0d1c 50%,#0a0818 100%)',
            borderRight:'1px solid rgba(153,107,31,0.2)',
            boxShadow:'inset -4px 0 20px rgba(0,0,0,0.6), 6px 0 30px rgba(0,0,0,0.4)',
          }}>
            {/* Door panel insets */}
            <div style={{position:'absolute',inset:'12px 14px',border:'1px solid rgba(153,107,31,0.08)',borderRadius:'2px'}}/>
            <div style={{position:'absolute',inset:'24px 22px',border:'1px solid rgba(153,107,31,0.05)',borderRadius:'1px'}}/>
            {/* Horizontal grooves */}
            {[20,35,50,65,80].map(pct=>(
              <div key={pct} style={{position:'absolute',left:'14px',right:'14px',top:`${pct}%`,height:'1px',background:'rgba(153,107,31,0.07)'}}/>
            ))}
            {/* Handle bar — right edge */}
            <div style={{position:'absolute',right:'10px',top:'50%',transform:'translateY(-50%)',width:'4px',height:'52px',background:'linear-gradient(180deg,rgba(153,107,31,0.6),rgba(153,107,31,0.3))',borderRadius:'2px',boxShadow:'0 0 8px rgba(153,107,31,0.3)'}}/>
            {/* Vertical center seam reflection */}
            <div style={{position:'absolute',top:0,right:0,width:'1px',height:'100%',background:'linear-gradient(180deg,transparent,rgba(153,107,31,0.15),transparent)'}}/>
          </div>

          {/* ── RIGHT DOOR ── sits at z:20, slides right out of overflow clip ── */}
          <div id="elevator-door-right" style={{
            position:'absolute', top:0, right:0,
            width:'50%', height:'100%', zIndex:20,
            background:'linear-gradient(180deg,#1c1830 0%,#0f0d1c 50%,#0a0818 100%)',
            borderLeft:'1px solid rgba(153,107,31,0.2)',
            boxShadow:'inset 4px 0 20px rgba(0,0,0,0.6), -6px 0 30px rgba(0,0,0,0.4)',
          }}>
            {/* Door panel insets */}
            <div style={{position:'absolute',inset:'12px 14px',border:'1px solid rgba(153,107,31,0.08)',borderRadius:'2px'}}/>
            <div style={{position:'absolute',inset:'24px 22px',border:'1px solid rgba(153,107,31,0.05)',borderRadius:'1px'}}/>
            {/* Horizontal grooves */}
            {[20,35,50,65,80].map(pct=>(
              <div key={pct} style={{position:'absolute',left:'14px',right:'14px',top:`${pct}%`,height:'1px',background:'rgba(153,107,31,0.07)'}}/>
            ))}
            {/* Handle bar — left edge */}
            <div style={{position:'absolute',left:'10px',top:'50%',transform:'translateY(-50%)',width:'4px',height:'52px',background:'linear-gradient(180deg,rgba(153,107,31,0.6),rgba(153,107,31,0.3))',borderRadius:'2px',boxShadow:'0 0 8px rgba(153,107,31,0.3)'}}/>
            {/* Vertical center seam reflection */}
            <div style={{position:'absolute',top:0,left:0,width:'1px',height:'100%',background:'linear-gradient(180deg,transparent,rgba(153,107,31,0.15),transparent)'}}/>
          </div>

          {/* ── Door gap glow — the light that bleeds through the center seam ── */}
          <div id="door-gap-glow" style={{
            position:'absolute', top:0, left:'50%', transform:'translateX(-50%)',
            width:'2px', height:'100%', zIndex:21,
            background:'linear-gradient(180deg,transparent 0%,rgba(153,107,31,0.5) 30%,rgba(153,107,31,0.5) 70%,transparent 100%)',
            boxShadow:'0 0 12px 3px rgba(153,107,31,0.25)',
            opacity:1,
          }}/>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════
          OVERLAY SCENES — rendered inside the pinned section so they
          share the same stacking context. Visibility driven by ScrollStory.
      ══════════════════════════════════════════════════════════ */}
      <div id="overlay-floor-lobby" className="absolute inset-0" style={{ opacity: 0, visibility: 'hidden', pointerEvents: 'none', zIndex: 50 }}>
        <FloorLobby />
      </div>
      <div id="overlay-room-entry" className="absolute inset-0" style={{ opacity: 0, visibility: 'hidden', pointerEvents: 'none', zIndex: 51 }}>
        <RoomEntry />
      </div>
      <div id="overlay-tv-welcome" className="absolute inset-0" style={{ opacity: 0, visibility: 'hidden', pointerEvents: 'none', zIndex: 52 }}>
        <TVWelcome />
      </div>
      <div id="overlay-kitchen" className="absolute inset-0" style={{ opacity: 0, visibility: 'hidden', pointerEvents: 'none', zIndex: 53 }}>
        <KitchenDepartment />
        <button
          id="kitchen-close-btn"
          onClick={() => {
            const el = document.getElementById('overlay-kitchen')
            if (el) { el.style.opacity = '0'; el.style.visibility = 'hidden'; el.style.pointerEvents = 'none' }
            const lobby = document.getElementById('overlay-floor-lobby')
            if (lobby) { lobby.style.opacity = '1'; lobby.style.visibility = 'visible'; lobby.style.pointerEvents = 'auto' }
            // Resume main scroll
            window.dispatchEvent(new CustomEvent('resume-scroll'))
          }}
          style={{
            position: 'absolute', top: '16px', left: '16px', zIndex: 60,
            background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(100,200,120,0.3)',
            color: '#a8d8a8', borderRadius: '8px', padding: '8px 16px',
            fontSize: '12px', cursor: 'pointer', backdropFilter: 'blur(8px)',
          }}
        >
          ← Back to Lobby
        </button>
      </div>

    </section>
  )
}
