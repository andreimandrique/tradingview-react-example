import {
  Chart,
  CandlestickSeries,
  LineSeries,
  Pane,
} from "lightweight-charts-react-components";

const candles = [
  { time: "2023-01-01", open: 100, high: 105, low: 99, close: 104 },
  { time: "2023-01-02", open: 104, high: 108, low: 102, close: 103 },
  { time: "2023-01-03", open: 103, high: 109, low: 101, close: 108 },
];

const rawRsiData = [
  { time: "2023-01-01", value: null },
  { time: "2023-01-02", value: 48 },
  { time: "2023-01-03", value: 61 },
];

const toSeriesData = (items) =>
  items.map((d) =>
    d.value == null ? { time: d.time } : { time: d.time, value: d.value },
  );

const rsiData = toSeriesData(rawRsiData);

export default function App() {
  return (
    <Chart
      containerProps={{ style: { width: "100%", maxWidth: 600, height: 400 } }}
    >
      <Pane>
        <CandlestickSeries data={candles} />
      </Pane>
      <Pane>
        <LineSeries data={rsiData} />
      </Pane>
    </Chart>
  );
}
