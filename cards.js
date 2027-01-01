// Stick man card scenes: black line art only, picked at random, never by role.
(function(){
// man at hip x,y: arms from the neck, legs from the hip, mood: o shock, s sad, h happy
function M(x,y,a,b,c,d,m,r){ var face={o:'<circle cx="0" cy="-23" r="2"/>',s:'<path d="M-3-22q3-3 6 0"/>',h:'<path d="M-3-24q3 4 6 0"/>'}[m]||'<path d="M-3-23h6"/>';
  return '<g transform="translate('+x+' '+y+') rotate('+(r||0)+')"><circle cx="0" cy="-26" r="7"/><path d="M-2.5-28v.5M2.5-28v.5M0-19V0M0-16l'+a+'M0-16l'+b+'M0 0l'+c+'M0 0l'+d+'"/>'+face+'</g>'; }
function p(d){ return '<path d="'+d+'"/>'; }
function o(x,y,r){ return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>'; }
function t(x,y,s){ return '<text x="'+x+'" y="'+y+'" fill="#111" stroke="none" font-size="13" font-weight="900" font-family="sans-serif">'+s+'</text>'; }
var L='-7 9-2 10', R='7 9 2 10', DL='-9 7-1 9', DR='9 7 1 9', F=p('M8 86H292');
function st(x,a,b,m){ return M(x,66,a,b,L,R,m); }
var CEIL=p('M8 4H292');
var TOP=[
 CEIL+M(150,52,'-12-4-2-20','12-4 2-20',L,R,'s')+p('M120 14l8 4M180 14l-8 4'),
 p('M8 14H120M180 14H292M120 14l14-12 52 6')+M(150,48,'-16-2-6-6','16-2 6-6',L,R,'o'),
 CEIL+p('M150 4v30')+M(150,56,'0-16 0-12','12 2 6 8','-6 10 4 8','8 8-4 10','h'),
 CEIL+M(90,40,'-6-12 2-8','6-12-2-8',L,R)+M(210,40,'-6-12 2-8','12 4 6 8','-10 6 0 10',R,'o'),
 CEIL+M(140,58,'-10-2-4-10','14-8 8-10',L,R)+p('M158 40l14-34M168 6h10M166 12l-6-2M180 14l6-2'),
 p('M8 20H110M170 20H292')+o(140,20,30).replace('/>',' stroke-dasharray="4 5"/>')+M(140,44,'-18-6-6 2','18-6 6 2','0 0','0 0','h'),
 CEIL+p('M60 4l20 16-8 6 18 14')+M(112,60,'-14-6-10-6','8 8 8-2',L,R,'o')+t(160,40,'crack!'),
 p('M150 52V26')+o(150,16,11)+o(178,22,9)+o(126,24,8)+M(150,72,'0-18 0-10','14 0 6 8',L,R,'h'),
 CEIL+M(110,30,L,R,'-4-14-2-10','4-14 2-10','h',180)+M(200,56,'-10-6-8-10','10 6 4 8',L,R,'o'),
 CEIL+p('M60 4v18h30V4M75 22v14')+M(190,58,'-16-6-14-6','10 6 2 8',L,R)+t(92,54,'psst'),
 CEIL+p('M100 30h100M100 30l-8-26M200 30l8-26')+M(150,28,'-14 4-6 6','14 4 6 6','-14 6 0 14','14 6 0 14','s'),
 CEIL+M(150,50,'-14-10-4-14','14-10 4-14','-16 4-2 14','16 4 2 14','o')+t(182,30,'HELP!')
];
var BOT=[
 F+M(40,66,'16 0 12-2','16 6 12-4','-14 8-4 12','4 10-2 10','s',14)+p('M8 10v76')+t(70,40,'nngh'),
 F+p('M60 86L100 10M84 86L124 10M68 71h24M76 56h24M84 41h24M92 26h24')+M(98,50,'10-8 8-2','12 0 8-8','-8 8 2 10','6 6-4 10'),
 F+p('M110 86q40 14 80 0')+M(150,66,'10 4 12 4','12 0 12 6',L,R)+p('M172 70l20 18M188 92l10-8M70 86q16-26 32 0'),
 F+p('M140 86h60l-4-5-6 5-6-5-6 5')+M(112,66,'16 6 14 2','14 10 14 0',L,R,'h'),
 F+o(240,72,13)+p('M240 59q4-14 18-10M258 49l6-6M259 50l8 2M257 47l1-8')+M(70,66,'-10-4-2-10','10-4 2-10','-12 6-6 12','14 4 8 10','o',-12),
 F+p('M40 86l30-24 60 14M70 62v24')+o(130,72,6)+M(176,40,'-12-10-8-6','14-8 8-8','-14 4-8 8','-6 12-12 4','o',60),
 F+p('M20 60h90')+M(60,66,'14-4 12-2','14 2 12-8','-14 8-6 12','2 10-6 10','s',20)+M(150,66,'14-4 12-2','14 2 12-8','-14 8-6 12','2 10-6 10','s',20)+p('M165 46h120'),
 F+p('M190 86V20h70v66M190 20l20 12v54')+o(203,60,2)+M(140,66,'16 0 14-6',DL,L,R,'h')+p('M158 44h14M166 40v8'),
 F+M(80,66,'14-6 10-10',DL,L,R,'s')+p('M104 40q20-30 40 0t40 0M190 34l-6 6 9 2'),
 F+M(150,66,'-18-8-10-8','18-8 10-8','-20 6-2 14','20 6 2 14','o')+p('M104 30v56M196 30v56M92 44h8M92 56h8M200 44h8M200 56h8'),
 F+p('M30 86V56h44v30M30 56l22-16 22 16')+M(130,66,'-16-2-14 4',DR,L,R)+M(190,66,'-14 4-14-4',DR,L,R,'h'),
 F+p('M120 86V50h60v36M120 50l60 36M180 50l-60 36')+M(150,30,'-12-10-2-8','12-10 2-8','-12 2 2 10','12 2-2 10','h'),
 F+M(100,66,'12-8 14 2','14 0 14-2',L,R)+p('M126 58l20-20M140 34l14 14M160 30l6-8M164 40l10-2M152 24v-9'),
 F+o(90,40,14)+o(90,40,3)+p('M90 54l4 14')+M(110,66,'-10-6-6-6',DR,L,R,'h')+M(200,80,'-12-6-10 4','12-6 10 4','16-2 10 6','18 2 12 2','s',-90),
 F+p('M190 86V40M190 40l60 8-60 14')+M(110,66,'16-10 14-4','14-4 16-6','-12 8-6 12','12 8 4 12','o',-10)+p('M136 44l54-2'),
 F+M(80,66,'8-10 10-6','-12 0-8-6',L,R,'o')+M(210,66,'-8-10-10-6','12 0 8-6',L,R,'o')+p('M100 44h40M180 44h-20')+t(146,50,'?!')
];
var SHOCK=[
 F+M(150,60,'-14-6-4-12','14-6 4-12','-12 8-4 10','12 8 4 10','o')+p('M112 22l10 8M188 22l-10 8M150 6v10'),
 F+M(150,66,'8-2-6-9',DR,L,R,'s')+t(172,40,'oh no'),
 F+M(150,78,'-14-4-10 6','14-4 10 6','18 0 10 4','20 4 12 0','s',-86)+t(96,40,'*')+t(122,30,'*'),
 F+M(150,66,'-8 8 6 2','8 8-6 2',L,R)+t(170,34,'hmm...'),
 F+M(150,66,'-14-8 0-12',DR,'-12 8-8 12','12 8 8 12','h')+p('M108 30h20M104 44h18')+t(176,34,'aha!'),
 F+M(110,66,'16-2 14-2',DL,L,R,'o')+M(200,66,'-10-4-2-10','10-4 2-10',L,R,'o')+t(136,30,'YOU!'),
 F+M(150,74,'6 6 6-8','10 4 2-10','-16-4 0 14','16-4 0 14','s')+p('M134 30q-4 8 0 10M168 30q4 8 0 10'),
 F+M(150,66,'-16-2-6-10','16-2 6-10',L,R)+t(178,36,'who, me?'),
 F+p('M190 86V42h50v44')+M(215,60,'-12-2-4-8','12-2 4-8','0 0','0 0','o')+M(110,66,DL,'14-4 14 0',L,R),
 F+M(100,66,'-8 10 4 6','14-10 2-12',L,R,'h')+M(190,66,'-14-10-2-12','8 10-4 6',L,R,'h')+t(134,24,'ha ha')
];
function u(b){ return 'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 94" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+b+'</svg>')+'")'; }
var lists=[TOP,BOT,SHOCK].map(function(l){ return l.map(u); }), now;
function one(i){ var l=lists[i], n; do{ n=l[Math.floor(Math.random()*l.length)]; }while(now&&n===now[i]); return n; }
window.IW_ART={
  next:function(){ now=[one(0),one(1),one(2)]; },
  put:function(c){ if(!now) this.next(); c.setAttribute('data-art',''); ['--art-top','--art-bot','--art-react'].forEach(function(k,i){ c.style.setProperty(k,now[i]); }); }
};
var s=document.createElement('style'), at=' center top/min(100%,270px) auto no-repeat', ab=' center bottom/min(100%,270px) auto no-repeat';
s.textContent='.hold-card[data-art]{padding:96px 18px!important;flex-shrink:0!important;max-height:none!important}'+
 '.hold-card[data-art]::after{content:"";position:absolute;inset:14px 12px;z-index:0;pointer-events:none;background:var(--art-top)'+at+',var(--art-bot)'+ab+'}'+
 '.hold-card[data-art].revealed::after{background:var(--art-top)'+at+',var(--art-react)'+ab+'}';
document.head.appendChild(s);
})();
