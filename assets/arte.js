/* Ilustraciones y lente de Honduras Eyes. Todo es dibujo propio, sin fotos de terceros. */
const LUZ={
 dia:{a:'#8fd0ef',b:'#c3e8f5',c:'#eef8f4',sol:'#fff3b0',lejos:'#7fb3b8',medio:'#3f8f6b',cerca:'#1f6b45',agua:'#25a9b8',agua2:'#7fdcd8',arena:'#f6e2b3',muro:'#fffaf0',techo:'#c8502b',vid:'#2f6f9c',osc:'#173c52'},
 tarde:{a:'#f4795b',b:'#fba968',c:'#ffd98a',sol:'#fff2c2',lejos:'#b56576',medio:'#6d5078',cerca:'#33395f',agua:'#c65f6c',agua2:'#ffc58a',arena:'#e8b98a',muro:'#ffe6c7',techo:'#9c3328',vid:'#ffd766',osc:'#2a2747'},
 noche:{a:'#142a5c',b:'#1f4380',c:'#35659c',sol:'#f7f3d6',lejos:'#23497a',medio:'#17375f',cerca:'#0d2342',agua:'#1b5a86',agua2:'#6fb6cf',arena:'#6f7f98',muro:'#8fa6c6',techo:'#5a3550',vid:'#ffd75e',osc:'#0a1a33'}};
function escena(tipo,luz){
 const P=LUZ[luz]||LUZ.dia,r=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`,p=(d,f)=>`<path d="${d}" fill="${f}"/>`,c=(x,y,q,f)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`;
 const cielo=(h=240)=>r(0,0,320,h,P.a)+p('M0 62Q80 40 160 60T320 52V240H0Z',P.b)+p('M0 104Q90 84 170 102T320 94V240H0Z',P.c)+`<g class="nubes" fill="#fff" opacity="${luz=='noche'?.18:.75}"><path d="M30 44a7 7 0 0 1 7-7h6a11 11 0 0 1 21-2 8 8 0 0 1 12 2h4a5 5 0 0 1 0 10H37a7 7 0 0 1-7-3Z"/><path d="M184 30a5 5 0 0 1 5-5h5a8 8 0 0 1 15-1 6 6 0 0 1 9 1h3a4 4 0 0 1 0 8h-32a5 5 0 0 1-5-3Z"/></g>`;
 const montes=y=>p(`M0 ${y}L42 ${y-46}L78 ${y-20}L128 ${y-72}L176 ${y-24}L214 ${y-52}L262 ${y-18}L320 ${y-58}V240H0Z`,P.lejos);
 const lomas=y=>p(`M0 ${y}Q50 ${y-34} 110 ${y-10}T220 ${y-16}T320 ${y-26}V240H0Z`,P.medio);
 const palma=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 0Q3-40 12-78L17-77Q10-38 5 0Z" fill="${P.osc}"/>${[-160,-125,-80,-35,0,25].map(a=>`<path transform="translate(14 -78) rotate(${a})" d="M0 0Q20-16 46 4Q22-3 0 5Z" fill="${P.cerca}"/>`).join('')}</g>`;
 const pino=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${r(-2,-10,4,12,P.osc)}<path d="M0-66L15-34H8L20-8H-20L-8-34H-15Z" fill="${P.cerca}"/></g>`;
 const vent=(x,y,cs,fs,w,h,gx,gy,f=P.vid)=>{let o='';for(let i=0;i<cs;i++)for(let j=0;j<fs;j++)o+=r(x+i*gx,y+j*gy,w,h,(i*3+j*5)%7==0?P.agua2:f);return o};
 const casa=(x,y,w,h)=>r(x,y-h,w,h,P.muro)+p(`M${x-7} ${y-h}L${x+w/2} ${y-h-w*.38}L${x+w+7} ${y-h}Z`,P.techo)+r(x+w*.4,y-h*.55,w*.2,h*.55,P.osc)+r(x+w*.1,y-h*.65,w*.2,h*.3,P.vid)+r(x+w*.7,y-h*.65,w*.2,h*.3,P.vid);
 const T={
 playa:()=>cielo()+c(232,72,24,P.sol)+p('M0 128L60 104L120 122L176 108L240 128Z',P.lejos)+r(0,126,320,70,P.agua)+'<g class="ola">'+p('M0 150Q40 142 80 150T160 150T240 150T320 150V156Q280 164 240 156T160 156T80 156T0 156Z',P.agua2)+'</g>'+p('M0 188Q90 164 180 186T320 178V240H0Z',P.arena)+palma(46,214,1.25)+palma(78,222,.9)+p('M190 206L222 182L254 206Z',P.techo)+r(220,184,4,38,P.osc)+r(236,214,38,5,P.muro),
 lodge:()=>cielo()+c(70,58,18,P.sol)+montes(150)+lomas(168)+r(0,188,320,52,P.cerca)+[14,40,64,268,292,310].map((x,i)=>pino(x,196+i%3*5,1+i%2*.3)).join('')+p('M96 142L166 96L236 142Z',P.techo)+r(110,142,112,44,P.muro)+vent(118,152,5,1,14,22,20,0)+r(104,186,124,6,P.osc)+p('M150 240Q170 214 158 192H176Q186 216 214 240Z',P.agua2),
 cayo:()=>cielo(130)+c(74,62,22,P.sol)+r(0,118,320,122,P.agua)+p('M182 120Q232 94 290 120Z',P.arena)+palma(226,112,.55)+palma(250,114,.45)+p('M0 170Q60 158 120 170T240 170T320 168V240H0Z',P.agua2)+p('M0 206Q70 192 150 206T320 202V240H0Z',P.agua)+'<g class="barco">'+p('M86 164H166L152 184H98Z',P.muro)+r(122,96,4,68,P.osc)+p('M128 98L166 158H128Z',P.sol)+p('M120 106L92 158H120Z',P.techo)+'</g>',
 copan:()=>cielo()+c(250,60,20,P.sol)+lomas(150)+r(0,186,320,54,P.cerca)+[0,1,2,3,4,5].map(i=>r(66+i*16,172-i*16,188-i*32,17,i%2?P.arena:P.muro)).join('')+p('M136 188L150 92H170L184 188Z',P.arena)+[0,1,2,3,4,5,6,7,8].map(i=>r(142+i,178-i*10,36-i*2,2.5,P.techo)).join('')+r(142,68,36,25,P.techo)+r(154,76,12,17,P.osc)+pino(28,200,1.3)+pino(296,204,1.5),
 casas:()=>cielo()+c(262,56,18,P.sol)+montes(146)+lomas(166)+r(0,182,320,58,P.medio)+casa(18,192,64,38)+casa(238,192,64,38)+casa(112,204,96,56)+p('M136 240L150 204H170L186 240Z',P.arena)+pino(98,206,.8)+pino(226,208,.9),
 torres:()=>cielo()+c(54,58,18,P.sol)+montes(168)+r(0,196,320,44,P.osc)+r(56,86,58,112,P.muro)+vent(63,94,4,8,9,8,13,13)+r(128,40,68,158,P.vid)+vent(134,48,5,11,8,9,12,13,P.agua2)+r(210,104,60,94,P.techo)+vent(217,112,4,6,9,8,13,14,P.sol)+r(0,210,320,3,P.sol)+palma(34,212,.7)+palma(292,214,.7),
 moderna:()=>cielo()+c(268,58,20,P.sol)+lomas(150)+r(0,182,320,58,P.cerca)+r(74,92,150,42,P.muro)+r(88,102,84,24,P.vid)+r(118,134,140,50,P.arena)+r(130,142,72,42,P.vid)+r(214,142,34,42,P.techo)+r(64,86,176,6,P.osc)+r(80,134,5,50,P.osc)+p('M60 204H214L242 226H40Z',P.agua2)+palma(38,200,1.1)+pino(290,196,1.2),
 capilla:()=>cielo()+c(64,62,20,P.sol)+montes(158)+r(0,188,320,52,P.arena)+casa(20,194,58,34)+casa(244,194,58,34)+r(106,112,108,84,P.muro)+r(98,72,30,124,P.muro)+r(192,72,30,124,P.muro)+p('M94 72L113 46L132 72Z',P.techo)+p('M188 72L207 46L226 72Z',P.techo)+p('M128 112Q160 78 192 112Z',P.techo)+p('M146 196V160Q160 144 174 160V196Z',P.osc)+c(160,130,8,P.vid)+r(108,86,10,16,P.osc)+r(202,86,10,16,P.osc),
 eolica:()=>cielo()+c(248,58,22,P.sol)+montes(162)+lomas(180)+[[78,192,1],[166,184,.8],[248,200,1.15]].map(([x,y,s],i)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 0L-1.5-96H1.5L3 0Z" fill="${P.muro}"/><g transform="translate(0 -96) rotate(${i*37})"><g class="rot">${[0,120,240].map(a=>`<path transform="rotate(${a})" d="M-3 0L0-50L4 0Z" fill="${P.muro}"/>`).join('')}</g></g><circle cy="-96" r="4" fill="${P.techo}"/></g>`).join('')+p('M0 214Q90 192 180 212T320 204V240H0Z',P.cerca),
 puente:()=>cielo()+c(160,64,20,P.sol)+montes(150)+r(0,170,320,70,P.agua)+p('M0 208Q80 198 160 208T320 206V240H0Z',P.agua2)+r(0,150,320,9,P.osc)+r(84,64,9,132,P.techo)+r(228,64,9,132,P.techo)+`<path d="M0 142Q50 128 88 66Q160 190 232 66Q272 128 320 142" fill="none" stroke="${P.muro}" stroke-width="4"/>`+[20,44,112,136,160,184,208,276,300].map(x=>r(x,x>90&&x<230?108+(Math.abs(x-160)<30?14:0):128,2,30,P.muro)).join(''),
 grua:()=>cielo()+c(60,60,20,P.sol)+montes(170)+r(0,198,320,42,P.arena)+r(172,96,96,104,P.osc)+[0,1,2,3].map(j=>r(166,96+j*26,108,5,P.muro)).join('')+[0,1,2].map(i=>r(172+i*46,96,5,104,P.muro)).join('')+r(98,42,8,158,P.techo)+r(50,42,190,7,P.techo)+r(54,49,20,14,P.osc)+p('M102 20L240 42H54Z',P.vid)+r(206,49,2,30,P.osc)+r(196,78,22,9,P.sol)+casa(16,206,54,26),
 obra:()=>cielo()+c(258,60,20,P.sol)+lomas(160)+r(0,192,320,48,P.arena)+p('M20 200L70 140L120 200Z',P.lejos)+p('M84 200L120 158L158 200Z',P.muro)+r(172,140,60,44,P.techo)+r(232,154,34,30,P.vid)+r(238,160,18,14,P.muro)+c(192,190,13,P.osc)+c(218,190,13,P.osc)+c(250,190,13,P.osc)+c(192,190,5,P.muro)+c(218,190,5,P.muro)+c(250,190,5,P.muro)+[0,1,2].map(j=>[0,1,2,3].map(i=>r(24+i*24+j%2*8,224-j*10,22,8,j%2?P.techo:P.muro)).join('')).join('')};
 return (T[tipo]||T.playa)();
}
const foto=(t,l,alt='')=>`<svg class="foto" viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${alt||'Ilustración de ejemplo'}">${escena(t,l)}</svg>`;
const AREAS={
 turismo:{n:'Turismo',c:'#1b3be0',t:'#fff',e:'playa',l:'dia',d:'Hoteles, tours y destinos para planear el viaje.'},
 inmobiliaria:{n:'Inmobiliaria',c:'#e0241b',t:'#fff',e:'casas',l:'tarde',d:'Residenciales, lotes y propiedades en venta.'},
 arquitectura:{n:'Arquitectura',c:'#ffdc1e',t:'#12294a',e:'capilla',l:'dia',d:'Estudios que diseñan casas, edificios y espacios.'},
 ingenieria:{n:'Ingeniería',c:'#0c7f38',t:'#fff',e:'eolica',l:'dia',d:'Energía, puentes, suelos y proyectos técnicos.'},
 construccion:{n:'Construcción',c:'#a94f1e',t:'#fff',e:'grua',l:'tarde',d:'Constructoras, maquinaria y materiales.'}};
let _n=0;
function lente(act='turismo'){
 const id='l'+(_n++),q=(r,a)=>{a=(a-90)*Math.PI/180;return (200+r*Math.cos(a)).toFixed(1)+' '+(200+r*Math.sin(a)).toFixed(1)};
 const segs=Object.entries(AREAS).map(([k,A],i)=>{const m=i*72,a=m-34.8,b=m+34.8,ab=m>90&&m<270,R=ab?174:163;
  return `<g class="seg${k==act?' on':''}" data-area="${k}" tabindex="0" role="button" aria-label="${A.n}"><path class="arc" d="M${q(191,a)}A191 191 0 0 1 ${q(191,b)}L${q(148,b)}A148 148 0 0 0 ${q(148,a)}Z" fill="${A.c}"/><path id="${id}${k}" d="${ab?`M${q(R,b)}A${R} ${R} 0 0 0 ${q(R,a)}`:`M${q(R,a)}A${R} ${R} 0 0 1 ${q(R,b)}`}" fill="none"/><text fill="${A.t}" text-anchor="middle"><textPath href="#${id}${k}" startOffset="50%">${A.n}</textPath></text></g>`}).join('');
 const A=AREAS[act];
 return `<svg class="lens viva" viewBox="-24 0 448 400" aria-label="Áreas de Honduras Eyes"><path d="M30 78Q-20 90-18 200T30 322ZM370 78Q420 90 418 200T370 322Z" fill="#0f3a70"/><circle cx="200" cy="200" r="197" fill="#fff"/><clipPath id="${id}c"><circle cx="200" cy="200" r="142"/></clipPath><g clip-path="url(#${id}c)"><svg class="vista" x="10" y="58" width="380" height="285" viewBox="0 0 320 240"><g>${escena(A.e,A.l)}</g></svg></g>${segs}</svg>`;
}
function activarLente(el,cb){
 const go=k=>{const A=AREAS[k];{const v=el.querySelector('.vista'),old=v.lastElementChild;v.innerHTML='<g>'+old.innerHTML+'</g><g class="entra">'+escena(A.e,A.l)+'</g>'}el.querySelectorAll('.seg').forEach(s=>s.classList.toggle('on',s.dataset.area==k));cb&&cb(k)};
 el.querySelectorAll('.seg').forEach(s=>{s.onclick=()=>go(s.dataset.area);s.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();go(s.dataset.area)}}});
}
