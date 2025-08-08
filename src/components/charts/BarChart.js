import React from 'react'
import { AreaChart, Tooltip, Area} from "recharts"
import { CartesianGrid, XAxis, YAxis } from 'recharts';


const BarChart = () => {

    const data = [
        {
          "name": "Fair Launch",
          "uv": 75000,
          "amt": 2400
        },
        {
          "name": "Mars Pool",
          "uv": 37500,
          "amt": 2210
        },
        {
          "name": "Earn System",
          "name2":"allocation",
          "uv": 37500,
          "amt": 2290
        },
        {
          "name": "Liquidity",
          "uv": 25000,
          "amt": 2000
        },
        {
          "name": "Team",
          "uv": 25000,
          "amt": 2181
        },
        {
          "name": "Advisors",
          "uv": 25000,
          "amt": 2500
        },
        {
          "name": "Exchanges",
          "uv": 12000,
          "amt": 2100
        },
        {
            "name": "Ecosystem Fund",
            "uv": 12500,
            "amt": 2100
          }
      ]
      
  return (
    <div className='barchart'>
   <AreaChart width={730} height={250} data={data}
  margin={{ top: 10, right: 30, left: 0, bottom: 0 }} >
  <defs>
    <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
      <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
      <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
    </linearGradient>
    <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
      <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8}/>
      <stop offset="95%" stopColor="#82ca9d" stopOpacity={0}/>
    </linearGradient>
  </defs>
  <XAxis dataKey="name" color='#ffffff'/>
  <YAxis />
  <CartesianGrid strokeDasharray="3 3" />
  <Tooltip />
   <Area type="monotone" dataKey="uv" stroke="#a3a3a3" fillOpacity={.5} fill="#a3a3a3"/>
  <Area type="monotone" dataKey="pv" stroke="#F0B90B" fillOpacity={.5} fill="#F0B90B" />
</AreaChart>
    <h2 className='barchart-title'>Allocation</h2>
    </div>
  )
}

export default BarChart