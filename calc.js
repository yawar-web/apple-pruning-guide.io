// Pure maths. The app stores no product doses: every dose is typed by the user from the label.
function calcMix(water,dose,per,tank){if(![water,dose,per,tank].every(Number.isFinite)||water<=0||dose<=0||tank<=0)return null;
 const tanks=Math.ceil(water/tank-1e-9),rate=dose/per;return{total:rate*water,tanks,full:rate*Math.min(tank,water),last:rate*(water-tank*(tanks-1))}}
if(typeof module!='undefined')module.exports=calcMix;
