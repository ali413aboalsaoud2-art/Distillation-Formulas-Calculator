
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';
import type { ChartDataPoint } from '../../types';
import Card from '../ui/Card';
import { useTheme } from '../../hooks/useTheme';

interface EquilibriumCurveGraphProps {
  data: ChartDataPoint[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-base-100 dark:bg-dark-base-100 p-2 border border-base-300 dark:border-dark-base-300 rounded shadow-lg">
        <p className="label">{`Liquid Mole Fraction (x): ${label.toFixed(2)}`}</p>
        <p style={{ color: '#8884d8' }}>{`Vapor Mole Fraction (y): ${payload[0].value.toFixed(2)}`}</p>
      </div>
    );
  }
  return null;
};


const EquilibriumCurveGraph: React.FC<EquilibriumCurveGraphProps> = ({ data }) => {
  const { theme } = useTheme();
  const tickColor = theme === 'dark' ? '#D1D5DB' : '#4B5563';
  const yEqualsXData = [{ x: 0, y: 0 }, { x: 1, y: 1 }];

  return (
    <Card>
      <h3 className="text-lg font-bold mb-4 text-center">Vapor-Liquid Equilibrium (VLE) Curve</h3>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <LineChart
            margin={{ top: 5, right: 20, left: 15, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
            <XAxis 
              dataKey="x" 
              type="number" 
              domain={[0, 1]}
              data={data}
              label={{ value: 'Liquid Mole Fraction (x)', position: 'insideBottom', offset: -15, fill: tickColor }}
              tick={{ fill: tickColor }}
            />
            <YAxis 
              dataKey="y"
              domain={[0, 1]}
              label={{ value: 'Vapor Mole Fraction (y)', angle: -90, position: 'insideLeft', offset: 0, fill: tickColor, style: {textAnchor: 'middle'} }}
              tick={{ fill: tickColor }}
            />
            <Tooltip content={<CustomTooltip />}/>
            <Legend wrapperStyle={{paddingTop: '30px'}}/>
            <Line type="monotone" dataKey="y" name="Equilibrium Curve" data={data} stroke="#8884d8" strokeWidth={2} dot={false} />
            <Line dataKey="y" name="y = x line" data={yEqualsXData} stroke="#ff7300" dot={false} strokeDasharray="5 5" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default EquilibriumCurveGraph;
