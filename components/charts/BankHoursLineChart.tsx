"use client";

import Plot from "react-plotly.js";

interface Props {
  onPointClick?: (index: number) => void;
}

export function BankHoursLineChart({ onPointClick }: Props) {
  return (
    <Plot
      data={[
        {
          x: ["01/06", "08/06", "15/06", "22/06", "29/06", "06/07", "13/07", "20/07"],
          y: [2.1, 3.0, 4.2, 5.1, 6.3, 7.1, 8.4, 9.0],
          type: "scatter",
          mode: "lines+markers",
          line: { color: "#EF4444", shape: "spline", width: 3 },
          marker: { size: 7, color: "#EF4444" },
          hovertemplate:
            "<b>%{x}</b><br>Entrada: 07:54<br>Saida: 17:22<br>Almoco: 1h08m<br>Credito liquido: 22m<br>Saldo acumulado: %{y}h<extra></extra>",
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
        yaxis: { showgrid: false, ticksuffix: "h", fixedrange: true },
      }}
      config={{ displayModeBar: false, displaylogo: false, scrollZoom: false, doubleClick: false, responsive: true }}
      useResizeHandler
      style={{ width: "100%", height: "100%" }}
      onClick={(event) => {
        const point = event.points?.[0];
        if (point && onPointClick) {
          onPointClick(point.pointIndex);
        }
      }}
      className="w-full h-full"
    />
  );
}
