import { useState } from "react";

export default function Card({name, telemetry, relay, onToggle, onSetTimer, isTotal}){
  const [mins, setMins] = useState(30);
  return (
    <div style={{padding:16, borderRadius:8, boxShadow:'0 2px 8px rgba(0,0,0,0.08)', background:'#fff'}}>
      <h3 style={{textTransform:'capitalize'}}>{name}</h3>
      <p>Voltage: {telemetry?.V ? telemetry.V.toFixed(2) : '-'}</p>
      <p>Current: {telemetry?.I ? telemetry.I.toFixed(3) : '-'}</p>
      <p>Power: {telemetry?.P ? telemetry.P.toFixed(3) + ' W' : '-'}</p>
      <p>Energy: {telemetry?.E ? telemetry.E.toFixed(4) + ' kWh' : '-'}</p>

      {!isTotal && (
        <>
          <button onClick={onToggle} style={{marginRight:8}}>
            {relay?.state ? 'Turn Off' : 'Turn On'}
          </button>
          <div style={{marginTop:8}}>
            <input type="number" value={mins} onChange={e=>setMins(Number(e.target.value))} style={{width:80}}/> minutes
            <button onClick={()=>onSetTimer(name, mins)} style={{marginLeft:8}}>Set Timer</button>
          </div>
        </>
      )}
    </div>
  )
}
