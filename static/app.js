const symbols = [
  {
    symbol: "RELIANCE", name: "Reliance Industries", sector: "Energy", side: "bullish",
    price: 1284.5, change: 1.82, strength: 4, buyShare: 64, volume: "2.8M",
    vwap: 1278.2, poc: 1280.1, delta: "+184K", zone: [1268, 1276], distance: "0.66%",
    candles: [[1267, 1271, 1264, 1269], [1269, 1273, 1267, 1271], [1271, 1275, 1269, 1274], [1274, 1276, 1270, 1272], [1272, 1280, 1271, 1278], [1278, 1287, 1276, 1284]]
  },
  {
    symbol: "HDFCBANK", name: "HDFC Bank", sector: "Banking", side: "bullish",
    price: 1712.3, change: 0.94, strength: 3, buyShare: 59, volume: "2.1M",
    vwap: 1707.1, poc: 1709.4, delta: "+92K", zone: [1695, 1702], distance: "0.60%",
    candles: [[1697, 1701, 1694, 1699], [1699, 1703, 1697, 1702], [1702, 1705, 1699, 1701], [1701, 1708, 1700, 1706], [1706, 1710, 1703, 1707], [1707, 1716, 1705, 1712]]
  },
  {
    symbol: "SBIN", name: "State Bank of India", sector: "Banking", side: "bullish",
    price: 812.4, change: 1.26, strength: 3, buyShare: 57, volume: "1.7M",
    vwap: 808.6, poc: 809.3, delta: "+68K", zone: [802, 806], distance: "0.79%",
    candles: [[801, 804, 799, 803], [803, 806, 801, 802], [802, 807, 801, 805], [805, 808, 803, 807], [807, 810, 805, 808], [808, 814, 807, 812]]
  },
  {
    symbol: "INFY", name: "Infosys", sector: "IT", side: "bearish",
    price: 1482.6, change: -1.35, strength: 4, buyShare: 38, volume: "2.4M",
    vwap: 1494.2, poc: 1490.5, delta: "-156K", zone: [1502, 1510], distance: "1.31%",
    candles: [[1511, 1515, 1508, 1510], [1510, 1512, 1504, 1506], [1506, 1509, 1500, 1502], [1502, 1505, 1494, 1497], [1497, 1500, 1488, 1491], [1491, 1494, 1479, 1483]]
  },
  {
    symbol: "TATAMOTORS", name: "Tata Motors", sector: "Automotive", side: "bearish",
    price: 743.8, change: -0.88, strength: 3, buyShare: 43, volume: "1.9M",
    vwap: 749.5, poc: 747.2, delta: "-74K", zone: [756, 761], distance: "1.64%",
    candles: [[761, 764, 758, 760], [760, 762, 755, 757], [757, 759, 752, 754], [754, 757, 750, 752], [752, 754, 746, 748], [748, 750, 741, 744]]
  },
  {
    symbol: "AXISBANK", name: "Axis Bank", sector: "Banking", side: "bearish",
    price: 1125.4, change: -0.52, strength: 2, buyShare: 46, volume: "1.3M",
    vwap: 1129.8, poc: 1128.1, delta: "-31K", zone: [1136, 1141], distance: "0.94%",
    candles: [[1141, 1144, 1138, 1140], [1140, 1143, 1136, 1138], [1138, 1140, 1134, 1137], [1137, 1140, 1132, 1135], [1135, 1138, 1129, 1131], [1131, 1134, 1122, 1125]]
  }
];

const funnelSteps = [
  { title: "Price vs VWAP", detail: "Above is bullish · below is bearish", bull: 9, bear: 7 },
  { title: "Session point of control", detail: "Compared with busiest traded price", bull: 7, bear: 6 },
  { title: "Estimated buying share", detail: "Buy volume estimated from candles", bull: 6, bear: 5 },
  { title: "Volume delta", detail: "Estimated buying minus selling", bull: 5, bear: 4 }
];

const formatPrice = value => new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
}).format(value);

function renderFunnel() {
  const maxTotal = Math.max(...funnelSteps.map(step => step.bull + step.bear));
  document.querySelector("#funnel-list").innerHTML = funnelSteps.map((step, index) => {
    const total = step.bull + step.bear;
    const bullWidth = (step.bull / maxTotal) * 100;
    const bearWidth = (step.bear / maxTotal) * 100;
    return `
      <div class="funnel-row">
        <div class="funnel-label"><strong>${index + 1}. ${step.title}</strong><small>${step.detail}</small></div>
        <div class="funnel-track" aria-label="${step.bull} bullish, ${step.bear} bearish examples">
          <span class="funnel-bull" style="width:${bullWidth}%"></span>
          <span class="funnel-bear" style="width:${bearWidth}%"></span>
        </div>
        <div class="funnel-counts"><span class="text-green">${step.bull}</span><span class="text-red">${step.bear}</span></div>
      </div>`;
  }).join("");
}

function renderLeaders(side, targetId) {
  const leaders = symbols.filter(stock => stock.side === side).slice(0, 3);
  document.querySelector(targetId).innerHTML = leaders.map(stock => `
    <div class="leader-row">
      <div class="leader-stock">
        <span class="ticker-mark">${stock.symbol.slice(0, 2)}</span>
        <span><strong>${stock.symbol}</strong><small>${stock.name}</small></span>
      </div>
      <span class="leader-volume">${stock.volume} vol.</span>
      <span class="leader-share ${side === "bullish" ? "text-green" : "text-red"}">${stock.buyShare}% ${side === "bullish" ? "buy" : "sell"}</span>
    </div>`).join("");
}

function svgElement(name, attributes = {}) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", name);
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
  return element;
}

function drawChart(svg, stock) {
  const width = 360;
  const height = 103;
  const values = stock.candles.flatMap(candle => [candle[1], candle[2], candle[3]]);
  const low = Math.min(...values, stock.zone[0]);
  const high = Math.max(...values, stock.zone[1]);
  const padding = (high - low) * 0.12 || 1;
  const min = low - padding;
  const max = high + padding;
  const y = value => 8 + ((max - value) / (max - min)) * (height - 16);
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", `${stock.symbol} illustrative candlestick chart with order block zone`);

  [0.25, 0.5, 0.75].forEach(position => {
    const line = svgElement("line", {
      x1: 0, x2: width, y1: 8 + position * (height - 16), y2: 8 + position * (height - 16),
      stroke: "#edf0f5", "stroke-width": 1
    });
    svg.appendChild(line);
  });

  const zoneTop = y(stock.zone[1]);
  const zoneBottom = y(stock.zone[0]);
  svg.appendChild(svgElement("rect", {
    x: 0, y: zoneTop, width, height: Math.max(2, zoneBottom - zoneTop),
    fill: stock.side === "bullish" ? "#dff2e8" : "#fce8e9",
    opacity: 0.8
  }));
  svg.appendChild(svgElement("line", {
    x1: 0, x2: width, y1: y(stock.price), y2: y(stock.price),
    stroke: stock.side === "bullish" ? "#238964" : "#cb5c66",
    "stroke-width": 1,
    "stroke-dasharray": "4 4"
  }));

  stock.candles.forEach((candle, index) => {
    const [open, highValue, lowValue, close] = candle;
    const rising = close >= open;
    const color = rising ? "#27a178" : "#d96d75";
    const center = 31 + index * 56;
    svg.appendChild(svgElement("line", {
      x1: center, x2: center, y1: y(highValue), y2: y(lowValue),
      stroke: color, "stroke-width": 1.5
    }));
    svg.appendChild(svgElement("rect", {
      x: center - 7,
      y: Math.min(y(open), y(close)),
      width: 14,
      height: Math.max(2, Math.abs(y(open) - y(close))),
      rx: 1,
      fill: color
    }));
  });
}

function renderCards() {
  const grid = document.querySelector("#stock-grid");
  grid.innerHTML = symbols.map(stock => `
    <article class="stock-card" data-symbol="${stock.symbol}" data-side="${stock.side}" data-demo-price="${stock.price}" data-demo-change="${stock.change}">
      <div class="stock-card-head">
        <span class="stock-avatar">${stock.symbol.slice(0, 2)}</span>
        <span class="stock-title"><strong>${stock.symbol}</strong><small>${stock.name} · ${stock.sector}</small></span>
        <span class="direction-pill ${stock.side}">${stock.side.toUpperCase()}</span>
      </div>
      <div class="stock-price-row">
        <span class="stock-price">${formatPrice(stock.price)}</span>
        <span class="stock-change ${stock.side}">${stock.change > 0 ? "+" : ""}${stock.change.toFixed(2)}%</span>
      </div>
      <div class="price-caption">Illustrative last price · sample session</div>
      <div class="chart-wrap"><svg class="stock-chart"></svg></div>
      <div class="zone-key"><span class="zone-swatch"></span> Order block zone · illustrative</div>
      <div class="stock-levels">
        <div class="level-box"><span>VWAP</span><strong>${formatPrice(stock.vwap)}</strong></div>
        <div class="level-box"><span>Session POC</span><strong>${formatPrice(stock.poc)}</strong></div>
        <div class="level-box zone-level"><span>Block zone</span><strong>${formatPrice(stock.zone[0])} – ${formatPrice(stock.zone[1])}</strong></div>
        <div class="level-box"><span>Est. volume delta</span><strong class="${stock.side === "bullish" ? "text-green" : "text-red"}">${stock.delta}</strong></div>
      </div>
      <div class="stock-card-foot">
        <span class="alignment ${stock.strength < 3 ? "partial" : ""}"><i class="alignment-dot"></i>${stock.strength}/4 checks align</span>
        <span class="distance">${stock.distance} from zone</span>
      </div>
    </article>`).join("");
  grid.querySelectorAll(".stock-chart").forEach((chart, index) => drawChart(chart, symbols[index]));
}

let selectedFilter = "all";
function filterCards() {
  const query = document.querySelector("#symbol-search").value.trim().toLowerCase();
  const cards = [...document.querySelectorAll(".stock-card")];
  let visible = 0;
  cards.forEach(card => {
    const matchesText = card.dataset.symbol.toLowerCase().includes(query);
    const matchesSide = selectedFilter === "all" || card.dataset.side === selectedFilter;
    card.hidden = !(matchesText && matchesSide);
    if (!card.hidden) visible += 1;
  });
  document.querySelector("#results-label").textContent = `Showing ${visible} of ${symbols.length} examples`;
  document.querySelector("#no-results").hidden = visible > 0;
}

renderFunnel();
renderLeaders("bullish", "#bull-leaders");
renderLeaders("bearish", "#bear-leaders");
renderCards();

document.querySelector("#symbol-search").addEventListener("input", filterCards);
document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    selectedFilter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach(filter => {
      const selected = filter === button;
      filter.classList.toggle("selected", selected);
      filter.setAttribute("aria-pressed", String(selected));
    });
    filterCards();
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    document.querySelector("#symbol-search").focus();
  }
});

const brokerDialog = document.querySelector("#broker-dialog");
document.querySelector("#broker-open").addEventListener("click", () => brokerDialog.showModal());
document.querySelector("#broker-close").addEventListener("click", () => brokerDialog.close());
brokerDialog.addEventListener("click", event => {
  if (event.target === brokerDialog) brokerDialog.close();
});
