const readings = [
  { time: "08:00", temperature: 6.2 },
  { time: "12:00", temperature: 9.1 },
  { time: "16:00", temperature: 7.4 },
];

const average = readings.reduce((sum, item) => sum + item.temperature, 0) / readings.length;
console.log(`Измерений: ${readings.length}`);
console.log(`Средняя температура: ${average.toFixed(1)} °C`);
