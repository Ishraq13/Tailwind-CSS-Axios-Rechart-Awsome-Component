import React, { use } from 'react';
import { Bar, BarChart, Tooltip, XAxis, YAxis } from 'recharts';

const MarksChart = ({marksPromise}) => {

    const marksDataRes = use(marksPromise)
    const marksData = marksDataRes.data;

    // Data processing for the chart
    const marksChartData = marksData.map(studentData => {
        const student = {
            id: studentData.id,
            name: studentData.name,
            accounting: studentData.marks.accounting,
            finance: studentData.marks.finance,
            math: studentData.marks.math
        }
        // adding new data to my json data

        const avg = (student.accounting + student.finance + student.math) /3;
        student.avg = avg

        return student;
    })

    return (
        <div>
            <BarChart width={800} height={400} data={marksChartData}>
                <XAxis dataKey="name"></XAxis>
                <YAxis></YAxis>
                <Bar dataKey="accounting" fill='yellow'></Bar>
                <Bar dataKey="finance" fill="blue"></Bar>
                <Bar dataKey="avg" fill='orange'></Bar>
                <Tooltip contentStyle={{background:"green"}}></Tooltip>
            </BarChart>
        </div>
    );
};

export default MarksChart;