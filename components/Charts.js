import { useEffect, useState } from "react";
import { db } from "../lib/firebaseClient";
import { ref, get } from "firebase/database";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title,
  Tooltip, Legend
} from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function Charts({device}){
  const [labels, setLabels] = useState([]);
  const [dataPoints, setDataPoints] = useState([]);

  useEffect(()=>{
    async function fetchReports(){
      const snap = await get(ref(db, `reports/${device}`));
      const val = snap.val() || {};
      const keys = Object.keys(val).sort();
      setLabels(keys);
      setDataPoints(keys.map(k => (val[k]?.total?.energy_kwh || 0)));
    }
    fetchReports();
  },[device]);

  const data = {
    labels,
    datasets: [{ label: 'kWh', data: dataPoints, tension: 0.3 }]
  };

  return (
    <div style={{background:'#fff', padding:16, borderRadius:8}}>
      <h3>Daily totals</h3>
      <Line data={data} />
    </div>
  )
}
