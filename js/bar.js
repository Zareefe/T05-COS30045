// js/bar.js
d3.csv("data/Ex5_TV_energy_55inchtv_byScreenType.csv").then(data => {
  // Parse numeric values
  data.forEach(d => {
    d["Mean(Labelled energy consumption (kWh/year))"] = +d["Mean(Labelled energy consumption (kWh/year))"];
  });

  // SVG setup
  const margin = { top: 30, right: 40, bottom: 50, left: 100 };
  const width = 500 - margin.left - margin.right;
  const height = 300 - margin.top - margin.bottom;

  const svg = d3.select("#bar-chart")
    .append("svg")
    .attr("viewBox", `0 0 ${width + margin.left + margin.right} ${height + margin.top + margin.bottom}`)
    .style("width", "100%")
    .style("height", "auto")
    .append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);

  // Color scale
  const color = d3.scaleOrdinal()
    .domain(data.map(d => d.Screen_Tech))
    .range(["#1f77b4", "#ff7f0e", "#2ca02c"]); // blue, orange, green

  // X scale (numeric)
  const x = d3.scaleLinear()
    .domain([0, d3.max(data, d => d["Mean(Labelled energy consumption (kWh/year))"])])
    .nice()
    .range([0, width]);

  // Y scale (categorical)
  const y = d3.scaleBand()
    .domain(data.map(d => d.Screen_Tech))
    .range([0, height])
    .padding(0.3);

  // X Axis
  svg.append("g")
    .attr("transform", `translate(0, ${height})`)
    .call(d3.axisBottom(x).ticks(5))
    .style("font-size", "11px");

    // X-axis label
    svg.append("text")
    .attr("x", width / 2)
    .attr("y", height + margin.bottom - 10)
    .attr("text-anchor", "middle")
    .style("font-size", "11px")
    .text("Average Energy Consumption (kWh/year)");

  // Y Axis
  svg.append("g")
    .call(d3.axisLeft(y))
    .style("font-size", "11px");

  // Bars (colored by screen tech)
  svg.selectAll("rect")
    .data(data)
    .join("rect")
    .attr("x", 0)
    .attr("y", d => y(d.Screen_Tech))
    .attr("width", d => x(d["Mean(Labelled energy consumption (kWh/year))"]))
    .attr("height", y.bandwidth())
    .attr("fill", d => color(d.Screen_Tech));

  // Value labels
  svg.selectAll(".label")
    .data(data)
    .join("text")
    .attr("class", "label")
    .attr("x", d => x(d["Mean(Labelled energy consumption (kWh/year))"]) + 5)
    .attr("y", d => y(d.Screen_Tech) + y.bandwidth() / 1.6)
    .text(d => d["Mean(Labelled energy consumption (kWh/year))"].toFixed(1))
    .style("font-size", "10px");

  // Chart title
  svg.append("text")
    .attr("x", width / 2)
    .attr("y", -10)
    .attr("text-anchor", "middle")
    .style("font-weight", "bold")
    .style("font-size", "13px")
    .text("Average Energy Use by Screen Technology (55-inch TVs)");
});

