(() => {
  const box = document.getElementById("usporedi"), data = window.serije;
  if (!box || !data) return;
  const rows = data.redci;
  const regions = ["Hrvatska", "Europodručje", "EU", "SAD"];
  const colors = ["#237abe", "#cf531c", "#12856e", "#9562b9"];
  const styles = ["none", "9 3", "2 4", "10 4 2 4"];
  const metrics = ["Realni BDP", "Realni BDP po zaposlenome", "Nominalna bruto plaća",
    "Godišnja inflacija", "Broj zaposlenih", "Cijene stanova prema plaći",
    "Dug opće države", "Dugoročna nominalna kamata", "Cijene stanova", "Realna bruto plaća",
    "Realni BDP po odrađenom satu", "Ukupno odrađeni sati"];
  const years = [...new Set(rows.map(r => r[0]))];
  const areas = [...new Set(rows.map(r => r[1]))];
  const num = n => n.toLocaleString("hr-HR", {maximumFractionDigits:2});
  function add(parent, tag, s) {
    const element = document.createElement(tag);
    if (s !== undefined) element.textContent = s;
    parent.append(element);
    return element;
  }
  function select(label, options, start) {
    const field = add(box,"label",label);
    const el = add(field,"select");
    options.forEach(x => add(el,"option",x));
    el.selectedIndex = start;
    el.addEventListener("change",draw);
    return el;
  }
  add(box,"strong","Usporedite četiri gospodarstva");
  const metric = select("Pokazatelj", metrics, 5);
  const year = select("Istaknuta godina", years, years.length-1);
  const chart = add(box,"div");
  const summary = add(box,"p");
  summary.setAttribute("aria-live","polite");
  const all = add(box,"details");
  add(all,"summary","Prikaži sve godine u tablici");
  const table = add(all,"table");
  add(box,"small","Podaci preuzeti " + data.datum);
  function draw() {
    const index = metric.selectedIndex + 2;
    const unit = index === 8 ? "% BDP-a" : [5,9].includes(index) ? "%" : "2015. = 100";
    const title = metric.value + " (" + unit + ")";
    const values = rows.map(r => r[index]);
    const step = Math.pow(10, Math.floor(Math.log10(Math.max(...values)-Math.min(...values))))/2;
    const tick = Math.ceil((Math.max(...values)-Math.min(...values))/(4*step))*step;
    const min = Math.floor(Math.min(...values)/tick)*tick, max = Math.ceil(Math.max(...values)/tick)*tick;
    const xs = y => 57 + (y-years[0])*522/(years.length-1);
    const ys = v => 245 - 208*(v-min)/(max-min);
    function svg(tag, attrs, s) {
      const el = document.createElementNS("http://www.w3.org/2000/svg",tag);
      Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));
      if (s !== undefined) el.textContent = s;
      frame.append(el);
    }
    chart.replaceChildren();
    add(chart,"div",title);
    const frame = document.createElementNS("http://www.w3.org/2000/svg","svg");
    frame.setAttribute("viewBox","0 0 612 351");
    frame.setAttribute("role","img");
    frame.setAttribute("aria-label",title + ". Vrijednosti su dostupne u tablici ispod grafikona.");
    chart.append(frame);
    for(let i=min; i<=max+tick/10; i+=tick) {
      svg("line",{x1:57,x2:579,y1:ys(i),y2:ys(i),stroke:"currentColor",opacity:i === 0 ? .65 : .16});
      svg("text",{x:47,y:ys(i)+6,"text-anchor":"end"},num(i));
    }
    years.forEach((y,i)=>{
      if ((i%2===0 && i!==years.length-2) || i===years.length-1)
        svg("text",{x:xs(y),y:272,"text-anchor":"middle"},y);
    });
    const px = xs(Number(year.value));
    svg("line",{x1:px,x2:px,y1:28,y2:249,stroke:"currentColor","stroke-dasharray":"3 4"});
    const line = [];
    areas.forEach((id,i)=>{
      const region = rows.filter(r=>r[1]===id);
      const points = region.map(r=>xs(r[0])+","+ys(r[index])).join(" ");
      const y = region[year.selectedIndex][index];
      const stroke = {stroke:colors[i],"stroke-dasharray":styles[i],"stroke-width":3.5,fill:"none"};
      svg("polyline",{...stroke,points});
      svg("circle",{cx:px,cy:ys(y),r:5,fill:colors[i]});
      const a = i%2*270+57, b = 303 + Math.floor(i/2)*33;
      svg("line",{x1:a,x2:a+43,y1:b-6,y2:b-6,...stroke});
      svg("text",{x:a+54,y:b},regions[i]);
      line.push(regions[i]+" "+num(y));
    });
    summary.textContent = "Za "+ year.value + ". godinu • " + line.join(" · ");
    table.replaceChildren();
    add(table,"caption",title);
    const head = add(add(table,"thead"),"tr");
    ["God.","HR","EA21","EU","SAD"].forEach((t,i)=>{
      const th=add(head,"th",t);
      th.scope="col";
      th.setAttribute("aria-label",["Godina",...regions][i]);
    });
    const body = add(table,"tbody");
    years.forEach(y=>{
      const tr = add(body,"tr");
      add(tr,"th",y).scope="row";
      rows.filter(r=>r[0]===y).forEach(r=>add(tr,"td",num(r[index])));
    });
  }
  draw();
})();
