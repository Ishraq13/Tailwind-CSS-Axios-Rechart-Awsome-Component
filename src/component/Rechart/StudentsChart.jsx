import React from 'react';
import { Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';

const studentsData =[
  {
    "id": 1,
    "name": "Rahim",
    "accounting": 85,
    "finance": 78,
    "math": 92
  },
  {
    "id": 2,
    "name": "Karim",
    "accounting": 72,
    "finance": 81,
    "math": 76
  },
  {
    "id": 3,
    "name": "Nusrat",
    "accounting": 90,
    "finance": 88,
    "math": 95
  },
  {
    "id": 4,
    "name": "Sakib",
    "accounting": 68,
    "finance": 74,
    "math": 80
  },
  {
    "id": 5,
    "name": "Mim",
    "accounting": 87,
    "finance": 91,
    "math": 89
  },
  {
    "id": 6,
    "name": "Hasan",
    "accounting": 75,
    "finance": 69,
    "math": 73
  },
  {
    "id": 7,
    "name": "Tania",
    "accounting": 94,
    "finance": 90,
    "math": 96
  },
  {
    "id": 8,
    "name": "Rafi",
    "accounting": 79,
    "finance": 82,
    "math": 77
  },
  {
    "id": 9,
    "name": "Jannat",
    "accounting": 88,
    "finance": 85,
    "math": 91
  },
  {
    "id": 10,
    "name": "Fahim",
    "accounting": 91,
    "finance": 87,
    "math": 93
  }
]

const StudentsChart = () => {
    return (
        <div>
            <LineChart width={800} height={400} data={studentsData}>
            <XAxis dataKey={"name"}></XAxis>
            <YAxis></YAxis>
            <Line type={"monotone"} dataKey={"accounting"}></Line>
            <Line dataKey={"finance"} stroke='red'></Line>
            <Tooltip contentStyle={{backgroundColor: "green", color:"white"}}></Tooltip>
            </LineChart>
        </div>
    );
};

export default StudentsChart;