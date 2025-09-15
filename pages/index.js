import Link from 'next/link';

export default function Home(){
  return (
    <div style={{padding:24, fontFamily:'Inter,Arial'}}>
      <h1>ESP32 Power Monitor</h1>
      <p><Link href="/dashboard">Go to Dashboard</Link></p>
    </div>
  )
}
