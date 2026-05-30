
function calc(){
let u=parseInt(document.getElementById('users').value||0);
let l=parseInt(document.getElementById('locations').value||0);
let d=parseInt(document.getElementById('docs').value||0);
let score=Math.min(100, d + Math.max(20,60-l*3));
let price=75000 + (u*150) + (l*10000);
document.getElementById('out').innerHTML=
'<h3>Governance Score: '+score+'/100</h3><h3>Estimated Project Value: ₹'+price.toLocaleString()+'</h3>';
}
