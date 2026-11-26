(function(){
  const d=window.DENMARK_DATA;
  if(!d || !window.Chart) return;
  Chart.defaults.font.family="'DM Sans', sans-serif";
  Chart.defaults.color="#788395";
  Chart.defaults.plugins.legend.labels.usePointStyle=true;
  const grid={color:"rgba(25,42,67,.07)",drawBorder:false};
  const fiscal=document.getElementById("fiscalChart");
  if(fiscal) new Chart(fiscal,{type:"line",data:{labels:d.years,datasets:[
    {label:"Державний борг (% ВВП)",data:d.debt,borderColor:"#b99a63",backgroundColor:"rgba(185,154,99,.12)",borderWidth:2.5,tension:.35,fill:true,pointRadius:3,yAxisID:"y"},
    {label:"Безробіття (%)",data:d.unemployment,borderColor:"#284d72",backgroundColor:"transparent",borderWidth:2.5,tension:.35,pointRadius:3,yAxisID:"y1"}
  ]},options:{responsive:true,maintainAspectRatio:false,interaction:{mode:"index",intersect:false},plugins:{legend:{position:"bottom",labels:{boxWidth:8,padding:18}},tooltip:{backgroundColor:"#101d33",padding:12}},scales:{x:{grid:{display:false}},y:{beginAtZero:true,grid,title:{display:true,text:"Борг, % ВВП"}},y1:{position:"right",beginAtZero:true,grid:{display:false},title:{display:true,text:"Безробіття, %"}}}}});
  const energy=document.getElementById("energyChart");
  if(energy) new Chart(energy,{type:"bar",data:{labels:d.years.slice(0,5),datasets:[{label:"Частка ВДЕ, %",data:d.renewables.slice(0,5),backgroundColor:["#d8c59e","#cdb27c","#c4a66f","#b99a63","#9e8150"],borderRadius:4,maxBarThickness:34}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{backgroundColor:"#101d33",padding:10}},scales:{x:{grid:{display:false}},y:{beginAtZero:true,max:60,grid,title:{display:true,text:"% кінцевого енергоспоживання"}}}}});
  const gdp=document.getElementById("gdpChart");
  if(gdp) new Chart(gdp,{type:"line",data:{labels:d.years,datasets:[{label:"Реальне зростання ВВП, %",data:d.gdpGrowth,borderColor:"#2d7862",backgroundColor:"rgba(45,120,98,.10)",borderWidth:2.5,tension:.3,fill:true,pointRadius:3,spanGaps:false}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{backgroundColor:"#101d33",padding:10}},scales:{x:{grid:{display:false}},y:{grid,title:{display:true,text:"% до попереднього року"}}}}});
})();