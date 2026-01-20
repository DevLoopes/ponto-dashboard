"use client";

import Plot from "react-plotly.js";

export function LunchTimeChart() {
  return (
    <Plot
      data={[
        {
          x: ["Seg", "Ter", "Qua", "Qui", "Sex"],
          y: [60, 55, 70, 65, 58],
          type: "bar",
          marker: { color: "#9CA3AF" },
          hovertemplate: "%{x}<br>Media: %{y} min<extra></extra>",
        },
      ]}
      layout={{
        autosize: true,
        paper_bgcolor: "transparent",
        plot_bgcolor: "transparent",
        font: { color: "#E5E7EB" },
        margin: { t: 20, l: 30, r: 20, b: 30 },
        dragmode: false,
        xaxis: { showgrid: false, fixedrange: true },
        yaxis: { showgrid: false, ticksuffix: "m", fixedrange: true },
      }}
      config={{ displayModeBar: false, displaylogo: false, scrollZoom: false, doubleClick: false, responsive: true }}
      useResizeHandler
      style={{ width: "100%", height: "100%" }}
      className="w-full h-full"
    />
  );
}
