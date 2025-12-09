
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { ChartDataPoint } from '../../types';
import Card from '../ui/Card';
import { useTheme } from '../../hooks/useTheme';

interface RaoultsLawGraphProps {
  data: ChartDataPoint[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-base-100 dark:bg-dark-base-100 p-2 border border-base-300 dark:border-dark-base-300 rounded shadow-lg">
        <p className="label">{`Mole Fraction (xA): ${label.toFixed(2)}`}</p>
        <p style={{ color: '#8884d8' }}>{`P Total: ${payload[0].value.toFixed(2)} kPa`}</p>
        <p style={{ color: '#82ca9d' }}>{`P A: ${payload[1].value.toFixed(2)} kPa`}</p>
        <p style={{ color: '#ffc658' }}>{`P B: ${payload[2].value.toFixed(2)} kPa`}</p>
      </div>
    );
  }
  return null;
};

const RaoultsLawGraph: React.FC<RaoultsLawGraphProps> = ({ data }) => {
  const { theme } = useTheme();
  const tickColor = theme === 'dark' ? '#D1D5DB' : '#4B5563';

  return (
    <Card>
      <h3 className="text-lg font-bold mb-4 text-center">Raoult's Law: P-x-y Diagram</h3>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <LineChart
            data={data}
            margin={{ top: 5, right: 20, left: 15, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
            <XAxis 
              dataKey="x" 
              type="number" 
              domain={[0, 1]}
              label={{ value: 'Mole Fraction of Component A (xA)', position: 'insideBottom', offset: -15, fill: tickColor }}
              tick={{ fill: tickColor }}
            />
            <YAxis 
              label={{ value: 'Pressure (kPa)', angle: -90, position: 'insideLeft', offset: 0, fill: tickColor, style: {textAnchor: 'middle'} }}
              tick={{ fill: tickColor }}
              domain={['dataMin - 10', 'dataMax + 10']}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{paddingTop: '30px'}}/>
            <Line type="monotone" dataKey="pTotal" name="Total Pressure" stroke="#8884d8" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="pA" name="Partial Pressure A" stroke="#82ca9d" dot={false} />
            <Line type="monotone" dataKey="pB" name="Partial Pressure B" stroke="#ffc658" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default RaoultsLawGraph;
