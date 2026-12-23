const products = [
  {zh:"工业零部件", en:"Industrial components", image:"component.svg", detail:"型号、材质与尺寸待填写。", english:"Model, material and dimensions to be supplied."},
  {zh:"家居用品", en:"Home essentials", image:"homeware.svg", detail:"款式、用途与包装待填写。", english:"Styles, applications and packaging to be supplied."},
  {zh:"包装材料", en:"Packaging materials", image:"packaging.svg", detail:"结构、规格与起订量待填写。", english:"Construction, sizes and minimum quantities to be supplied."}
];
let english = false;
const byId = id => document.getElementById(id);
const labels = [...document.querySelectorAll("[data-en]")].map(el => [el,el.textContent]);
function render(){
  document.documentElement.lang = english ? "en" : "zh-CN";
  document.title = english ? "Trade Studio · Sample" : "国际贸易展示厅 · 示例";
  labels.forEach(([el,zh]) => el.textContent = english ? el.dataset.en : zh);
  byId("lang").textContent = english ? "EN / 中" : "中 / EN";
  byId("lang").setAttribute("aria-label",english ? "切换为中文" : "Switch to English");
  byId("catalog").replaceChildren(...products.map(p => {
    const card=document.createElement("article");
    card.className="card";
    const img=document.createElement("img");
    img.src=p.image; img.alt=english ? "Sample illustration" : "示例配图";
    const box=document.createElement("div");
    for(const [tag,value] of [["small",english?"Sample":"示例"],["h3",english?p.en:p.zh],["p",english?p.english:p.detail]]){
      const el=document.createElement(tag); el.textContent=value; box.append(el);
    }
    card.append(img,box); return card;
  }));
  if(byId("preview").textContent) showPreview();
}
function showPreview(){
  byId("preview").textContent=(english?"Local preview · Unsent":"本地预览 · 未发送")+"\n"+byId("who").value+"\n"+byId("need").value;
}
byId("lang").onclick=()=>{english=!english;render()};
byId("form").onsubmit=e=>{e.preventDefault();showPreview()};
byId("form").oninput=()=>byId("preview").textContent="";
render();

// Draw a stylized dot globe and trade routes locally.
const ctx=byId("world").getContext("2d");
ctx.translate(455,375);
const R=241, rad=Math.PI/180;
function project(lon,lat){
  const a=(lon-55)*rad,b=lat*rad,t=18*rad;
  return [R*Math.cos(b)*Math.sin(a),R*(Math.cos(b)*Math.cos(a)*Math.sin(t)-Math.sin(b)*Math.cos(t)),Math.sin(b)*Math.sin(t)+Math.cos(b)*Math.cos(a)*Math.cos(t)];
}
const land=[
[[-17,37],[10,37],[33,31],[52,11],[43,-11],[32,-34],[18,-35],[9,-6],[-10,6],[-18,18]],
[[-10,36],[-10,44],[3,50],[-6,57],[12,56],[18,71],[38,68],[52,72],[100,77],[165,66],[179,53],[143,43],[123,37],[120,23],[108,20],[105,9],[95,17],[88,22],[78,7],[69,23],[57,26],[53,16],[44,13],[34,31],[21,40]],
[[112,-21],[124,-14],[139,-12],[154,-27],[148,-39],[116,-34]],[[46,-13],[50,-15],[46,-26],[43,-23]],[[96,5],[106,-4],[118,-8],[112,-9],[99,-3]],[[130,32],[141,45],[144,43],[137,33]]];
function inside(x,y,poly){let ok=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [a,b]=poly[i],[c,d]=poly[j];if((b>y)!=(d>y)&&x<(c-a)*(y-b)/(d-b)+a)ok=!ok}return ok}
ctx.fillStyle="#124443";ctx.strokeStyle="#6b9a85";ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(0,0,R,0,2*Math.PI);ctx.fill();ctx.stroke();
for(let lat=-86;lat<88;lat+=2)for(let lon=-180;lon<180;lon+=2/Math.cos(lat*rad)){
 const [x,y,z]=project(lon,lat);if(z<=0)continue;
 const solid=land.some(p=>inside(lon,lat,p));ctx.fillStyle=solid?"#a8caa0":"#477267";ctx.beginPath();ctx.arc(x,y,solid?2.1:0.9,0,7);ctx.fill();
}
ctx.strokeStyle="#a4cf8b88";ctx.beginPath();ctx.ellipse(0,0,330,105,-.36,0,7);ctx.stroke();
const origin=project(116,30);
for(const [lon,lat] of [[4,49],[55,25],[28,-25],[102,3]]){
 const end=project(lon,lat);ctx.strokeStyle="#baf18d";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(...origin.slice(0,2));ctx.quadraticCurveTo((origin[0]+end[0])/2,Math.min(origin[1],end[1])-115,end[0],end[1]);ctx.stroke();
 for(const point of [origin,end]){ctx.fillStyle="#d6ff9d";ctx.beginPath();ctx.arc(point[0],point[1],5,0,7);ctx.fill()}
}
