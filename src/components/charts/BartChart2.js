import React from 'react'
import { Pie, PieChart } from 'recharts';



const BartChart2 = () => {

    const data01 = [
        {
          "name": "development",
          "value": 30
        },
        {
          "name": "Group B",
          "value": 30
        },
        {
          "name": "Group C",
          "value": 20
        },
        {
          "name": "Group D",
          "value": 20
        }
      ];
      const data02 = [
        {
          "name": "development",
          "value": 30
        },
        {
          "name": "Group B",
          "value": 30
        },
        {
          "name": "Group C",
          "value": 20
        },
        {
          "name": "Group D",
          "value": 20
        }
      ];

  return (
    <div className='barchart2'>
    <PieChart width={300} height={250}>
  <Pie data={data01} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={50} fill="#F0B90B"  fillOpacity={0.6} />
  <Pie data={data02} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#a3a3a3" label  fillOpacity={0.6}/>
</PieChart>
    <h2 className='barchart2-title'>Tokenomics</h2>
   </div>
  )
}

export default BartChart2