import React from 'react'
import { Legend, PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart } from 'recharts'

const PieChart = () => {
   
    const data = [
        {
          "subject": "",
          "A": 100,
          "B": 110,
          "fullMark": 150
        },
        {
          "subject": "allcation",
          "A": 98,
          "B": 130,
          "fullMark": 150
        },
        {
          "subject": "pourcentage",
          "A": 86,
          "B": 130,
          "fullMark": 150
        },
        {
          "subject": "allocation",
          "A": 99,
          "B": 100,
          "fullMark": 150
        },
        {
          "subject": "pou",
          "A": 85,
          "B": 90,
          "fullMark": 150
        },
        {
          "subject": "History",
          "A": 65,
          "B": 85,
          "fullMark": 150
        }
      ]
      
  return (
    <div className='piechart-div'>
    <RadarChart outerRadius={90} width={300} height={250} data={data}>
    <PolarGrid />
    <PolarAngleAxis dataKey="subject" />
    <PolarRadiusAxis angle={30}  />
    <Radar name="Allocation" dataKey="A" stroke="#F0B90B" fill="#F0B90B" fillOpacity={0.5} />
    <Radar name="Pourcentage" dataKey="B" stroke="#a3a3a3" fill="#a3a3a3" fillOpacity={0.5} />
    <Legend />
  </RadarChart>
  <h2 className='piechart-title'>Token</h2>
  </div>
  )
}

export default PieChart