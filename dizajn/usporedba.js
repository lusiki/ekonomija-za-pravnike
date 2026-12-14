(() => {
  const box = document.getElementById("usporedi"), data = window.serije;
  if (!box || !data) return;
  const rows = data.redci;
  const regions = ["Hrvatska", "Europodručje", "EU", "SAD"];
  const colors = ["var(--v-plava)", "var(--v-crvena)", "var(--v-zelena)", "var(--v-oker)"];
  const styles = ["none", "9 3", "2 4", "10 4 2 4"];
  const metrics = ["Realni BDP", "Realni BDP po zaposlenome", "Nominalna bruto plaća",
    "Godišnja inflacija", "Broj zaposlenih", "Cijene stanova prema plaći",
    "Dug opće države", "Dugoročna nominalna kamata", "Cijene stanova", "Realna bruto plaća",
    "Realni BDP po odrađenom satu", "Ukupno odrađeni sati"];
  const years = [...new Set(rows.map(r => r[0]))];
  const areas = [...new Set(rows.map(r => r[1]))];
  const num = (n,d=2) => n.toLocaleString("hr-HR", {maximumFractionDigits:d});
  function add(parent, tag, s) {
    const element = document.createElement(tag);
    if (s !== undefined) element.textContent = s;
    parent.append(element);
    return element;
  }
  function select(label, options, start) {
    const field = add(controls,"label",label);
    const el = add(field,"select");
    options.forEach(x => add(el,"option",x));
    el.selectedIndex = start;
    el.addEventListener("change",draw);
    return el;
  }
  box.classList.add("vjezba");
  add(box,"div","Isprobajte sami").className="vjezba-oznaka";
  add(box,"div","Usporedite četiri gospodarstva").className="vjezba-naslov";
  add(box,"div","Odaberite pokazatelj pa istaknite godinu u izborniku ili na grafikonu.").className="vjezba-pitanje";
  const controls = add(box,"div");
  controls.className = "odabir";
  const metric = select("Pokazatelj", metrics, 5);
  const year = select("Istaknuta godina", years, years.length-1);
  const title = add(box,"div");
  title.className="mjerilo";
  const chart = add(box,"div");
  const summary = add(box,"p");
  summary.setAttribute("aria-live","polite");
  summary.setAttribute("aria-atomic","true");
  const all = add(box,"details");
  add(all,"summary","Prikaži sve godine u tablici");
  const table = add(all,"table");
  add(box,"small","Podaci preuzeti " + data.datum);
  const series = areas.map(area=>rows.filter(r=>r[1]===area));
  const short = ["HR","EA21","EU","SAD"];
  function draw() {
    const index = metric.selectedIndex + 2;
    const unit = index === 8 ? "% BDP-a" : [5,9].includes(index) ? "%" : "2015. = 100";
    title.textContent = metric.value + " (" + unit + ")";
    const values = rows.map(r => r[index]);
    const step = Math.pow(10, Math.floor(Math.log10(Math.max(...values)-Math.min(...values))))/2;
    const tick = Math.ceil((Math.max(...values)-Math.min(...values))/(4*step))*step;
    const min = Math.floor(Math.min(...values)/tick)*tick, max = Math.ceil(Math.max(...values)/tick)*tick;
    const w=Math.min(750,Math.max(318,chart.clientWidth)), small=w<510;
    const left=small?36:45, right=w-(small?56:120), top=16, base=small?212:256;
    const xs = i => left + i*(right-left)/(years.length-1);
    const ys = v => base - (base-top)*(v-min)/(max-min);
    function svg(tag, attrs, s) {
      const el = document.createElementNS("http://www.w3.org/2000/svg",tag);
      Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));
      if (s !== undefined) el.textContent = s;
      frame.append(el);
    }
    const frame = document.createElementNS("http://www.w3.org/2000/svg","svg");
    frame.setAttribute("viewBox","0 0 "+w+" "+(base+33));
    frame.setAttribute("role","img");
    frame.setAttribute("aria-label",title.textContent + ". Vrijednosti su dostupne u tablici ispod grafikona.");
    chart.replaceChildren(frame);
    frame.addEventListener("click",event=>{
      const rect=frame.getBoundingClientRect();
      const x=(event.clientX-rect.left)*w/rect.width;
      const i=Math.round((x-left)*(years.length-1)/(right-left));
      if (i>=0 && i<years.length && i!==year.selectedIndex) {
        year.selectedIndex=i;
        draw();
      }
    });
    for(let i=min; i<=max+tick/10; i+=tick) {
      svg("line",{x1:left,x2:right,y1:ys(i),y2:ys(i),stroke:i===0?"var(--m-mute)":"var(--m-rule)"});
      svg("text",{class:"os",x:left-7,y:ys(i)+4,"text-anchor":"end"},num(i));
    }
    years.forEach((y,i)=>{
      if(i%(small?5:2)===0 || i===years.length-1) {
        svg("text",{class:"os",x:xs(i),y:base+24,"text-anchor":"middle"},y);
      }
    });
    const px=xs(year.selectedIndex);
    svg("line",{x1:px,x2:px,y1:top-5,y2:base+4,stroke:"var(--m-mute)","stroke-dasharray":"3 4"});
    summary.replaceChildren();
    add(summary,"span","Godina "+year.value+".  ·  "+unit);
    const labels = [];
    series.forEach((region,i)=>{
      const points = region.map((r,j)=>xs(j)+","+ys(r[index])).join(" ");
      const y = region[year.selectedIndex][index];
      svg("polyline",{stroke:colors[i],"stroke-dasharray":styles[i],"stroke-width":small?2:2.5,fill:"none",points});
      labels.push({i,y:ys(region[region.length-1][index])});
      const area=add(summary,"span",regions[i]);
      area.style.color=colors[i];
      add(area,"span",num(y));
    });
    series.forEach((region,i)=>{
      svg("circle",{cx:px,cy:ys(region[year.selectedIndex][index]),r:4.5,fill:colors[i],stroke:"var(--m-paper)","stroke-width":1.5});
    });
    // Razmaknite završne oznake zadržavajući poredak i obje granice prikaza.
    labels.sort((a,b)=>a.y-b.y);
    labels.forEach((l,k)=>{l.pos=k?Math.max(l.y,labels[k-1].pos+20):l.y;});
    for(let k=labels.length-1;k>=0;k--){
      const l=labels[k];
      l.pos=Math.min(l.pos,k===labels.length-1?base:labels[k+1].pos-20);
      const x=right+(small?16:21);
      svg("path",{d:"M"+(right+3)+" "+l.y+"L"+(x-3)+" "+l.pos,stroke:colors[l.i],fill:"none"});
      svg("text",{class:"oznaka",x,y:l.pos+5,fill:colors[l.i]},small?short[l.i]:regions[l.i]);
    }
    table.replaceChildren();
    add(table,"caption",title.textContent);
    const head = add(add(table,"thead"),"tr");
    ["God.",...short].forEach((t,i)=>{
      const th=add(head,"th",t);
      th.scope="col";
      th.setAttribute("aria-label",["Godina",...regions][i]);
    });
    const body = add(table,"tbody");
    years.forEach((y,i)=>{
      const tr = add(body,"tr");
      if (i===year.selectedIndex) tr.setAttribute("aria-current","true");
      add(tr,"th",y).scope="row";
      series.forEach(region=>add(tr,"td",num(region[i][index],3)));
    });
  }
  draw();
  let width = chart.clientWidth;
  new ResizeObserver(()=>{
    if(chart.clientWidth===width) return;
    width=chart.clientWidth;
    draw();
  }).observe(chart);
})();
