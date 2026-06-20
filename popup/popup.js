import ScorePlugin from "../src/plugins/score.plugin.js";

document.getElementById("load")
.addEventListener("click",async()=>{

const plugin=new ScorePlugin();
const matches=await plugin.obtenerPartidos();

let html="";

matches.forEach(m=>{
html+=`
<div class='card'>
<b>${m.homeTeam.name}</b>
vs
<b>${m.awayTeam.name}</b>
</div>
`;
});

document.getElementById("matches").innerHTML=html;

});