import React, { useState, useMemo } from 'react';
import type { ChartDataPoint } from '../types';
import RaoultsLawGraph from './graphs/RaoultsLawGraph';
import EquilibriumCurveGraph from './graphs/EquilibriumCurveGraph';
import Card from './ui/Card';
import Slider from './ui/Slider';

const Calculator: React.FC = () => {
  const [pressureA, setPressureA] = useState(101.3); // Vapor pressure of component A (e.g., Benzene) in kPa
  const [pressureB, setPressureB] = useState(45.0); // Vapor pressure of component B (e.g., Toluene) in kPa

  const relativeVolatility = useMemo(() => pressureA / pressureB, [pressureA, pressureB]);

  const raoultsLawData: ChartDataPoint[] = useMemo(() => {
    const data: ChartDataPoint[] = [];
    for (let i = 0; i <= 100; i++) {
      const xA = i / 100;
      const xB = 1 - xA;
      const partialPressureA = pressureA * xA;
      const partialPressureB = pressureB * xB;
      const totalPressure = partialPressureA + partialPressureB;
      // FIX: Calculate the vapor mole fraction `yA` and add it as `y` to the data point to satisfy the `ChartDataPoint` type, which requires a `y` property.
      const yA = totalPressure > 0 ? partialPressureA / totalPressure : 0;
      data.push({ x: xA, y: yA, pTotal: totalPressure, pA: partialPressureA, pB: partialPressureB });
    }
    return data;
  }, [pressureA, pressureB]);

  const equilibriumCurveData: ChartDataPoint[] = useMemo(() => {
    const data: ChartDataPoint[] = [];
    for (let i = 0; i <= 100; i++) {
      const xA = i / 100;
      const yA = (relativeVolatility * xA) / (1 + (relativeVolatility - 1) * xA);
      data.push({ x: xA, y: yA });
    }
    return data;
  }, [relativeVolatility]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
      <Card className="lg:col-span-1">
        <h2 className="text-xl font-bold mb-4 border-b border-base-300 dark:border-dark-base-300 pb-2">Control Variables</h2>
        <div className="space-y-6">
          <Slider
            label="Vapor Pressure A"
            value={pressureA}
            min={10}
            max={200}
            step={0.1}
            onChange={(e) => setPressureA(parseFloat(e.target.value))}
            unit="kPa"
          />
          <Slider
            label="Vapor Pressure B"
            value={pressureB}
            min={10}
            max={200}
            step={0.1}
            onChange={(e) => setPressureB(parseFloat(e.target.value))}
            unit="kPa"
          />
          <div className="text-center bg-base-100 dark:bg-dark-base-100 p-3 rounded-lg">
            <p className="text-sm font-medium">Calculated Relative Volatility (α)</p>
            <p className="text-2xl font-bold text-primary">{relativeVolatility.toFixed(2)}</p>
          </div>
        </div>
      </Card>
      
      <div className="lg:col-span-2 space-y-6 sm:space-y-8">
        <RaoultsLawGraph data={raoultsLawData} />
        <EquilibriumCurveGraph data={equilibriumCurveData} />
      </div>
    </div>
  );
};

export default Calculator;