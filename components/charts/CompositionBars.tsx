"use client";

import Plot from "react-plotly.js";

export function CompositionBars() {
  return (
    <Plot
      data={[
        {
          type: "bar",
          orientation: "h",
          x: [1.8],
          y: ["Atrasos"],
          marker: { color: "#EF4444" },
          hovertemplate: "Atrasos<br>Total: 1h45m<br>Ocorrencias: 5<extra></extra>",
        },
        {
          type: "bar",
          orientation: "h",
          x: [2.2],
          y: ["Saidas antecipadas"],
          marker: { color: "#F87171" },
          hovertemplate: "Saidas antecipadas<br>Total: 1h12m<br>Ocorrencias: 4<extra></extra>",
        },
        {
          type: "bar",
          orientation: "h",
          x: [4.5],
          y: ["Creditos"],
          marker: { color: "#3B82F6" },
          hovertemplate: "Creditos<br>Total: 4h30m<extra></extra>",
        },
        {
          type: "bar",
          orientation: "h",
          x: [0.9],
          y: ["Almoco"],
          marker: { color: "#9CA3AF" },
          hovertemplate: "Almoco acima/abaixo<br>Total: 54m<extra></extra>",
        },
      ]}
      layout={{
        barmode: "stack",
        autosize: true,
        paper_bgcolor: "transparent",
        plot_bgcolor: "transparent",
        font: { color: "#E5E7EB" },
        margin: { t: 20, l: 100, r: 20, b: 30 },
        dragmode: false,
        xaxis: { showgrid: false, fixedrange: true },
        yaxis: { showgrid: false, fixedrange: true },
      }}
      config={{ displayModeBar: false, displaylogo: false, scrollZoom: false, doubleClick: false, responsive: true }}
      useResizeHandler
      style={{ width: "100%", height: "100%" }}
      className="w-full h-full"
    />
  );
}
