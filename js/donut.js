// js/donut.js
d3.csv("data/Ex5_TV_energy_Allsizes_byScreenType.csv").then(data => {
  // Parse values
  data.forEach(d => {
    d["Mean(Labelled energy consumption (kWh/year))"] = +d["Mean(Labelled energy consumption (kWh/year))"];
  });

  // Margin and size setup
  const width = 400, height = 400;
  const radius = Math.min(width, height) / 2 - 20;

  // Create SVG
  const svg = d3.select("#donut-chart")
    .append("svg")
    .attr("viewBox", `0 0 ${width} ${height}`)
    .style("width", "100%")
    .style("height", "auto");

  const chart = svg.append("g")
    .attr("transform", `translate(${width / 2},${height / 2})`);

  // Color scale
  const color = d3.scaleOrdinal()
    .domain(data.map(d => d.Screen_Tech))
    .range(d3.schemeTableau10);

  // Pie + Arc generators
  const pie = d3.pie()
    .sort(null)
    .value(d => d["Mean(Labelled energy consumption (kWh/year))"]);

  const arc = d3.arc()
    .innerRadius(radius * 0.6)
    .outerRadius(radius);

  const labelArc = d3.arc()
    .innerRadius(radius * 0.8)
    .outerRadius(radius * 0.8);

  // Compute total for percentages
  const total = d3.sum(data, d => d["Mean(Labelled energy consumption (kWh/year))"]);

  // Draw arcs
  chart.selectAll("path")
    .data(pie(data))
    .join("path")
    .attr("d", arc)
    .attr("fill", d => color(d.data.Screen_Tech))
    .attr("stroke", "white")
    .style("stroke-width", "2px");

  // Add labels (with percentage)
  chart.selectAll("text")
    .data(pie(data))
    .join("text")
    .attr("transform", d => `translate(${labelArc.centroid(d)})`)
    .attr("text-anchor", "middle")
    .style("font-size", "11px")
    .text(d => {
      const percent = (d.data["Mean(Labelled energy consumption (kWh/year))"] / total * 100).toFixed(1);
      return `${d.data.Screen_Tech} ${percent}%`;
    });

  // Add title inside donut
  chart.append("text")
    .attr("text-anchor", "middle")
    .attr("dy", "0.3em")
    .style("font-size", "13px")
    .style("font-weight", "bold")
    .text("Energy Use by Tech");
});
