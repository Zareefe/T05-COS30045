d3.csv("data/Ex5_ARE_Spot_Prices.csv").then(data => {
  // Parse numeric values
  data.forEach(d => {
    d.Year = +d.Year;
    d["Queensland ($ per megawatt hour)"] = +d["Queensland ($ per megawatt hour)"] || null;
    d["New South Wales ($ per megawatt hour)"] = +d["New South Wales ($ per megawatt hour)"] || null;
    d["Victoria ($ per megawatt hour)"] = +d["Victoria ($ per megawatt hour)"] || null;
    d["South Australia ($ per megawatt hour)"] = +d["South Australia ($ per megawatt hour)"] || null;
    d["Tasmania ($ per megawatt hour)"] = +d["Tasmania ($ per megawatt hour)"] || null;
  });

  // Extract list of states (columns, skipping Year and others)
  const states = [
    "Queensland ($ per megawatt hour)",
    "New South Wales ($ per megawatt hour)",
    "Victoria ($ per megawatt hour)",
    "South Australia ($ per megawatt hour)",
    "Tasmania ($ per megawatt hour)"
  ];

  // Prepare data in long format (for easier looping)
  const stateData = states.map(state => ({
    name: state,
    values: data.map(d => ({ year: d.Year, price: d[state] }))
  }));

  // Set up SVG
  const margin = { top: 40, right: 100, bottom: 50, left: 60 };
  const width = 650 - margin.left - margin.right;
  const height = 400 - margin.top - margin.bottom;

  const svg = d3.select("#line-chart")
    .append("svg")
    .attr("viewBox", `0 0 ${width + margin.left + margin.right} ${height + margin.top + margin.bottom}`)
    .style("width", "100%")
    .style("height", "auto")
    .append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);

  // Scales
  const x = d3.scaleLinear()
    .domain(d3.extent(data, d => d.Year))
    .range([0, width]);

  const y = d3.scaleLinear()
    .domain([0, d3.max(stateData, s => d3.max(s.values, v => v.price))])
    .nice()
    .range([height, 0]);

  const color = d3.scaleOrdinal()
    .domain(states)
    .range(d3.schemeTableau10);

  // Axes
  svg.append("g")
    .attr("transform", `translate(0, ${height})`)
    .call(d3.axisBottom(x).tickFormat(d3.format("d")));

  svg.append("g")
    .call(d3.axisLeft(y).ticks(6));

  // Line generator
  const line = d3.line()
    .defined(d => !isNaN(d.price))
    .x(d => x(d.year))
    .y(d => y(d.price));

  // Draw each state line
  svg.selectAll(".line")
    .data(stateData)
    .join("path")
    .attr("class", "line")
    .attr("fill", "none")
    .attr("stroke", d => color(d.name))
    .attr("stroke-width", 2)
    .attr("d", d => line(d.values));

  // Add labels at the end of lines
  svg.selectAll(".label")
    .data(stateData)
    .join("text")
    .datum(d => ({ name: d.name, value: d.values[d.values.length - 1] }))
    .attr("transform", d => `translate(${x(d.value.year) + 5},${y(d.value.price)})`)
    .attr("x", 5)
    .attr("dy", "0.3em")
    .style("font-size", "10px")
    .style("fill", d => color(d.name))
    .text(d => d.name.split(" ($")[0]); // shows just the state name

  // Title
  svg.append("text")
    .attr("x", width / 2)
    .attr("y", -10)
    .attr("text-anchor", "middle")
    .style("font-weight", "bold")
    .style("font-size", "13px")
    .text("Electricity Spot Prices (1998–2024)");

    // Add gridlines
    svg.append("g")
    .attr("class", "grid")
    .call(d3.axisLeft(y).tickSize(-width).tickFormat(""))
    .attr("stroke-opacity", 0.1);

    // X-axis label
    svg.append("text")
    .attr("x", width / 2)
    .attr("y", height + margin.bottom - 10)
    .attr("text-anchor", "middle")
    .style("font-size", "11px")
    .text("Year");

    // Y-axis label
    svg.append("text")
    .attr("transform", "rotate(-90)")
    .attr("x", -height / 2)
    .attr("y", -margin.left + 20)
    .attr("text-anchor", "middle")
    .style("font-size", "11px")
    .text("Price ($/MWh)");
});
