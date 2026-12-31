/* Standalone mechanic; not yet wired into LVLO controls or persistence. */
export const bubbleStats=Object.freeze({durationMs:3000,cooldownMs:20000,focusPerSecond:5,radiusMeters:2,maxRank:20,maxEnchant:20,reductionPerRank:.03,magicPerEnchant:.05,icon:"skill-bubble.svg"});
export function createBubble({rank=1,enchant=0,now=()=>performance.now(),onFocus,onExplosion}={}){
rank=Math.max(1,Math.min(20,Math.floor(rank)||1));enchant=Math.max(0,Math.min(20,Math.floor(enchant)||0));
let start=null,ready=0,credited=0;
const active=()=>start!==null;
return {get active(){return active()},get readyAt(){return ready},get master(){return rank===20&&enchant===20},get color(){return rank===20&&enchant===20?"gold":enchant?"violet":"white"},canAttack(){return !active()},incomingDamage(damage){return active()?damage*(1-rank*.03):damage},activate(){const t=now();if(active()||t<ready)return false;start=t;ready=t+20000;credited=0;return true},tick(){if(!active())return;const elapsed=Math.max(0,Math.min(3000,now()-start));const total=elapsed*.005;const delta=total-credited;credited=total;if(delta>0)onFocus?.(delta);if(elapsed>=3000){start=null;onExplosion?.({radiusMeters:2,knockback:true,magicMultiplier:enchant*.05});}},cancel(){start=null;}};
}
