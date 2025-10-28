d3.csv("data/Ex5_TV_energy.csv").then(data => {
  // Parse numbers
  data.forEach(d => {
    d.star2 = +d.star2;                // star rating
    d.energy_consumpt = +d.energy_consumpt;  // energy consumption (W)
  });

  // Set up margins and inner width/height
  const margin = { top: 30, right: 30, bottom: 50, left: 60 };
  const width = 600 - margin.left - margin.right;
  const height = 400 - margin.top - margin.bottom;

  // Create SVG
  const svg = d3.select("#scatter-chart")
    .append("svg")
    .attr("viewBox", `0 0 ${width + margin.left + margin.right} ${height + margin.top + margin.bottom}`)
    .style("width", "100%")
    .style("height", "auto");

  const chart = svg.append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);

  // Define scales
  const x = d3.scaleLinear()
    .domain([d3.min(data, d => d.star2) - 0.5, d3.max(data, d => d.star2) + 0.5]) // little padding
    .range([0, width]);

  const y = d3.scaleLinear()
    .domain([0, d3.max(data, d => d.energy_consumpt) * 1.1])
    .range([height, 0]);

  // Plot points
  chart.selectAll("circle")
    .data(data)
    .join("circle")
    .attr("cx", d => x(d.star2))
    .attr("cy", d => y(d.energy_consumpt))
    .attr("r", 3)
    .attr("fill", "#007bff")
    .attr("opacity", 0.7);

  // Axes
  chart.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(x).ticks(6));

  chart.append("g")
    .call(d3.axisLeft(y));

  // Axis labels
  chart.append("text")
    .attr("x", width / 2)
    .attr("y", height + 40)
    .attr("text-anchor", "middle")
    .text("Star Rating");

  chart.append("text")
    .attr("transform", "rotate(-90)")
    .attr("x", -height / 2)
    .attr("y", -45)
    .attr("text-anchor", "middle")
    .text("Energy Consumption (kWh/year)");
});
