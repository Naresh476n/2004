import { useEffect, useState } from "react";
import { db } from "../lib/firebaseClient";
import { ref, onValue, update } from "firebase/database";
import Card from "../components/Card";
import Charts from "../components/Charts";

const DEVICE = process.env.NEXT_PUBLIC_DEVICE_ID || "esp32-001";

export default function Dashboard(){
  const [telemetry, setTelemetry] = useState({});
  const [relays, setRelays] = useState({});

  useEffect(()=>{
    const tRef = ref(db, `devices/${DEVICE}/ina219`);
    const unsubT = onValue(tRef, snap => setTelemetry(snap.val()||{}));
    const rRef = ref(db, `devices/${DEVICE}/relays`);
    const unsubR = onValue(rRef, snap => setRelays(snap.val()||{}));
    return ()=> { unsubT(); unsubR(); };
  },[]);

  function toggle(loadKey){
    const newState = (relays[loadKey] && relays[loadKey].state) ? 0 : 1;
    update(ref(db, `devices/${DEVICE}/commands/relay`), {
      [loadKey]: { state: newState, by: 'web-ui', ts: Date.now() }
    });
  }

  function setTimer(loadKey, minutes){
    const iso = new Date(Date.now() + minutes*60000).toISOString();
    update(ref(db, `devices/${DEVICE}/relays/${loadKey}`), { timerUntil: iso });
    update(ref(db, `devices/${DEVICE}/commands/relay`), { [loadKey]: { state: 1, by:'web-ui', ts:Date.now() }});
  }

  return (
    <div style={{padding:20, fontFamily:'Inter,Arial'}}>
      <h2>Dashboard</h2>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))', gap:16}}>
        {['light1','light2','light3','fan'].map(k =>
          <Card key={k} name={k} telemetry={telemetry[k]||{}} relay={relays[k]||{}} onToggle={()=>toggle(k)} onSetTimer={(m)=>setTimer(k,m)} />
        )}
        <Card key="total" name="total" isTotal telemetry={telemetry.total||{}} />
      </div>

      <div style={{marginTop:20}}>
        <Charts device={DEVICE} />
      </div>
    </div>
  )
}
