let monthIndex = 0;

const colors = [
  "var(--chrome)",
  "var(--safari)",
  "var(--firefox)",
  "var(--opera)",
  "var(--samsung-internet)",
  "var(--edge)",
  "var(--android)",
];

const svg = d3.select("svg");
svg.attr("width", 640).attr("height", 640);

const pieGroup = svg.append("g").attr("transform", "translate(320, 320)");

const monthLabel = d3.select("div.month");

const updateGraph = function () {
  const month = new Date(2016, 7 + monthIndex, 1);
  const monthFormat = d3.timeFormat("%B %Y");
  const formattedMonth = monthFormat(month);
  monthLabel.text(formattedMonth);

  const pieGenerator = d3.pie().sort(null);

  const arcData = pieGenerator(data[monthIndex]);

  const arcGenerator = d3.arc().innerRadius(200).outerRadius(300);
  // .cornerRadius(20); // it makes arc more interesting

  const paths = pieGroup.selectAll("path").data(arcData);

  paths
    .enter()
    .append("path")
    .attr("d", arcGenerator)
    .style("fill", (d, i) => {
      return colors[i];
    });

  paths.attr("d", arcGenerator);
};

let loop = null;

const startLoop = function () {
  monthIndex = 0;
  updateGraph();

  clearInterval(loop);
  loop = setInterval(() => {
    monthIndex = monthIndex + 1;

    if (monthIndex >= data.length) {
      clearInterval(loop);
    } else {
      updateGraph();
    }
  }, 1000);
};

startLoop();

document.querySelector("a.restart").addEventListener("click", function () {
  startLoop();
});
