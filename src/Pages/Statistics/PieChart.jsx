import React from 'react';
import { PieChart, Pie } from 'recharts';


const PieArt = () => {

	// Sample data
	const data = [
		{ name: 'Your Donation', Donator: 400 },
		{ name: 'Total Donation', Donator: 700 }
	];
    const colors = ['#FF444A','#00C49F'];


	return (
		<div className='flex justify-center items-center'>
        <PieChart width={500} height={500}>
			<Pie data={data} dataKey="Donator" outerRadius={150} fill="#FF444A" 
            // {data.map((entry, index) => (
            //     <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            //   ))}
            />
		</PieChart>
        </div>
	);
}

export default PieArt;
