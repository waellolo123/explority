import React from 'react'
import {Bar, Doughnut, Line} from 'react-chartjs-2'




function DoughnutChart() {

  const state = {
    labels: ["janura","ferbre", "mars", "april"],
    datasets: [
      {
        label : "Rainfall",
        backgroundColor : "rgba(255,255,255",
        borderWidth :"",
        data: [65, 45, 129, 34, 49]
      }
    ]

  }

  return (
    <div>
      <Doughnut data={state} />

    </div>
  )
}

export default DoughnutChart