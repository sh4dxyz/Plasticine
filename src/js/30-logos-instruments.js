/* logos des nouvelles machines */
GL.ppg=(x,H)=>{H.f(()=>H.R(4,14,64,44,5));H.s(()=>{let y=46;x.moveTo(10,46);[[18,30],[26,40],[34,24],[42,36],[50,20],[58,32]].forEach(([a,b])=>{x.lineTo(a,y);x.lineTo(a,b);y=b});x.lineTo(62,y)});H.k(()=>H.R(10,50,52,3,1))};
GL.buchla=(x,H)=>{H.f(()=>H.R(6,10,60,52,4));[[18,22],[36,22],[54,22],[18,48],[54,48]].forEach(([a,b])=>H.s(()=>H.C(a,b,4.5)));H.s(()=>{x.moveTo(18,22);x.bezierCurveTo(18,44,54,30,54,48)});H.s(()=>{x.moveTo(36,22);x.quadraticCurveTo(30,44,18,48)})};
/* logos v11 : PPG Wave (écran de table d'ondes en relief qui défile + pavé numérique) et Buchla Music Easel (fiches de couleur, câble de patch, curseurs, clavier à plaques tactiles) */
{const PI=Math.PI,SN=Math.sin,CO=Math.cos,e=q=>SN(PI*q);
 const kb=(x,H,l,t,w,h,n)=>{H.f(()=>H.R(l,t,w,h,3));const u=w/n;x.lineWidth=2;for(let i=1;i<n;i++)H.s(()=>{x.moveTo(l+u*i,t+2);x.lineTo(l+u*i,t+h-2)});x.lineWidth=3.2;for(let i=0;i<n-1;i++)if(i%7!==2&&i%7!==6)H.k(()=>H.R(l+u*(i+1)-u*.27,t,u*.54,h*.58,1))};
 GL.ppg=(x,H)=>{const q=H.q,cur=q>0?Math.floor(q*4.99):2;H.f(()=>H.R(3,5,66,37,5));
  /* écran : cinq ondes de la table, décalées en perspective ; l'onde lue s'allume et la lecture parcourt la table */
  x.beginPath();H.R(7,9,37,28,2.5);x.fillStyle='#0b1a12';x.fill();x.lineWidth=1.8;x.stroke();
  for(let j=4;j>=0;j--){const ox=10+j*2.6,oy=31-j*4.2,on=j===cur;x.save();x.lineWidth=on?1.9:1.1;x.strokeStyle=on?'#9dffc4':'#3fae72';x.globalAlpha=on?1:.75;x.beginPath();
   for(let i=0;i<=22;i++){const t=i/22,ph=t*PI*2,v=SN(ph)*(1-j*.18)+SN(ph*(2+j))*(.18+j*.12)+(j>2?SN(ph*5)*.15:0),px=ox+t*22,py=oy-v*3.4;if(i)x.lineTo(px,py);else x.moveTo(px,py)}x.stroke();x.restore()}
  /* pavé numérique 3×3 du PPG, une touche s'allume */
  for(let r=0;r<3;r++)for(let c=0;c<3;c++){const k=r*3+c;x.beginPath();H.R(48+c*6.4,10+r*6.4,5,5,1);x.fillStyle=(q>0&&k===Math.floor(q*8.99))?'#e5484d':TH.pn;x.fill();x.lineWidth=1.2;x.stroke()}
  x.lineWidth=1.6;H.s(()=>{x.moveTo(48,32.5);x.lineTo(65,32.5)});x.lineWidth=3.2;kb(x,H,3,45,66,15,7)};
 GL.buchla=(x,H)=>{const q=H.q,sw=q>0?3*SN(q*PI*2)*e(q):0;H.f(()=>H.R(4,5,64,60,5));
  /* module Buchla 200 : trois gros boutons à capuchon de couleur, rangée de fiches colorées, câble de patch qui se balance */
  [['#e5484d',18],['#2f6fb8',36],['#ffd23f',54]].forEach(([c,a],i)=>{const an=-2.3+i*1.1+(q>0?1.6*e(q)*SN(i*1.7+1):0);x.beginPath();x.arc(a,21,7.2,0,6.2832);x.fillStyle=c;x.fill();x.lineWidth=2.4;x.stroke();x.lineWidth=2;H.s(()=>{x.moveTo(a,21);x.lineTo(a+CO(an)*6,21+SN(an)*6)})});
  x.lineWidth=1.6;H.s(()=>{x.moveTo(9,33);x.lineTo(63,33)});
  [['#e5484d',14],['#f08a24',25],['#3f9a5a',36],['#2f6fb8',47],['#7a4fa8',58]].forEach(([c,a])=>{x.beginPath();x.arc(a,42,3.6,0,6.2832);x.fillStyle=c;x.fill();x.lineWidth=1.5;x.stroke();x.beginPath();x.arc(a,42,1.2,0,6.2832);x.fillStyle=TH.ink;x.fill()});
  x.save();x.lineWidth=2.6;x.lineCap='round';x.strokeStyle='#e5484d';x.beginPath();x.moveTo(14,44);x.bezierCurveTo(14+sw,60,40+sw,57,47,44);x.stroke();x.strokeStyle='#2f6fb8';x.beginPath();x.moveTo(25,44);x.bezierCurveTo(30-sw,61,58-sw,61,58,44);x.stroke();x.restore();x.lineWidth=3.2}}
GL.karp=(x,H)=>{H.f(()=>H.R(6,26,60,22,6));H.s(()=>{x.moveTo(10,37);for(let i=1;i<=26;i++)x.lineTo(10+i*2,37+Math.sin(i*.9+H.q*12)*4*(1-Math.abs(i-13)/13))});H.k(()=>H.C(10,37,3));H.k(()=>H.C(62,37,3))};
GL.gran=(x,H)=>{H.f(()=>H.C(36,36,26));for(let i=0;i<16;i++){const a=i*2.4+H.q*3,r=6+(i*7)%18;H.k(()=>H.C(36+Math.cos(a)*r,36+Math.sin(a)*r,1.3+(i%3)*.8))}};
GL.solina=(x,H)=>{/* Solina : boîtier long aux joues en bois, panneau d'interrupteurs à bascule (violon, alto, trompette, cor, violoncelle, contrebasse), clavier ; une onde « ensemble » ondule au-dessus */
 H.f(()=>H.R(5,26,62,32,4));x.save();x.fillStyle='#7a4a24';x.globalAlpha=.85;x.fillRect(6.6,27.6,5,28.8);x.fillRect(60.4,27.6,5,28.8);x.restore();H.s(()=>{x.moveTo(11.6,27);x.lineTo(11.6,57);x.moveTo(60.4,27);x.lineTo(60.4,57)});
 for(let i=0;i<6;i++){const xx=16+i*7.4,on=(i+Math.floor(H.q*6))%3!==1;x.save();x.fillStyle=on?'#ff8a2a':'#f4efe4';x.fillRect(xx,31.5,5,7);x.restore();H.s(()=>H.R(xx,31.5,5,7,1))}
 H.s(()=>{x.moveTo(12,43);x.lineTo(60,43)});[17,23,29,35,41,47,53].forEach(a=>H.s(()=>{x.moveTo(a,43);x.lineTo(a,57)}));[20,26,38,44,50].forEach(a=>H.k(()=>H.R(a-1.6,43,3.2,8,.6)));
 H.s(()=>{x.moveTo(12,15);for(let i=1;i<=24;i++)x.lineTo(12+i*2,15+Math.sin(i*.55+H.q*9)*3.2*Math.sin(i/24*3.1416))})};
GL.vocod=(x,H)=>{H.f(()=>H.R(26,8,20,30,10));H.s(()=>{x.moveTo(18,30);x.quadraticCurveTo(18,48,36,48);x.quadraticCurveTo(54,48,54,30);x.moveTo(36,48);x.lineTo(36,60);x.moveTo(26,60);x.lineTo(46,60)});[31,36,41].forEach(a=>H.s(()=>{x.moveTo(a,16);x.lineTo(a,30)}))};
GL.e808=(x,H)=>{H.f(()=>H.C(36,36,27));H.s(()=>H.C(36,36,15));H.k(()=>H.C(36,36,5.5));H.s(()=>{x.moveTo(12,66);x.lineTo(60,66)})};
PRES.fxbox.push(['breath_noise','Breath',11.6],['glockenspiel','Glocken',9],['tubular_bells','Tubulaires',8.39],['~gamelan','Gamelan',0]);
/* doublons : un même échantillon n'apparaît plus que dans l'instrument le plus adapté (les entrées masquées gardent leur numéro : les anciens projets sonnent comme avant) */
{const GM='acoustic_grand_piano bright_acoustic_piano electric_grand_piano honkytonk_piano electric_piano_1 electric_piano_2 harpsichord clavinet celesta glockenspiel music_box vibraphone marimba xylophone tubular_bells dulcimer drawbar_organ percussive_organ rock_organ church_organ reed_organ accordion harmonica tango_accordion acoustic_guitar_nylon acoustic_guitar_steel electric_guitar_jazz electric_guitar_clean electric_guitar_muted overdriven_guitar distortion_guitar guitar_harmonics acoustic_bass electric_bass_finger electric_bass_pick fretless_bass slap_bass_1 slap_bass_2 synth_bass_1 synth_bass_2 violin viola cello contrabass tremolo_strings pizzicato_strings orchestral_harp timpani string_ensemble_1 string_ensemble_2 synth_strings_1 synth_strings_2 choir_aahs voice_oohs synth_voice orchestra_hit trumpet trombone tuba muted_trumpet french_horn brass_section synth_brass_1 synth_brass_2 soprano_sax alto_sax tenor_sax baritone_sax oboe english_horn bassoon clarinet piccolo flute recorder pan_flute blown_bottle shakuhachi whistle ocarina lead_1_square lead_2_sawtooth lead_3_calliope lead_4_chiff lead_5_charang lead_6_voice lead_7_fifths lead_8_bass__lead pad_1_new_age pad_2_warm pad_3_polysynth pad_4_choir pad_5_bowed pad_6_metallic pad_7_halo pad_8_sweep fx_1_rain fx_2_soundtrack fx_3_crystal fx_4_atmosphere fx_5_brightness fx_6_goblins fx_7_echoes fx_8_scifi sitar banjo shamisen koto kalimba bagpipe fiddle shanai tinkle_bell agogo steel_drums woodblock taiko_drum melodic_tom synth_drum reverse_cymbal'.split(' ');
 const used=new Set();Object.keys(PRES).forEach(k=>PRES[k].forEach(p=>{if(p[0][0]!=='~')used.add(p[0])}));
 const lab=n=>n.replace(/__/g,' ').replace(/_(\d+)$/,' $1').split('_').map(w=>w?w[0].toUpperCase()+w.slice(1):w).join(' ');
 const ADD={sax:[['alto_sax','Alto',8],['tenor_sax','Ténor',8],['soprano_sax','Soprano',7],['baritone_sax','Baryton',8]],woodw:[['oboe','Hautbois',8],['english_horn','Cor anglais',8],['bassoon','Basson',8],['clarinet','Clarinette',8],['piccolo','Piccolo',7],['recorder','Flûte à bec',8]],violin:[['contrabass','Contrebasse',8]],vox:[['choir_aahs','Chœur Aah (sample)',7.5],['synth_voice','Voix synthé (sample)',7.5],['pad_4_choir','Chœur éthéré (sample)',8]],guitar:[['acoustic_bass','Contrebasse jazz',9],['electric_bass_finger','Basse doigts',9],['electric_bass_pick','Basse médiator',9],['fretless_bass','Basse fretless',9],['slap_bass_1','Basse slap 1',8],['slap_bass_2','Basse slap 2',8]],xylo:[['xylophone','Xylophone',8],['glockenspiel','Glockenspiel',9],['marimba','Marimba',10.1],['vibraphone','Vibraphone',8],['steel_drums','Steel drums',9],['woodblock','Woodblock',8],['melodic_tom','Tom mélodique',11.3],['taiko_drum','Taiko',9],['timpani','Timbales',9],['synth_drum','Synth Drum',8]]};
 Object.keys(ADD).forEach(k=>ADD[k].forEach(r=>{PRES[k].push(r.slice());used.add(r[0])}));
 {const CSB=[["CS-80 Blade Brass", "aw2 bw2 bl.6 bd5 cut.24 res.3 fe.75 fa.3 fd1.1 fs.6 aa.15 as.9 ar.6 gate1.6 lr4.8 lf.06 pe-2 pd.25", "aw3 pw.4 cut.3 res.2 fe.5 fa.4 fd1.2 fs.6 aa.2 as.9 ar.7 gate1.6", 7], ["CS-80 Chariots", "aw2 bw2 bl.8 bd6 cut.3 res.25 fe.7 fa.12 fd.8 fs.6 aa.06 as.9 ar.6 gate1.4", "aw0 cut.6 aa.3 as.95 ar.9 gate1.6 lr5 lp.03", -1200], ["CS-80 Tears Lead", "aw2 bw2 bl.5 bd4 cut.45 res.35 fe.3 aa.04 as.95 ar.5 gate1 lr5.2 lp.09 pe-1.5 pd.3", "aw0 cut.7 aa.08 as.95 ar.5 gate1 lr5 lp.07", 1200], ["CS-80 Memory Strings", "aw2 bw2 bl1 bd9 cut.42 res.1 aa.5 as.95 ar1 gate1.8 lr5 lp.04", "aw3 pw.45 pwm.4 pwr.3 cut.5 aa.7 as.95 ar1.2 gate1.8", 5], ["CS-80 Love Theme", "aw2 bw3 pw.4 bl.6 bd6 cut.3 res.15 fe.4 fa.6 fd1.4 fs.7 aa.4 as.95 ar1.2 gate2", "aw1 cut.5 aa.5 as.95 ar1.4 gate2 lr4.8 lp.04", 1200], ["CS-80 Ring Bells", "aw0 bw0 bl.6 bo1 rm.6 rmr5 cut.8 ad1.6 as0 ar1 gate.4", "aw1 cut.7 ad1.2 as0 ar.8 gate.4", 1200], ["CS-80 Brilliance Pad", "aw2 bw2 bl.8 bd7 hpf.3 cut.55 res.25 aa.8 as1 ar1.8 gate2.6", "aw2 cut.25 res.2 aa1 as1 ar2 gate2.6", -1200], ["CS-80 Flute & Strings", "aw1 noise.05 cut.5 aa.15 as.95 ar.4 gate1.2 lr5.2 lp.05", "aw2 bw2 bl.8 bd8 cut.4 aa.5 as.95 ar1 gate1.6", 0], ["CS-80 Sweep Horns", "aw2 bw2 bl.9 bd6 cut.14 res.35 fe.9 fa1.2 fd1.4 fs.6 aa.6 as.95 ar1.4 gate2.2", "aw3 pw.3 cut.2 res.3 fe.8 fa1.5 fd1.6 aa.7 as.95 ar1.4 gate2.2", 3], ["CS-80 Dark Bass", "aw2 bw2 bl.8 bd5 ao-1 bo-1 cut.2 res.3 fe.5 fd.3 fs.3 aa.004 as.8 ar.2 gate.5", "aw0 ao-1 cut.5 aa.004 as.9 ar.2 gate.5", -1200], ["CS-80 Brass Stab", "aw2 bw2 bl1 bd6 cut.3 res.2 fe.8 fa.01 fd.35 fs.25 aa.005 ad.5 as.4 ar.3 gate.35", "aw3 pw.35 cut.3 fe.6 fd.4 fs.3 aa.005 ad.5 as.4 ar.3 gate.35", 7], ["CS-80 Ribbon Glide", "aw2 bw2 bl.7 bd6 cut.5 res.25 aa.03 as.9 ar.5 gate1 pe-7 pd.6", "aw1 cut.6 aa.05 as.9 ar.5 gate1 pe-7 pd.7", 1200], ["CS-80 Organ Layers", "aw3 pw.5 cut.55 aa.02 as1 ar.2 gate1 lr6.5 lp.02", "aw1 cut.7 aa.02 as1 ar.2 gate1 lr6.5 lf.1", 1200], ["CS-80 Space Choir", "aw3 pw.3 cut.3 res.2 vamt.5 vow0 aa.6 as.95 ar1.4 gate2.2 lr5 lp.04", "aw2 bw2 bl.8 bd9 cut.35 aa.8 as1 ar1.8 gate2.4", 0]];CSB.forEach(([n,a,b,dt],i)=>{const A=SB(PS(a)),B=SB(PS(b));POST.cs80(A);POST.cs80(B);B.dt=dt;A.L2=B;regSyn('cs80L'+(i+1),A);if(i===0){BANK.cs80[0]=[n,A];INST.cs80=(f,v,t)=>synthPlay(A,f,v,t)}else PRES.cs80.push(['~cs80L'+(i+1),n,0])});PRES.cs80.forEach(p=>{if(!/^~cs80L/.test(p[0]))p[3]=1})}{const T=PRES.taurus||[];PRES.moog.push(['~taurus','Pédale · '+((BANK.taurus&&BANK.taurus[0]&&BANK.taurus[0][0])||'Taurus'),0]);T.forEach(p=>{if(!p[3]&&p[0][0]==='~')PRES.moog.push([p[0],'Pédale · '+p[1],0])})}{const front=(k,re)=>{const P=PRES[k];if(!P)return;PRES[k]=P.filter(p=>re.test(p[1])).concat(P.filter(p=>!re.test(p[1])))};front('cz101',/^CZ (Phase|Pulse Bass|Double Sine|Saw-Pulse|Résonance|Clavier Digital|Cloche PD|Lead Fin)/);front('vs',/^VS /);front('arp2600',/^2600 /);front('moog',/^Mini (Three Osc|Thick Lead|Octave Stack|Fifths|Overload|Flute Solo|Brass Solo|Sub Drone|Wobble Three)/)}
 {const PD=o=>Object.assign({aw:2,bw:2,bl:.7,bd:9,uni:3,ud:14,cut:.45,res:.12,fe:.2,fa:.6,fd:1.2,fs:.8,aa:.9,ad:1,as:.9,ar:1.8,gate:2.6,ch:.7,lp:.025,lr:.3},o),PADN=[['Aube Dorée',PD({cut:.55,aa:1.2,ch:.8})],['Océan Profond',PD({ao:-1,bo:-1,cut:.28,lf:.3,lr:.1,aa:1.6,ar:2.4,gate:3.4,ch:.6})],['Verre Soufflé',PD({aw:1,bw:0,bo:2,bl:.4,cut:.7,uni:4,ud:10,aa:.9,ch:.9})],['Brume Matinale',PD({aw:0,bw:2,bl:.3,uni:4,ud:8,cut:.5,aa:1.4,ch:.9,lp:.03})],['Orage Lointain',PD({noise:.15,nc:.2,cut:.3,res:.3,lf:.2,lr:.15,aa:1.5,gate:3.2})],['Cordes Lumineuses',PD({bw:3,pw:.45,bl:.6,bd:12,uni:4,ud:18,cut:.6,fe:.3,aa:.6,ch:.8})],['Chœur Synthé',PD({vamt:.6,vow:0,vp:1,uni:3,aa:.7})],['Nuages',PD({uni:5,ud:26,cut:.45,aa:1.8,ar:2.6,ch:1})],['Cathédrale',PD({aw:1,bw:2,bl:.5,bo:1,cut:.35,aa:1.2,ar:3,gate:3.6,ch:.5,lp:.04})],['Chaleur Analogique',PD({bl:.9,bd:14,cut:.38,fe:.15,aa:.5,ch:.6,drift:.4})],['Voile Cristal',PD({aw:0,bw:0,bl:.5,bo:2,bd:4,cut:.85,aa:1,ch:1,lp:.05})],['Respiration',PD({lf:.35,lr:.2,cut:.35,aa:.8,gate:3})],['Aurore Boréale',PD({aw:1,bw:1,bl:.7,bd:8,uni:4,ud:20,cut:.65,lf:.2,lr:.25,aa:1.4})],['Sub Nappe',PD({ao:-1,sub:.4,cut:.25,aa:1,ch:.4})]],pn=[];PADN.forEach(([lab,o],n)=>{const nm='padN'+(n+1);SYNREG[nm]=Object.assign({},SDEF,o);INST[nm]=(f,v,t)=>subPlay(SYNREG[nm],f,v,t);pn.push(['~'+nm,lab,0])});PRES.pad.unshift(...pn)}
 PRES.violin.push(['~celloP1','Cello lent',0],['~celloP3','Cordes frottées',0]);PRES.xylo.sort((a,b)=>(a[0][0]==='~')-(b[0][0]==='~'));PRES.xylo[0][3]=1;
 /* romplers : chaque programme n'apparaît que dans un seul des trois (D-50 = pads/FX/leads/voix, JV-1080 = orchestre et vents, M1 = claviers, guitares, basses, percussions) */
 const EX={mello:['string_ensemble_1','string_ensemble_2','flute','choir_aahs','voice_oohs','cello','trombone','violin','recorder','pan_flute'],fair:['orchestra_hit','synth_voice','pad_4_choir','shakuhachi','bagpipe','fx_6_goblins','fx_1_rain','steel_drums','ocarina','blown_bottle'],jd800:['pad_1_new_age','pad_2_warm','pad_3_polysynth','pad_7_halo','pad_8_sweep','lead_1_square','lead_2_sawtooth','lead_5_charang','fx_3_crystal','synth_strings_1','synth_strings_2','synth_brass_1','synth_brass_2','synth_bass_1','synth_bass_2'],emu2:['acoustic_bass','electric_bass_finger','slap_bass_1','slap_bass_2','fretless_bass','marimba','xylophone','vibraphone','kalimba','melodic_tom','synth_drum','taiko_drum','woodblock','timpani','agogo','tinkle_bell'],sc88:['sitar','banjo','shamisen','koto','bagpipe','fiddle','shanai','reverse_cymbal','guitar_harmonics','dulcimer','tubular_bells','glockenspiel','music_box','celesta','tango_accordion','harmonica']},EXM={};Object.keys(EX).forEach(k=>EX[k].forEach(n=>{if(!EXM[n])EXM[n]=k}));
 const dst=n=>EXM[n]||(/^(pad_|fx_|lead_|voice|synth_|choir)/.test(n)?'d50':/(violin|viola|cello|contrabass|strings|harp|timpani|orchestra|trumpet|trombone|tuba|horn|brass|sax|oboe|bassoon|clarinet|piccolo|flute|recorder|whistle|ocarina|shakuhachi|bagpipe|fiddle)/.test(n)?'jv1080':'m1');
 GM.forEach(n=>{const k=dst(n);if(PRES[k]&&!PRES[k].some(p=>p[0]===n))PRES[k].push([n,lab(n),8])});ROMI.forEach(k=>(PRES[k]||[]).forEach(p=>{if(p[0][0]==='~')p[3]=1}));/* romplers fictifs : les anciens échantillons GM restent jouables dans les anciens projets (masqués), ceux des machines retirées (Mellotron, Fairlight, JD-800) rejoignent la machine qui les remplace ; les nouveaux presets (samples libres, sons/inst/x_*) sont ajoutés à la suite */ROMI.forEach(k=>(PRES[k]||[]).forEach(p=>{p[3]=1}));Object.keys(ROMLEG).forEach(o=>(PRES[o]||[]).forEach(p=>{const t=PRES[ROMLEG[o]];if(p[0][0]!=='~'&&t&&!t.some(q=>q[0]===p[0]))t.push([p[0],p[1],p[2],1])}));Object.keys(ROMB).forEach(k=>{if(PRES[k]&&ROMI.includes(k))ROMB[k].forEach(e=>PRES[k].push(e.slice()))})}
{const DUPH={pluck:['pizzicato_strings','guitar_harmonics','electric_bass_pick'],sitar:['steel_drums','agogo','kalimba','ocarina','pan_flute','shakuhachi','koto','dulcimer','acoustic_guitar_nylon','fiddle','bagpipe','tango_accordion'],harp:[],vibes:['marimba','vibraphone'],kalimba:['music_box'],ambre:['music_box','celesta','fx_3_crystal'],musicbox:['glockenspiel'],fxbox:['glockenspiel'],clav:['electric_piano_1'],flute:['oboe','clarinet','piccolo','recorder'],marimba:['xylophone','woodblock','taiko_drum'],brass:['soprano_sax','alto_sax','tenor_sax','english_horn'],didj:['baritone_sax'],xylo:[]},DUPL={moog:['Flûte Synthé'],sh101:['Flûte Synthé'],odyssey:['Flûte Synthé'],dx7:['Guitar FM']};
 Object.keys(DUPH).forEach(k=>(PRES[k]||[]).forEach(p=>{if(DUPH[k].includes(p[0]))p[3]=1}));Object.keys(DUPL).forEach(k=>(PRES[k]||[]).forEach(p=>{if(DUPL[k].includes(p[1]))p[3]=1}));{const HID={vox:['Ooh Doux','Eeh Brillant','Vocoder Pad','Chantonnement'],guitar:['Distorsion'],harp:['Harmoniques','Koto FM','Kalimba FM','Guitar FM','Harpe Synth','Pluck Doux','Pluck Brillant','Cloche Légère','Lyre','Zither','Cimbalom'],sitar:['Guitar FM','Harp FM','Pluck Brillant','Saz','Bouzouki','Pipa','Guzheng','Balalaika','Charango','Kora','Santoor','Rubab'],pad:['Warm','Nappe chaude'],juno:['Juno Dream Machine','Juno Night Pad','Juno Rising Pad','Juno Space Wind','Juno Chorus I Pad','Juno HPF Pad','Juno Noise Pad','Juno Whistle','Juno Laser Zap','Juno Wind Sweep','Juno Disco Bells','Juno Funk Bass','Juno Acid Bass','Juno Round Bass'],sh101:['SH Pulse Lead','SH Flute Lead','SH Chord Stab','SH Rave Stab','SH Octave Arp','SH Vibe Lead'],jupiter:['Jupiter Warm Pad','Jupiter Pulse Pad','Jupiter Glass Pad','Jupiter Wide Pad','Jupiter Funk Bass','Jupiter Sub Bass','Jupiter Acid Bass','Jupiter Marimba','Jupiter Soft Flute','Jupiter Whistle Lead','Jupiter Noise Wind','Jupiter Electric Piano','Jupiter Detuned Saw','Jupiter Poly Bass'],taurus:['Wobble Pedal','Laser Bass','Sub Drop','Reese Pedal','Staccato','Funk Pedal','Stab Pedal','Square Pedal']};Object.keys(HID).forEach(k=>(PRES[k]||[]).forEach(p=>{if(HID[k].includes(p[1]))p[3]=1}));/* Laser, Glitch et Nappe retirés : tous leurs sons (patchs de synthèse et son de base compris) passent dans FX / Juno, cachés (anciens projets) sauf ceux de Glitch, proposés dans FX */Object.keys(ROMMV).forEach(o=>{const t=PRES[ROMLEG[o]],vis=o==='glitch';if(!t)return;const used=new Set(t.filter(q=>!q[3]).map(q=>q[1])),put=(id,lab,g,h)=>{let e=t.find(q=>q[0]===id);if(!e){e=[id,lab,g,1];t.push(e)}if(vis&&!h){let l=lab;if(used.has(l))l+=' (Glitch)';e[1]=l;e[3]=0;used.add(l)}};if(PSET[o])put('~'+o,o==='glitch'?'Glitch':o==='laser'?'Laser':'Nappe',0,0);(PRES[o]||[]).forEach(q=>put(q[0],q[1],q[2],q[3]))});{const K=['aw','bw','bl','bo','ao','sub','noise','cut','res','fe','fa','fd','fs','aa','as','ar','gate','lp','lf','uni','ch','drv','sy','fm','rm','pe','vamt','hpf'],TL=['fa','fd','aa','ar','gate'],vec=P=>K.map(k=>{let v=+P[k]||0;if(TL.includes(k))v=Math.log2(v+.02)/4;if(k==='aw'||k==='bw')v/=3;if(k==='bo'||k==='ao')v/=2;if(k==='pe')v/=12;if(k==='uni')v/=4;return v}),dd=(a,b)=>Math.sqrt(a.reduce((s,x,i)=>s+(x-b[i])**2,0));'juno jupiter moog prophet obxa sh101 odyssey taurus ms20 arp2600 polysix cz101 vs pro1'.split(' ').forEach(k=>{const kept=[];(PRES[k]||[]).forEach(p=>{if(p[3]||p[0][0]!=='~')return;const nm=p[0].slice(1),P=SYNREG[nm]||PSET[nm];if(!P)return;if(P.dcw>0||P.vec>0||P.cl>0||P.spr>0||P.L2||P.keepP)return;const v=vec(P);if(kept.some(u=>dd(u,v)<.5))p[3]=1;else kept.push(v)})});{const kx=[];['jupiter','prophet','obxa'].forEach(k=>{(PRES[k]||[]).forEach(p=>{if(p[3]||p[0][0]!=='~')return;const nm=p[0].slice(1),P=SYNREG[nm]||PSET[nm];if(!P)return;const v=vec(P);if(kx.some(u=>u[0]!==k&&dd(u[1],v)<.3))p[3]=1;else kx.push([k,v])})})}}{const v=PRES.vox,g=v.filter(p=>p[0][0]!=='~'),r=v.filter(p=>p[0][0]==='~'),at=r.findIndex(p=>p[1]==='Voix sans paroles (écho)')+1;PRES.vox=r.slice(0,at).concat(g,r.slice(at))}}}
GL.taurus=(x,H)=>{H.f(()=>H.R(4,14,64,16,4));[14,26,38,50,62].forEach(a=>H.s(()=>H.C(a-4,22,2.6)));[[8,12],[20,12],[32,12],[44,12]].forEach(([a],i)=>H.f(()=>{x.moveTo(a+2,36);x.lineTo(a+11,36);x.lineTo(a+13,64);x.lineTo(a,64);x.closePath()}))};
GL.fxbox=(x,H)=>{H.f(()=>H.R(14,6,44,60,7));H.s(()=>H.C(28,22,5));H.s(()=>H.C(44,22,5));H.k(()=>H.C(36,48,8));H.s(()=>{x.moveTo(24,36);x.lineTo(48,36)})};
/* icônes animées : q (0..1) = avancement de la phase active (fin du cycle de 3 s) */
{const PI=Math.PI,cl=v=>Math.max(0,Math.min(1,v)),ei=t=>t*t*(3-2*t),eo=t=>1-Math.pow(1-t,3),eb=(t,c)=>1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2);
 const star=(x,H,cx,cy,r,a)=>{x.save();x.translate(cx,cy);x.rotate(a);H.k(()=>{for(let i=0;i<8;i++){const rr=i%2?r*.28:r,g=i*PI/4-PI/2;i?x.lineTo(Math.cos(g)*rr,Math.sin(g)*rr):x.moveTo(Math.cos(g)*rr,Math.sin(g)*rr)}x.closePath()});x.lineWidth=1.4;x.stroke();x.restore();x.lineWidth=3.2};
 const note=(x,H,nx,ny,al)=>{if(al<=0)return;x.globalAlpha=al;H.k(()=>x.ellipse(nx,ny,3.1,2.3,-.45,0,6.2832));x.lineWidth=2;H.s(()=>{x.moveTo(nx+2.7,ny-.6);x.lineTo(nx+2.7,ny-10);x.quadraticCurveTo(nx+6,ny-9,nx+5.5,ny-5)});x.lineWidth=3.2;x.globalAlpha=1};
 GL.dx7=(x,H)=>{const q=H.q,s=q<.3?ei(q/.3):q<.5?1:1-eb(cl((q-.5)/.4),3),L=(a,b)=>a+(b-a)*s,ax=L(24,46),bx=L(24,4),cx=L(52,34),ay=6,by=28,cy=28,fa=1-.9*cl(Math.abs(s)*3);x.save();x.translate(L(-10,0),12);
  H.f(()=>H.R(ax,ay,24,14,3));H.f(()=>H.R(bx,by,24,14,3));H.f(()=>H.R(cx,cy,16,14,3));
  x.globalAlpha=fa;H.s(()=>{x.moveTo(ax+12,ay+14);x.lineTo(bx+12,by);x.moveTo(bx+24,by+7);x.lineTo(cx,cy+7);x.moveTo(cx+8,cy);x.lineTo(cx+8,ay+7);x.lineTo(ax+24,ay+7)});x.globalAlpha=1;
  x.restore()};
 GL.odyssey=(x,H)=>{const q=H.q,e=Math.sin(PI*q),b=[40,31,44,28,36,42],am=[8,0,-8,7,0,-7];H.f(()=>H.R(4,14,64,44,4));
  for(let i=0;i<6;i++){const px=13+i*9.2,y=b[i]+am[i]*Math.sin(q*PI*3+i*1.1)*e;H.s(()=>{x.moveTo(px,22);x.lineTo(px,52)});H.k(()=>H.R(px-3.7,y-3,7.4,6,1.4))}};
 GL.e808=(x,H)=>{const q=H.q;H.f(()=>H.C(36,36,27));H.s(()=>H.C(36,36,15));H.k(()=>H.C(36,36,5.5+2.4*Math.sin(PI*cl(q*2.5))));H.s(()=>{x.moveTo(12,66);x.lineTo(60,66)});
  if(q>0)[0,.2].forEach(d=>{const t=cl((q-d)/.8);if(t>0&&t<1){x.globalAlpha=.9*(1-t);x.lineWidth=1+2.2*(1-t);H.s(()=>H.C(36,36,6+eo(t)*28));x.globalAlpha=1;x.lineWidth=3.2}})};
 GL.jupiter=(x,H)=>{const q=H.q;H.rot(-18,()=>H.s(()=>x.ellipse(36,36,31,8.5,0,PI,6.2832)));H.f(()=>H.C(36,36,17));
  x.save();x.beginPath();x.arc(36,36,17,0,6.2832);x.clip();x.lineWidth=2.2;x.globalAlpha=.55;[26,32,39,46].forEach(y=>{x.beginPath();x.moveTo(17,y);x.quadraticCurveTo(36,y+3.5,55,y);x.stroke()});x.globalAlpha=.85;H.k(()=>x.ellipse(43,40,4.2,2.6,0,0,6.2832));x.restore();x.globalAlpha=1;x.lineWidth=3.2;
  H.rot(-18,()=>H.s(()=>x.ellipse(36,36,31,8.5,0,0,PI)));star(x,H,13,13,7.5,2*PI*ei(q))};
 GL.space=(x,H)=>{const a=[32,40,22],b=[43,33,19],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy),aa=(a[2]*a[2]-b[2]*b[2]+d*d)/(2*d),h=Math.sqrt(a[2]*a[2]-aa*aa),ux=dx/d,uy=dy/d,mx=a[0]+aa*ux,my=a[1]+aa*uy,P1=[mx-h*uy,my+h*ux],P2=[mx+h*uy,my-h*ux],t1=Math.atan2(P1[1]-a[1],P1[0]-a[0]),t2=Math.atan2(P2[1]-a[1],P2[0]-a[0]),f1=Math.atan2(P1[1]-b[1],P1[0]-b[0]),f2=Math.atan2(P2[1]-b[1],P2[0]-b[0]);
  const A=t2<t1?t2+6.2832:t2,B=f1>f2?f1-6.2832:f1;
  H.f(()=>{x.arc(a[0],a[1],a[2],t1,A);x.arc(b[0],b[1],b[2],f2,B,true);x.closePath()});
  star(x,H,54,28,6.5,.2);x.lineWidth=2.4;H.s(()=>{x.moveTo(62,52);x.lineTo(62,60);x.moveTo(58,56);x.lineTo(66,56)});H.k(()=>H.C(58,10,2));x.lineWidth=3.2};
 GL.brass=(x,H)=>{const q=H.q;H.f(()=>H.R(14,41,26,12,6));H.f(()=>{x.moveTo(45,29);x.lineTo(64,16);x.lineTo(64,56);x.lineTo(45,43);x.closePath()});H.s(()=>{x.moveTo(6,36);x.lineTo(46,36)});
  [21,29,37].forEach((a,i)=>{const pr=q>0?Math.max(0,1-Math.abs(q-(.2+.22*i))/.12):0;H.s(()=>{x.moveTo(a,36);x.lineTo(a,24+4*pr)});H.k(()=>H.C(a,22+4*pr,3))});
  [0,1].forEach(n=>{const t=cl((q-.12-n*.3)/.55);if(q>0&&t>0&&t<1)note(x,H,67-8*t-n*3,36-32*t,Math.sin(PI*t)*1.2>1?1:Math.sin(PI*t)*1.2)})};
 GL.musicbox=(x,H)=>{const q=H.q,a=-PI/2+q*PI*4,vb=q>0&&q<.9?Math.sin(q*60)*.7:0;H.f(()=>H.R(9,36,42,26,5));H.f(()=>{x.moveTo(9,36);x.lineTo(15,20);x.lineTo(57,20);x.lineTo(51,36);x.closePath()});
  H.s(()=>{x.moveTo(51,48);x.lineTo(59,48)});const kx=59+8*Math.cos(a),ky=48+8*Math.sin(a);H.s(()=>{x.moveTo(59,48);x.lineTo(kx,ky)});H.k(()=>H.C(kx,ky,3.2));
  H.s(()=>{x.moveTo(17,46+vb);x.lineTo(43,46+vb);x.moveTo(17,53-vb);x.lineTo(43,53-vb)})};
 GL.accordion=(x,H)=>{const q=H.q,s=q<.4?ei(q/.4):q<.5?1:1-eb(cl((q-.5)/.4),5),d=8*s,bx=20+d,bw=32-2*d,top=22-2*s,hh=28+4*s;
  H.f(()=>H.R(bx,top,bw,hh,2));[26,32,38,44].forEach(a=>{const px=bx+(a-20)*bw/32;H.s(()=>{x.moveTo(px,top);x.lineTo(px,top+hh)})});
  H.f(()=>H.R(6+d,16,14,40,4));H.f(()=>H.R(52-d,16,14,40,4));[26,36,46].forEach(y=>H.k(()=>H.C(13+d,y,2.8)));[24,32,40,48].forEach(y=>H.k(()=>H.R(55-d,y-1.2,8,2.6,1.2)))};
}
/* logos des synthés : miniatures reconnaissables, chacun avec son animation propre */
{const PI=Math.PI,cl=v=>Math.max(0,Math.min(1,v)),ei=t=>t*t*(3-2*t),eo=t=>1-Math.pow(1-t,3),SN=Math.sin;
 const kn=(x,H,cx,cy,r,a)=>{H.s(()=>H.C(cx,cy,r));x.lineWidth=1.8;H.s(()=>{x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)});x.lineWidth=3.2};
 const kb=(x,H,l,t,w,h,n)=>{H.f(()=>H.R(l,t,w,h,3));const u=w/n;x.lineWidth=2;for(let i=1;i<n;i++)H.s(()=>{x.moveTo(l+u*i,t+2);x.lineTo(l+u*i,t+h-2)});x.lineWidth=3.2;for(let i=0;i<n-1;i++)if(i%7!==2&&i%7!==6)H.k(()=>H.R(l+u*(i+1)-u*.27,t,u*.54,h*.58,1))};
 const sl=(x,H,px,y0,y1,y,cw)=>{x.lineWidth=2;H.s(()=>{x.moveTo(px,y0);x.lineTo(px,y1)});x.lineWidth=3.2;H.k(()=>H.R(px-(cw||2.6),y-1.8,(cw||2.6)*2,3.6,1))};
 const e=q=>SN(PI*q);
 GL.juno=(x,H)=>{const q=H.q;H.f(()=>H.R(4,8,64,34,5));H.k(()=>H.R(8,13,7,4,1));H.k(()=>H.R(8,20,7,4,1));H.s(()=>H.R(8,27,7,4,1));
  for(let i=0;i<9;i++){const b=[28,20,32,24,18,30,22,34,26][i];sl(x,H,22+i*5,13,37,b+5*SN(q*PI*2+i*.8)*e(q),2.2)}
  kb(x,H,4,44,64,16,7)};
 GL.jupiter=(x,H)=>{const q=H.q;H.f(()=>H.R(4,6,64,36,4));
  for(let i=0;i<6;i++)kn(x,H,13+i*9.2,15,2.7,-2+i*.7+1.5*SN(PI*q)*SN(i*1.7+1));
  for(let i=0;i<6;i++)H.k(()=>H.R(10+i*9.2,23,6,3.4,1));
  const on=Math.floor(q*6.99);for(let i=0;i<6;i++){H.s(()=>H.C(13+i*9.2,34,2.2));if(q>0&&i===on)H.k(()=>H.C(13+i*9.2,34,2.2))}
  kb(x,H,4,44,64,16,7)};
 GL.prophet=(x,H)=>{const q=H.q;H.k(()=>H.R(4,8,6,52,2));H.k(()=>H.R(62,8,6,52,2));H.f(()=>H.R(10,8,52,28,2));
  for(let r=0;r<2;r++)for(let i=0;i<6;i++)kn(x,H,17+i*7.6,16+r*11,2.5,-2.2+(i+r*3)*.55+1.6*SN(PI*q)*SN(i*2+r*3+1));
  H.k(()=>H.C(56,17,1.6));kb(x,H,10,38,52,22,7)};
 GL.cs80=(x,H)=>{const q=H.q,w=ei(cl(q*2))*(1-ei(cl(q*2-1))),rb=q>0?10+46*(q<.5?ei(q*2):1-ei(q*2-1)):10;
  H.f(()=>H.R(3,6,66,34,4));for(let g=0;g<2;g++)for(let i=0;i<6;i++){const b=[18,28,22,31,20,27][i];sl(x,H,10+g*31+i*4.8,10,36,b+(g?-1:1)*5*SN(q*PI*2+i)*e(q),1.8)}
  kb(x,H,3,42,66,14,7);H.f(()=>H.R(6,59,60,5,2.5));H.k(()=>H.C(6+rb,61.5,2.6))};
 GL.moog=(x,H)=>{const q=H.q;H.f(()=>H.R(6,6,60,24,3));
  for(let i=0;i<5;i++)kn(x,H,14+i*11,18,3.6,-2.2+i*.8+(i===0||i===3?1.7*SN(PI*q):0));
  const wy=SN(q*PI*2)*2.4*e(q);H.f(()=>H.R(7,33,6,10,2.5));H.f(()=>H.R(15,33,6,10,2.5));x.lineWidth=1.8;H.s(()=>{x.moveTo(8.5,37+wy);x.lineTo(11.5,37+wy);x.moveTo(16.5,39-wy);x.lineTo(19.5,39-wy)});x.lineWidth=3.2;
  kb(x,H,24,34,42,24,5)};
 GL.sh101=(x,H)=>{const q=H.q,on=Math.floor(q*7.99);H.s(()=>{x.moveTo(12,26);x.quadraticCurveTo(36,-2,60,26)});H.f(()=>H.R(4,26,64,34,5));
  for(let i=0;i<7;i++){const b=[34,38,32,40,36,33,39][i];sl(x,H,13+i*7.7,30,44,b-(q>0&&i===on?5*e(q*8%1):0),2.4)}kb(x,H,10,46,52,12,7)};
 GL.tb303=(x,H)=>{const q=H.q,on=Math.floor(q*7.99);H.f(()=>H.R(4,18,64,40,3));
  for(let i=0;i<5;i++)kn(x,H,14+i*11,28,3.6,-2.2+i*.9+1.6*SN(PI*q)*SN(i+1));
  for(let i=0;i<8;i++){const lit=q>0&&i===on;H.k(()=>H.R(9+i*7.2,lit?42:45,5,lit?8:5,1))}H.s(()=>{x.moveTo(10,38);x.lineTo(62,38)})};
 GL.taurus=(x,H)=>{const q=H.q,on=Math.floor(q*7.99);H.f(()=>H.R(4,6,64,14,4));for(let i=0;i<3;i++)kn(x,H,16+i*14,13,3.2,-2.2+i*.9+1.4*SN(PI*q)*SN(i+2));H.s(()=>{x.moveTo(50,13);x.lineTo(62,13)});
  for(let i=0;i<8;i++){const dy=q>0&&i===on?3*e(q*8%1):0;H.f(()=>H.R(7+i*7.5,24+dy,6,38-dy,2.4))}
  [0,1,3,4,5].forEach(i=>H.k(()=>H.R(10.5+i*7.5,24+(q>0&&i===on?3*e(q*8%1):0),6,16,2)))};
 const ob=GL.obxa;GL.obxa=(x,H)=>{const sx=Math.cos(H.q*2*PI);x.save();x.translate(36,36);x.scale(sx,1);x.translate(-36,-36);ob(x,H);x.restore()};
 const sa=GL.sampler;GL.sampler=(x,H)=>{sa(x,H);if(H.q>0){x.lineWidth=2.4;H.s(()=>{const px=10+52*eo(H.q);x.moveTo(px,18);x.lineTo(px,48)});x.lineWidth=3.2}};
 
 GL.space=(x,H)=>{const q=H.q,act=q>0&&q<1,sh=act?Math.sin(q*70)*.9:0,up=act?-7*Math.sin(PI*Math.min(1,q*1.3)):0;
  [[11,14,0],[61,46,44]].forEach(([sx,sy,o])=>{const y=-8+((sy+8+o*0+88*q)%88),xx=sx-(act?(y-sy)*.36:0),L=act?12*e(q):0;
   if(L>1){x.lineWidth=1.6;x.globalAlpha=.5;H.s(()=>{x.moveTo(xx+L*.36,y-L);x.lineTo(xx,y)});x.globalAlpha=1;x.lineWidth=3.2}
   x.save();x.translate(xx,y);x.beginPath();for(let i=0;i<8;i++){const rr=i%2?1.6:5.2,g=i*PI/4-PI/2;i?x.lineTo(Math.cos(g)*rr,Math.sin(g)*rr):x.moveTo(Math.cos(g)*rr,Math.sin(g)*rr)}x.closePath();x.fillStyle=TH.ink;x.fill();x.restore()});
  x.save();x.translate(36+sh,36+up);x.rotate(.35);x.translate(-36,-36);
  if(act){const L=10+8*Math.abs(SN(q*55))+6*e(q);x.beginPath();x.moveTo(29,51);x.quadraticCurveTo(30,51+L*.7,36,51+L);x.quadraticCurveTo(42,51+L*.7,43,51);x.closePath();x.fillStyle='#ff9a3c';x.fill();x.lineWidth=1.6;x.stroke();
   x.beginPath();x.moveTo(32.5,51);x.quadraticCurveTo(33,51+L*.45,36,51+L*.62);x.quadraticCurveTo(39,51+L*.45,39.5,51);x.closePath();x.fillStyle='#ffe066';x.fill();x.lineWidth=3.2}
  H.f(()=>{x.moveTo(36,4);x.quadraticCurveTo(51,18,48,46);x.lineTo(24,46);x.quadraticCurveTo(21,18,36,4);x.closePath()});
  H.f(()=>{x.moveTo(24,36);x.lineTo(13,54);x.lineTo(24,48);x.closePath()});H.f(()=>{x.moveTo(48,36);x.lineTo(59,54);x.lineTo(48,48);x.closePath()});
  H.f(()=>H.R(30,46,12,6,2));x.globalAlpha=1;H.s(()=>H.C(36,25,5.4));H.k(()=>H.C(36,25,2.2));x.restore()};
}
/* logos v3 : Juno (lettres), Jupiter (planète), Prophet, chœur, Ambre, cordes, orgue, nappes, bulles */
{const PI=Math.PI,cl=v=>Math.max(0,Math.min(1,v)),ei=t=>t*t*(3-2*t),eo=t=>1-Math.pow(1-t,3),SN=Math.sin,e=q=>SN(PI*q);
 const kn=(x,H,cx,cy,r,a)=>{H.s(()=>H.C(cx,cy,r));x.lineWidth=1.8;H.s(()=>{x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)});x.lineWidth=3.2};
 const kb=(x,H,l,t,w,h,n)=>{H.f(()=>H.R(l,t,w,h,3));const u=w/n;x.lineWidth=2;for(let i=1;i<n;i++)H.s(()=>{x.moveTo(l+u*i,t+2);x.lineTo(l+u*i,t+h-2)});x.lineWidth=3.2;for(let i=0;i<n-1;i++)if(i%7!==2&&i%7!==6)H.k(()=>H.R(l+u*(i+1)-u*.27,t,u*.54,h*.58,1))};
 const note=(x,H,nx,ny,al)=>{if(al<=0)return;x.globalAlpha=Math.min(1,al);H.k(()=>x.ellipse(nx,ny,3,2.2,-.45,0,6.2832));x.lineWidth=2;H.s(()=>{x.moveTo(nx+2.6,ny-.6);x.lineTo(nx+2.6,ny-9.5);x.quadraticCurveTo(nx+5.8,ny-8.5,nx+5.3,ny-4.5)});x.lineWidth=3.2;x.globalAlpha=1};
 const hop=(q,a,b)=>{const t=cl((q-a)/(b-a));return t>0&&t<1?SN(PI*t):0};
 GL.juno=(x,H)=>{const q=H.q;H.f(()=>H.R(4,10,64,50,10));
  const j=hop(q,0,.5),u=hop(q,.4,.9),L1=()=>{x.moveTo(32,22);x.lineTo(32,41);x.quadraticCurveTo(32,52,22,52);x.quadraticCurveTo(14,52,14,44)},L2=()=>{x.moveTo(41,30);x.lineTo(41,43);x.quadraticCurveTo(41,52,49,52);x.quadraticCurveTo(57,52,57,43);x.moveTo(57,30);x.lineTo(57,52)};
  x.save();x.translate(36,31.5);x.scale(.91,.91);x.translate(-36,-37);
  [[L1,j],[L2,u]].forEach(([f,h])=>{x.save();x.translate(0,-9*h);x.lineWidth=6.5;x.strokeStyle=TH.ink;x.beginPath();f();x.stroke();x.lineWidth=3;x.strokeStyle='#fffef8';x.beginPath();f();x.stroke();x.restore()});
  x.restore();x.strokeStyle=TH.ink;
  x.lineWidth=2.4;H.s(()=>{x.moveTo(12,56);x.lineTo(60,56)});x.lineWidth=3.2;
  if(q>0){x.globalAlpha=e(q);H.k(()=>H.C(60,16,1.8));H.k(()=>H.C(12,16,1.8));x.globalAlpha=1}};
 GL.jupiter=(x,H)=>{const q=H.q,th=.7+2*PI*ei(q),my=SN(th),mx=36+31*Math.cos(th),mY=40+9*my,moon=()=>H.f(()=>H.C(mx,mY,4.2));
  if(my<0)moon();
  H.f(()=>H.C(36,36,20));x.save();x.beginPath();x.arc(36,36,20,0,6.2832);x.clip();x.lineWidth=2.6;x.globalAlpha=.5;
  [22,29,36,43,50].forEach((y,i)=>{const dy=2*SN(q*2*PI+i*1.3);x.beginPath();x.moveTo(14,y+dy);x.quadraticCurveTo(36,y+dy+4,58,y+dy);x.stroke()});
  x.globalAlpha=.85;const sx=34+14*ei(q);H.k(()=>x.ellipse(sx,42,5,3,0,0,6.2832));x.restore();x.globalAlpha=1;x.lineWidth=3.2;H.s(()=>H.C(36,36,20));
  if(my>=0)moon()};
 GL.prophet=(x,H)=>{const q=H.q,on=Math.floor(q*4.99);H.k(()=>H.R(3,8,8,52,3));H.k(()=>H.R(61,8,8,52,3));x.globalAlpha=.5;x.lineWidth=1.4;x.strokeStyle=TH.pn;[16,26,36,46,54].forEach(y=>{x.beginPath();x.moveTo(4.5,y);x.lineTo(9.5,y+1.5);x.moveTo(62.5,y+1.5);x.lineTo(67.5,y);x.stroke()});x.strokeStyle=TH.ink;x.globalAlpha=1;x.lineWidth=3.2;
  H.f(()=>H.R(11,8,50,30,1));for(let r=0;r<2;r++)for(let i=0;i<5;i++)kn(x,H,19+i*7.8,16+r*11,3,-2.3+(i+r*2)*.6+2.2*SN(PI*q)*SN(i*2.1+r*3+1));
  for(let i=0;i<5;i++){const lit=q>0&&i===on;H.s(()=>H.C(56,12+i*5.2,1.9));if(lit||(q===0&&i===0))H.k(()=>H.C(56,12+i*5.2,1.9))}
  kb(x,H,11,40,50,20,7)};
 const cho=GL.choir;GL.choir=(x,H)=>{const q=H.q,b=i=>-3.5*hop(q,i*.18,i*.18+.5);
  x.save();x.translate(0,b(1));H.f(()=>H.C(15,30,6.5));H.f(()=>{x.moveTo(3,58);x.bezierCurveTo(3,48,8,42,15,42);x.bezierCurveTo(20,42,24,44,26,47);x.lineTo(26,58);x.closePath()});x.restore();
  x.save();x.translate(0,b(2));H.f(()=>H.C(57,30,6.5));H.f(()=>{x.moveTo(69,58);x.bezierCurveTo(69,48,64,42,57,42);x.bezierCurveTo(52,42,48,44,46,47);x.lineTo(46,58);x.closePath()});x.restore();
  x.save();x.translate(0,b(0));const bd=()=>{x.moveTo(16,64);x.bezierCurveTo(16,48,25,40,36,40);x.bezierCurveTo(47,40,56,48,56,64);x.closePath()};
  x.beginPath();bd();x.fillStyle=TH.pn;x.fill();x.beginPath();x.arc(36,24,9.5,0,6.2832);x.fillStyle=TH.pn;x.fill();H.f(()=>H.C(36,24,9.5));H.f(bd);
  if(q>0){const m=e(cl(q*2.2));H.k(()=>x.ellipse(36,27,2.4,1+2.4*m,0,0,6.2832))}x.restore()};
 const am=GL.ambre;GL.ambre=(x,H)=>{const a=2*PI*ei(H.q),sx=Math.cos(a),g=Math.abs(sx)<.12?(sx<0?-.12:.12):sx;x.save();x.translate(36,36);x.scale(g,1);x.translate(-36,-36);am(x,H);x.restore();
  if(H.q>0){x.globalAlpha=e(H.q);x.lineWidth=2.2;H.s(()=>{x.moveTo(12,12);x.lineTo(12,20);x.moveTo(8,16);x.lineTo(16,16)});x.globalAlpha=1;x.lineWidth=3.2}};
 GL.strings=(x,H)=>{const q=H.q,v=e(q),bw=q>0?SN(q*PI*2):0;
  x.globalAlpha=.7;[26,36,46].forEach((a,i)=>H.s(()=>{for(let k=0;k<=24;k++){const py=8+k*56/24,dx=3.2*v*SN(k/24*PI)*SN(q*PI*14+i*2);k?x.lineTo(a+dx,py):x.moveTo(a+dx,py)}}));x.globalAlpha=1;
  x.save();x.translate(6*bw,-5*bw);H.f(()=>{x.moveTo(6,58);x.lineTo(62,16);x.lineTo(65,20);x.lineTo(9,62);x.closePath()});H.k(()=>H.C(8,60,4));x.restore()};
 const og=GL.organ;GL.organ=(x,H)=>{const q=H.q;og(x,H);[[1,0],[3,.28],[0,.52]].forEach(([i,d])=>{const t=cl((q-d)/.45);if(q>0&&t>0&&t<1){const h=[38,30,22,30,38][i];note(x,H,11+i*12.5+7*t+(i===3?3:0),58-h-6-24*t,SN(PI*t)*1.4)}})};
 GL.pad=(x,H)=>{const q=H.q,ph=2*PI*q,amp=7+5*e(q);[[22,1],[36,.75],[50,.5]].forEach(([y,a],j)=>{x.globalAlpha=a;H.s(()=>{for(let i=0;i<=40;i++){const px=8+i*1.4,py=y+SN(i/40*PI*2+ph*(j%2?-1:1)+j*.0)*amp*(1-.15*j);i?x.lineTo(px,py):x.moveTo(px,py)}})});x.globalAlpha=1;
  if(q>0){x.globalAlpha=.35*e(q);x.lineWidth=7;H.s(()=>{for(let i=0;i<=40;i++){const px=8+i*1.4,py=36+SN(i/40*PI*2+ph)*amp;i?x.lineTo(px,py):x.moveTo(px,py)}});x.globalAlpha=1;x.lineWidth=3.2}};
 GL.bulles=(x,H)=>{const q=H.q,fl=(a,b)=>-3.2*hop(q,a,b);
  x.save();x.translate(0,fl(0,.6));H.f(()=>H.C(26,44,17));x.lineWidth=2.2;H.s(()=>x.arc(26,44,10.5,3.5,4.6));x.restore();x.lineWidth=3.2;
  x.save();x.translate(0,fl(.15,.75));H.f(()=>H.C(51,22,11));x.lineWidth=2.2;H.s(()=>x.arc(51,22,6.5,3.5,4.6));x.restore();x.lineWidth=3.2;
  const pq=q<.45?0:q<.6?(q-.45)/.15:1;
  if(q>0&&q>=.45&&q<.6){const t=pq;x.globalAlpha=1-t;H.s(()=>H.C(52,56,7+6*t));x.lineWidth=2;for(let k=0;k<6;k++){const g=k*PI/3+.3;H.s(()=>{x.moveTo(52+Math.cos(g)*(11+5*t),56+Math.sin(g)*(11+5*t));x.lineTo(52+Math.cos(g)*(14+8*t),56+Math.sin(g)*(14+8*t))})}x.globalAlpha=1;x.lineWidth=3.2}
  else{const r=q<.6?7:7*eo(cl((q-.6)/.4));if(r>.5)H.f(()=>H.C(52,56,r))}
  const t=cl((q-.05)/.6);if(q>0&&t>0&&t<1){x.globalAlpha=SN(PI*t);H.s(()=>H.C(28+SN(t*9)*3,24-18*t,2.4));x.globalAlpha=1}};
}
/* logos v4 : piano, clavi, harpe, violon, guitare, sitar, pizz, lames, kalimba, flûte, didgeridoo, synthé, basse, laser, glitch, FX */
{const PI=Math.PI,cl=v=>Math.max(0,Math.min(1,v)),SN=Math.sin,CO=Math.cos,e=q=>SN(PI*q),ei=t=>t*t*(3-2*t);
 const note=(x,H,nx,ny,al)=>{if(al<=0)return;x.globalAlpha=Math.min(1,al);H.k(()=>x.ellipse(nx,ny,3,2.2,-.45,0,6.2832));x.lineWidth=2;H.s(()=>{x.moveTo(nx+2.6,ny-.6);x.lineTo(nx+2.6,ny-9.5);x.quadraticCurveTo(nx+5.8,ny-8.5,nx+5.3,ny-4.5)});x.lineWidth=3.2;x.globalAlpha=1};
 const nt=(x,H,q,d,x0,y0,dx,dy)=>{const t=cl((q-d)/.5);if(q>0&&t>0&&t<1)note(x,H,x0+dx*t,y0-dy*t,SN(PI*t)*1.4)};
 const env=(q,a,w)=>q>0?Math.max(0,1-Math.abs(q-a)/w):0;
 GL.epiano=(x,H)=>{const q=H.q,seq=[0,2,4,6,5,3],sl=Math.floor(q*6),u=q*6-sl,pr=q>0&&q<1?e(u):0,pi=seq[Math.min(5,sl)],u7=58/7;
  H.f(()=>H.R(7,16,58,40,6));if(q>0){x.globalAlpha=.3*pr;H.k(()=>H.R(7+pi*u7+1,40+pr*0,u7-2,16,2));x.globalAlpha=1}
  [1,2,3,4,5,6].forEach(i=>H.s(()=>{x.moveTo(7+i*u7,38);x.lineTo(7+i*u7,56)}));
  [1,2,4,5,6].forEach(i=>{const d=q>0&&(i===pi||i-1===pi||(i===pi+1))&&pr>.2?1.2*pr:0;H.k(()=>H.R(7+i*u7-3.4,16+d,6.8,23,2))});
  if(q>0)[0,.3,.6].forEach((d,k)=>nt(x,H,q,d*.9,14+k*16,14,6,22))};
 GL.clav=(x,H)=>{const q=H.q,ord=[0,3,1,5,2,6,4,3,0,5],sl=Math.floor(q*10),u=q*10-sl,pr=q>0&&q<1?e(u):0,pi=ord[Math.min(9,sl)],u7=58/7;
  H.f(()=>H.R(6,34,60,26,6));if(q>0){x.globalAlpha=.3*pr;H.k(()=>H.R(6+pi*u7+1.5,48,u7-1,12,2));x.globalAlpha=1}
  [1,2,3,4,5,6].forEach(i=>H.s(()=>{x.moveTo(6+i*u7+1,46);x.lineTo(6+i*u7+1,60)}));[1,2,4,5,6].forEach(i=>H.k(()=>H.R(6+i*u7-2,34,6,14,2)));
  H.f(()=>H.R(8,8,56,22,5));
  for(let i=0;i<5;i++){const yy=13+i*4;x.lineWidth=1.8;H.s(()=>{for(let k=0;k<=16;k++){const px=13+k*3.1,w=q>0?1.6*SN(q*PI*24+i*1.7)*e(q)*SN(k/16*PI):0;k?x.lineTo(px,yy+w):x.moveTo(px,yy+w)}})}x.lineWidth=3.2;
  const on=q>0?Math.floor(q*3.99)%2:0;H.k(()=>H.R(9,31,5,3,1));H.k(()=>H.R(on?58:55,31,5,3,1))};
 GL.harp=(x,H)=>{const q=H.q;
  H.f(()=>{x.moveTo(57,10);x.quadraticCurveTo(34,0,15,22);x.lineTo(27,62);x.lineTo(57,62);x.closePath()});
  const bx=t=>(1-t)*(1-t)*57+2*(1-t)*t*34+t*t*15,by=t=>(1-t)*(1-t)*10+2*(1-t)*t*0+t*t*22;
  for(let i=0;i<7;i++){const X=22+i*5.4;let t=0;for(let k=0;k<30;k++){t=k/30;if(bx(t)<=X)break}
   const y0=by(t)+2,y1=X<27?22+(X-15)*40/12-2:58,act=env(q,.12+i*.11,.2),dx=3*act*SN(q*PI*34+i);
   H.s(()=>{for(let k=0;k<=12;k++){const f=k/12,px=X+dx*SN(f*PI),py=y0+(y1-y0)*f;k?x.lineTo(px,py):x.moveTo(px,py)}})}
  if(q>0){nt(x,H,q,.05,10,26,2,18);nt(x,H,q,.4,56,34,4,24)}};
 const vi=GL.violin;GL.violin=(x,H)=>{const q=H.q,bw=q>0?8*SN(q*PI*3):0;
  H.rot(32+(q>0?1.2*SN(q*PI*20)*e(q):0),()=>{H.f(()=>H.R(33.5,8,5,24,2));H.f(()=>H.C(36,7,4));H.f(()=>{x.moveTo(36,26);x.bezierCurveTo(43,26,48,30,47,36);x.bezierCurveTo(46,40,43,41,43,44);x.bezierCurveTo(43,47,49,49,49,55);x.bezierCurveTo(49,61,43,66,36,66);x.bezierCurveTo(29,66,23,61,23,55);x.bezierCurveTo(23,49,29,47,29,44);x.bezierCurveTo(29,41,26,40,25,36);x.bezierCurveTo(24,30,29,26,36,26);x.closePath()});H.s(()=>{x.moveTo(31,55);x.lineTo(41,55);x.moveTo(30.5,45);x.lineTo(30.5,52);x.moveTo(41.5,45);x.lineTo(41.5,52)});
   x.lineWidth=1.4;H.s(()=>{x.moveTo(36,12);x.lineTo(36,56)});x.lineWidth=3.2;
   if(q>0){x.lineWidth=2.4;H.s(()=>{x.moveTo(15+bw,50);x.lineTo(59+bw,47)});x.lineWidth=1;H.s(()=>{x.moveTo(15+bw,51.4);x.lineTo(59+bw,48.4)});x.lineWidth=3.2}});
  if(q>0)nt(x,H,q,.2,8,30,2,16)};
 GL.guitar=(x,H)=>{const q=H.q,pk=q>0?SN(q*PI*3):0;
  H.rot(35,()=>{H.f(()=>H.R(33.5,8,5,26,1.5));H.f(()=>H.R(32,2,8,9,2));H.f(()=>{x.moveTo(36,30);x.bezierCurveTo(43,30,46,34,45,38);x.bezierCurveTo(44,42,42,43,42,46);x.bezierCurveTo(42,48,48,50,48,56);x.bezierCurveTo(48,63,43,67,36,67);x.bezierCurveTo(29,67,24,63,24,56);x.bezierCurveTo(24,50,30,48,30,46);x.bezierCurveTo(30,43,28,42,27,38);x.bezierCurveTo(26,34,29,30,36,30);x.closePath()});H.k(()=>H.C(36,50,5));H.s(()=>{x.moveTo(30.5,60);x.lineTo(41.5,60)});
   x.lineWidth=1.2;for(let i=0;i<4;i++){const sx=34.2+i*1.2,w=q>0?1.6*SN(q*PI*40+i)*e(q):0;H.s(()=>{x.moveTo(sx,12);x.quadraticCurveTo(sx+w,36,sx,60)})}x.lineWidth=3.2;
   if(q>0){const px=36+4.5*pk;H.k(()=>{x.moveTo(px-2.6,44);x.lineTo(px+2.6,44);x.lineTo(px,49.5);x.closePath()})}});
  if(q>0)nt(x,H,q,.15,10,24,3,16)};
 GL.sitar=(x,H)=>{const q=H.q;H.rot(30,()=>{H.f(()=>H.R(33.5,10,5,42,1.5));H.f(()=>H.C(36,13,5.5));H.f(()=>H.C(36,53,14));H.s(()=>H.C(36,53,6));[24,30,36,42].forEach(y=>H.s(()=>{x.moveTo(31.5,y);x.lineTo(40.5,y)}));
   x.lineWidth=1.3;[34.6,37.4].forEach((sx,i)=>{const bd=i?0:3.4*e(q)*(q>0?1:0),w=q>0?1.1*SN(q*PI*36+i)*e(q):0;H.s(()=>{x.moveTo(sx,16);x.quadraticCurveTo(sx+bd+w,34,sx,62)})});x.lineWidth=3.2;
   if(q>0)[0,.25,.5].forEach(d=>{const t=cl((q-d)/.5);if(t>0&&t<1){x.globalAlpha=.8*(1-t);x.lineWidth=2;H.s(()=>H.C(36,53,15+t*12));x.globalAlpha=1;x.lineWidth=3.2}})})};
 GL.pluck=(x,H)=>{const q=H.q,w=q>0?SN(q*PI*9)*(1-q)*.1:0;x.save();x.translate(36,62);x.scale(1+w,1-w*1.4);x.translate(-36,-62);
  H.f(()=>{x.moveTo(36,62);x.bezierCurveTo(10,42,12,12,36,10);x.bezierCurveTo(60,12,62,42,36,62)});H.s(()=>{x.moveTo(25,30);x.quadraticCurveTo(36,38,47,30)});x.restore();
  if(q>0){x.lineWidth=1.6;const sw=3*SN(q*PI*30)*(1-q);H.s(()=>{x.moveTo(8,38);x.quadraticCurveTo(36,38+sw*2,64,38)});x.lineWidth=3.2;nt(x,H,q,.1,52,20,6,14)}};
 GL.marimba=(x,H)=>{const q=H.q,hs=[44,38,32,26,20],ord=[1,3,0,2,4,2],sl=Math.floor(q*6),u=q*6-sl,i0=ord[Math.min(5,sl)];
  H.s(()=>{x.moveTo(4,28);x.lineTo(68,28);x.moveTo(4,48);x.lineTo(68,48)});
  hs.forEach((h,i)=>{const hit=q>0&&i===i0&&u>.4&&u<.8?1.6*SN((u-.4)/.4*PI):0;H.f(()=>H.R(7+i*12.6,38-h/2-hit*0,9.4,h,3));if(hit){x.globalAlpha=.3;H.k(()=>H.R(7+i*12.6,38-h/2,9.4,h,3));x.globalAlpha=1}});
  if(q>0){const bx=7+i0*12.6+4.7,top=38-hs[i0]/2,by=top-3-15*Math.abs(CO(PI*u));x.lineWidth=2;H.s(()=>{x.moveTo(bx,by);x.lineTo(bx+13,by-17)});x.lineWidth=3.2;H.k(()=>H.C(bx,by,3.3))}};
 GL.kalimba=(x,H)=>{const q=H.q;H.f(()=>H.R(12,8,48,56,11));
  [22,29,36,43,50].forEach((a,i)=>{const en=[34,40,46,40,34][i],o=[.1,.3,.5,.2,.4][i],u=cl((q-o)/.4),dp=q>0&&u>0&&u<.5?6*SN(u*2*PI*.5*1):0,vb=q>0&&u>=.5&&u<1?2.4*SN(u*50)*(1-u)*2:0;
   H.s(()=>{x.moveTo(a,15);x.quadraticCurveTo(a+vb*.6,(15+en)/2,a+vb,en+dp*.3)});if(q>0&&u>0&&u<.55)H.k(()=>H.C(a,en+dp-1,3.2))});
  H.s(()=>{x.moveTo(17,46);x.lineTo(55,46)});H.s(()=>H.C(36,56,3.2));if(q>0)nt(x,H,q,.2,58,24,4,18)};
 GL.flute=(x,H)=>{const q=H.q,bx=6+60*q,ia=Math.max(0,Math.min(4,Math.floor((bx-8)/12.4)));
  [46,40,34,28,22].forEach((h,i)=>{const on=q>0&&i===ia;H.f(()=>H.R(8+i*12.4,on?10.5:12,10,h,3.5));if(on){x.globalAlpha=.28;H.k(()=>H.R(8+i*12.4,10.5,10,h,3.5));x.globalAlpha=1}});H.k(()=>H.R(4,30,64,7,3.5));
  if(q>0){x.globalAlpha=e(q);x.lineWidth=2;[0,3.4].forEach(o=>H.s(()=>{for(let k=0;k<=10;k++){const px=bx-10+k*2,py=5+o*.55+SN(k*.9+q*30)*1.4;k?x.lineTo(px,py):x.moveTo(px,py)}}));x.globalAlpha=1;x.lineWidth=3.2;nt(x,H,q,.45,28,12,10,6)}};
 GL.didj=(x,H)=>{const q=H.q;H.rot(-48+(q>0?1.6*SN(q*PI*18)*e(q):0),()=>{H.f(()=>{x.moveTo(32,8);x.lineTo(40,8);x.lineTo(44,64);x.lineTo(28,64);x.closePath()});H.k(()=>H.R(30.5,3,11,6,2.5));[22,38,52].forEach(y=>{const d=(y-8)*4/56;H.s(()=>{x.moveTo(32-d,y);x.lineTo(40+d,y)})})});
  if(q>0){[0,.22,.44].forEach(d=>{const t=cl((q-d)/.56);if(t>0&&t<1){x.globalAlpha=.9*(1-t);x.lineWidth=2.2;H.s(()=>x.arc(55,54,6+t*14,-.2,1.5));x.globalAlpha=1;x.lineWidth=3.2}});
   const pu=e(cl(q*2));x.globalAlpha=.8*pu;H.s(()=>H.C(11,13,2+2*pu));x.globalAlpha=1}};
 GL.synth=(x,H)=>{const q=H.q;H.f(()=>H.R(6,14,60,44,9));x.save();x.beginPath();x.rect(11,22,50,30);x.clip();const off=q*16,sh=Math.floor(q*3)%3,sq=q>0&&sh===1,tr=q>0&&sh===2;
  x.beginPath();for(let k=-2;k<6;k++){const X=14+k*16-off;if(sq){x.moveTo(X,46);x.lineTo(X,26);x.lineTo(X+8,26);x.lineTo(X+8,46);x.lineTo(X+16,46)}else if(tr){x.moveTo(X,46);x.lineTo(X+8,26);x.lineTo(X+16,46)}else{x.moveTo(X,46);x.lineTo(X+13,26);x.lineTo(X+13,46)}}x.stroke();x.restore();
  if(q>0){x.globalAlpha=e(q);H.k(()=>H.C(56,19,1.8));x.globalAlpha=1}};
 GL.bass=(x,H)=>{const q=H.q,pm=q>0?.12*SN(q*PI*9)*e(q):0,jx=q>0?SN(q*PI*30)*.8*e(q):0;x.save();x.translate(jx,0);
  H.f(()=>H.R(13,7,46,58,9));H.f(()=>H.C(36,41,15*(1+pm)));H.k(()=>H.C(36,41,5.5*(1-pm)));const tw=q>0&&SN(q*PI*9)>0;H.s(()=>H.C(36,19,3.5));if(tw)H.k(()=>H.C(36,19,2));x.restore();
  if(q>0)[0,.25].forEach(d=>{const t=cl((q-d)/.6);if(t>0&&t<1){x.globalAlpha=.9*(1-t);x.lineWidth=2.2;const r=2+t*5;H.s(()=>x.arc(62,41,r,-1.2,1.2));H.s(()=>x.arc(10,41,r,PI-1.2,PI+1.2));x.globalAlpha=1;x.lineWidth=3.2}})};
 GL.laser=(x,H)=>{const q=H.q,j=q>0?SN(q*PI*40)*1.3*e(q):0,sc=1+.12*e(q);x.save();x.translate(36+j,36);x.scale(sc,sc);x.translate(-36,-36);
  H.f(()=>{x.moveTo(41,6);x.lineTo(17,38);x.lineTo(32,38);x.lineTo(26,66);x.lineTo(55,30);x.lineTo(40,30);x.closePath()});x.restore();
  if(q>0){[[14,.0],[36,.18],[58,.36]].forEach(([y,d])=>{const t=cl((q-d)/.5);if(t>0&&t<1){x.globalAlpha=SN(PI*t);x.lineWidth=2.4;H.s(()=>{x.moveTo(-6+t*84,y);x.lineTo(-6+t*84-12,y)});x.globalAlpha=1;x.lineWidth=3.2}});
   x.globalAlpha=e(q)*.8;x.lineWidth=2;[[41,6,-4,-5],[26,66,4,5],[55,30,5,-3],[17,38,-5,1]].forEach(([a,b,dx,dy])=>H.s(()=>{x.moveTo(a+dx,b+dy);x.lineTo(a+dx*2,b+dy*2)}));x.globalAlpha=1;x.lineWidth=3.2}};
 GL.glitch=(x,H)=>{const q=H.q,st=Math.floor(q*10),rows=[[8,14,28,44,20],[14,30,20,40,24],[8,46,16,30,34]],hs=(a,b)=>((a*7+b*13+3)%5-2)*3.2*(q>0?1:0)*(1-q*q);
  rows.forEach((r,i)=>{const d=hs(st,i);H.f(()=>H.R(r[0]+d,r[1],r[2],10,2));H.f(()=>H.R(r[3]-d*.7,r[1],r[4],10,2))});
  const fl=q>0?st%2:0;H.k(()=>H.R(40+(fl?3:0),18,6,4,1));H.k(()=>H.R(30-(fl?4:0),34,5,4,1));H.k(()=>H.R(22+(fl?5:0),50,5,4,1));
  if(q>0&&st%3===1){x.globalAlpha=.5;H.k(()=>H.R(4,24+st%2*16,64,2.4,1));x.globalAlpha=1}};
 GL.fxbox=(x,H)=>{const q=H.q,r=8+2.6*e(cl(q*1.6));H.f(()=>H.R(14,6,44,60,7));
  [[28,22],[44,22]].forEach(([cx,cy],i)=>{H.s(()=>H.C(cx,cy,5));const a=-2.2+(i?-1:1)*4*ei(q)+.3;x.lineWidth=1.8;H.s(()=>{x.moveTo(cx,cy);x.lineTo(cx+CO(a)*4.6,cy+SN(a)*4.6)});x.lineWidth=3.2});
  H.k(()=>H.C(36,48,r));if(q>0){const t=cl((q-.1)/.8);x.globalAlpha=.9*(1-t);x.lineWidth=2;H.s(()=>H.C(36,48,9+t*14));x.globalAlpha=1;x.lineWidth=3.2}
  H.s(()=>{x.moveTo(24,36);x.lineTo(48,36)});if(q>0)H.k(()=>H.C(24+24*ei(q),36,2.6))};
}
/* logos v5 : Prophet allégé, Ambre en 3D */
{const PI=Math.PI,cl=v=>Math.max(0,Math.min(1,v)),SN=Math.sin,CO=Math.cos,e=q=>SN(PI*q),ei=t=>t*t*(3-2*t);
 const note=(x,H,nx,ny,al)=>{if(al<=0)return;x.globalAlpha=Math.min(1,al);H.k(()=>x.ellipse(nx,ny,3,2.2,-.45,0,6.2832));x.lineWidth=2;H.s(()=>{x.moveTo(nx+2.6,ny-.6);x.lineTo(nx+2.6,ny-9.5);x.quadraticCurveTo(nx+5.8,ny-8.5,nx+5.3,ny-4.5)});x.lineWidth=3.2;x.globalAlpha=1};
 GL.prophet=(x,H)=>{const q=H.q,pr=q>0?e(cl(q*1.4)):0;
  H.f(()=>H.R(6,10,60,24,4));
  [0,1,2,3].forEach(i=>{const cx=16.5+i*13,cy=22,a=-2.3+i*.8+2.4*e(q)*SN(i*1.9+1.2);H.s(()=>H.C(cx,cy,4.2));x.lineWidth=2;H.s(()=>{x.moveTo(cx,cy);x.lineTo(cx+CO(a)*4.2,cy+SN(a)*4.2)});x.lineWidth=3.2});
  H.f(()=>H.R(6,38,60,24,3));x.lineWidth=2;for(let i=1;i<6;i++)H.s(()=>{x.moveTo(6+i*10,40);x.lineTo(6+i*10,60)});x.lineWidth=3.2;
  [0,1,3,4].forEach(i=>H.k(()=>H.R(6+(i+1)*10-3,38,6,14,1.4)));
  if(q>0)[0,2,4].forEach(j=>{x.globalAlpha=.32*pr;H.k(()=>H.R(8+j*10,54,6,7,1.5));x.globalAlpha=1});
  if(q>0){nt(x,H,q,0,28,34,2,16);nt(x,H,q,.2,44,34,4,18)}};
 const nt=(x,H,q,d,x0,y0,dx,dy)=>{const t=cl((q-d)/.55);if(q>0&&t>0&&t<1)note(x,H,x0+dx*t,y0-dy*t,SN(PI*t)*1.4)};
 GL.ambre=(x,H)=>{const q=H.q,th=2*PI*ei(q),T=.3,cT=CO(T),sT=SN(T),cy=34,R=32,r=19;
  const ring=(rr,y)=>{const o=[];for(let i=0;i<8;i++){const a=i*PI/4+PI/8+th;o.push([rr*SN(a),y,rr*CO(a)])}return o},tb=ring(r,22-cy),gr=ring(R,0),cu=[0,64-cy,0];
  const pj=v=>[36+v[0],cy+v[1]*cT+v[2]*sT],dz=v=>v[2]*cT-v[1]*sT,faces=[];
  faces.push({v:tb});for(let i=0;i<8;i++){const j=(i+1)%8;faces.push({v:[tb[i],tb[j],gr[j],gr[i]]});faces.push({v:[gr[i],gr[j],cu]})}
  faces.forEach(f=>{f.z=f.v.reduce((a,v)=>a+dz(v),0)/f.v.length;f.p=f.v.map(pj)});faces.sort((a,b)=>a.z-b.z);
  faces.forEach(f=>{const path=()=>{f.p.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath()};x.beginPath();path();x.fillStyle=TH.pn;x.fill();H.f(path);const sh=Math.max(0,Math.min(.2,.2*(1-(f.z+30)/60)));if(sh>.01){x.beginPath();path();x.globalAlpha=sh;x.fillStyle=TH.ink;x.fill();x.globalAlpha=1}});
  x.lineWidth=2.4;const sp=.55+.45*e(q);x.globalAlpha=sp;H.s(()=>{x.moveTo(60,3);x.lineTo(60,13);x.moveTo(55,8);x.lineTo(65,8)});x.globalAlpha=1;x.lineWidth=3.2};
}
/* CS-80 : rangée de boutons colorés façon panneau d'origine, qui sautent l'un après l'autre */
{const PI=Math.PI,SN=Math.sin,cl=v=>Math.max(0,Math.min(1,v)),e=q=>SN(PI*q),ei=t=>t*t*(3-2*t);
 GL.cs80=(x,H)=>{const q=H.q,rb=q>0?10+46*(q<.5?ei(q*2):1-ei(q*2-1)):10;
  H.f(()=>H.R(3,6,66,34,4));
  for(let g=0;g<2;g++)for(let i=0;i<6;i++){const b=[14,23,18,25,16,22][i],y=b+(g?-1:1)*4*SN(q*PI*2+i)*e(q),px=10+g*31+i*4.8;x.lineWidth=2;H.s(()=>{x.moveTo(px,9);x.lineTo(px,30)});x.lineWidth=3.2;H.k(()=>H.R(px-1.9,y-1.7,3.8,3.4,.8))}
  const C=['#ffd23f','#ffffff','#e5484d','#3fb950','#ffd23f','#e5484d','#ffffff','#3fb950'];
  C.forEach((col,i)=>{const t=cl((q-i*.07)/.3),hp=q>0&&t>0&&t<1?SN(PI*t):0,sq=1-.18*hp,bx=7+i*7.6,by=32.6-5*hp;x.save();x.translate(bx+2.8,by+3.5);x.scale(1+.15*hp,sq);x.translate(-2.8,-3.5);x.beginPath();H.R(0,0,5.6,5,1.1);x.fillStyle=col;x.fill();x.lineWidth=1.7;x.stroke();x.restore();x.lineWidth=3.2});
  x.globalAlpha=1;x.lineWidth=3.2;
  H.f(()=>H.R(3,42,66,14,3));for(let i=1;i<7;i++){x.lineWidth=2;H.s(()=>{x.moveTo(3+i*66/7,44);x.lineTo(3+i*66/7,54)})}x.lineWidth=3.2;
  H.f(()=>H.R(6,59,60,5,2.5));H.k(()=>H.C(6+rb,61.5,2.6))}}
/* Minimoog : caisse en bois, panneau noir à potards blancs, interrupteurs rouges, molettes et clavier */
{const PI=Math.PI,SN=Math.sin,CO=Math.cos,cl=v=>Math.max(0,Math.min(1,v)),e=q=>SN(PI*q);
 GL.moog=(x,H)=>{const q=H.q;
  H.f(()=>H.R(3,5,66,31,4));
  x.save();x.globalAlpha=.88;H.k(()=>H.R(7,9,58,23,2));x.restore();x.globalAlpha=1;
  const kn=(cx,cy,r,a)=>{x.beginPath();x.arc(cx,cy,r,0,6.2832);x.fillStyle=TH.pn;x.fill();x.lineWidth=1.5;x.strokeStyle=TH.ink;x.stroke();x.lineWidth=1.6;x.strokeStyle=TH.ink;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+CO(a)*r*.9,cy+SN(a)*r*.9);x.stroke();x.lineWidth=3.2};
  for(let i=0;i<6;i++)kn(14+i*8.6,16,2.5,-2.2+i*.75+1.9*e(q)*SN(i*1.7+1));
  for(let i=0;i<4;i++)kn(21+i*10,26,2.5,-1.9+i*.9+1.9*e(q)*SN(i*2.3+.5));
  [[10,24],[10,28.5]].forEach(([sx,sy],i)=>{const d=q>0?2*SN(q*PI*2+i*2)*e(q):0;x.fillStyle='#e5484d';x.fillRect(sx-2,sy-1.3+d,4,2.6);x.lineWidth=1.2;x.strokeStyle=TH.pn;x.strokeRect(sx-2,sy-1.3+d,4,2.6)});
  x.lineWidth=3.2;
  H.f(()=>H.R(3,38,66,22,3));
  /* molettes */
  const wy=SN(q*PI*2)*2.6*e(q);H.f(()=>H.R(6,41,5.4,15,2.7));H.f(()=>H.R(13,41,5.4,15,2.7));x.lineWidth=1.6;H.s(()=>{x.moveTo(7.2,47.5+wy);x.lineTo(10.2,47.5+wy);x.moveTo(14.2,49.5-wy);x.lineTo(17.2,49.5-wy)});x.lineWidth=3.2;
  /* clavier */
  const l=22,w=44,n=7,u=w/n;for(let i=1;i<n;i++){x.lineWidth=1.8;H.s(()=>{x.moveTo(l+u*i,46);x.lineTo(l+u*i,58)})}x.lineWidth=3.2;[0,1,3,4,5].forEach(i=>H.k(()=>H.R(l+u*(i+1)-2,41.5,4,8.5,.9)));
  const pr=q>0?e(cl(q*1.3)):0;if(q>0)[0,3,5].forEach(j=>{x.globalAlpha=.3*pr;H.k(()=>H.R(l+u*j+.6,50.5,u-1.2,7,1));x.globalAlpha=1})}}
/* nouveaux synthés : MS-20 (câble de patch qui se balance), ARP 2600 (curseurs, câbles, S&H), Polysix (LED d'ensemble) et Voix (bouche qui chante) */
{const PI=Math.PI,SN=Math.sin,CO=Math.cos,cl=v=>Math.max(0,Math.min(1,v)),e=q=>SN(PI*q);
 const kn=(x,H,cx,cy,r,a)=>{H.s(()=>H.C(cx,cy,r));x.lineWidth=1.8;H.s(()=>{x.moveTo(cx,cy);x.lineTo(cx+CO(a)*r,cy+SN(a)*r)});x.lineWidth=3.2};
 const kb=(x,H,l,t,w,h,n)=>{H.f(()=>H.R(l,t,w,h,3));const u=w/n;x.lineWidth=2;for(let i=1;i<n;i++)H.s(()=>{x.moveTo(l+u*i,t+2);x.lineTo(l+u*i,t+h-2)});x.lineWidth=3.2;for(let i=0;i<n-1;i++)if(i%7!==2&&i%7!==6)H.k(()=>H.R(l+u*(i+1)-u*.27,t,u*.54,h*.58,1))};
 const cable=(x,H,x0,y0,x1,y1,sag,col)=>{x.save();x.strokeStyle=col;x.lineWidth=2.4;x.beginPath();x.moveTo(x0,y0);x.bezierCurveTo(x0,y0+sag,x1,y1+sag,x1,y1);x.stroke();x.restore();x.lineWidth=3.2};
 GL.ms20=(x,H)=>{const q=H.q,sw=q>0?SN(q*PI*3)*e(q):0;H.f(()=>H.R(3,5,66,33,4));
  kn(x,H,13,15,4.8,-2.2+1.7*e(q));kn(x,H,27,15,4.8,-1.4-1.9*e(q));for(let i=0;i<4;i++)kn(x,H,11+i*8,29,2.2,-2+i*.9+1.5*e(q)*SN(i+1));
  for(let j=0;j<2;j++)for(let i=0;i<3;i++){x.beginPath();x.arc(46+i*9,12+j*17,1.9,0,6.2832);x.fillStyle=TH.ink;x.fill()}
  cable(x,H,46,12,64,29,6+5*sw,'#e5484d');cable(x,H,55,12,46,29,5-4*sw,'#4a90d9');
  kb(x,H,3,40,66,19,7)};
 GL.arp2600=(x,H)=>{const q=H.q,sw=q>0?SN(q*PI*2.5)*e(q):0;H.f(()=>H.R(3,6,66,34,4));
  for(let i=0;i<8;i++){const px=10+i*7.4,y=[20,28,16,30,22,26,18,29][i]+5*SN(q*PI*2+i)*e(q);x.lineWidth=2;H.s(()=>{x.moveTo(px,15);x.lineTo(px,36)});x.lineWidth=3.2;H.k(()=>H.R(px-2.4,y-1.8,4.8,3.6,.8))}
  cable(x,H,12,10,36,10,7+4*sw,'#e5484d');cable(x,H,38,10,62,10,6-3*sw,'#4a90d9');
  [[58,36],[64,36]].forEach(([lx,ly],i)=>{const on=q>0&&SN(q*38+i*2.4)>0;x.beginPath();x.arc(lx,ly,1.7,0,6.2832);x.fillStyle=on?'#e5484d':TH.pn;x.fill();x.lineWidth=1.4;x.stroke()});x.lineWidth=3.2;
  kb(x,H,3,42,66,17,7)};
 GL.polysix=(x,H)=>{const q=H.q,on=Math.floor(q*6.99);H.f(()=>H.R(3,6,66,28,4));
  for(let i=0;i<9;i++){const px=10+i*6.6,y=[18,24,15,26,20,23,17,25,21][i]+4*SN(q*PI*2+i*.9)*e(q);x.lineWidth=2;H.s(()=>{x.moveTo(px,12);x.lineTo(px,28)});x.lineWidth=3.2;H.k(()=>H.R(px-2.1,y-1.6,4.2,3.2,.8))}
  for(let i=0;i<6;i++){x.beginPath();x.arc(13+i*6.4,37,1.9,0,6.2832);x.fillStyle=(q>0&&i===on)?'#e5484d':TH.pn;x.fill();x.lineWidth=1.4;x.stroke()}x.lineWidth=3.2;
  H.f(()=>H.R(50,34,14,6,2));if(q>0){x.globalAlpha=.5+.5*SN(q*30);H.k(()=>H.R(52,35.5,10,3,1));x.globalAlpha=1}
  kb(x,H,3,43,66,16,7)};
 GL.vox=(x,H)=>{const q=H.q,o=q>0?Math.abs(SN(q*PI*3)):0,ry=7+10*o,rx=22-7*o;
  H.f(()=>x.ellipse(36,36,rx+5,ry+4.5,0,0,6.2832));
  x.beginPath();x.ellipse(36,36,rx,ry,0,0,6.2832);x.fillStyle=TH.ink;x.fill();
  x.save();x.beginPath();x.ellipse(36,36,rx,ry,0,0,6.2832);x.clip();x.fillStyle=TH.pn;x.fillRect(36-rx*.7,36-ry-1,rx*1.4,Math.min(ry*.45,6));x.fillStyle='#e5484d';x.beginPath();x.ellipse(36,36+ry*.9,rx*.55,ry*.55,0,0,6.2832);x.fill();x.restore();
  if(q>0)[0,.2,.4].forEach(d=>{const t=cl((q-d)/.55);if(t>0&&t<1){x.globalAlpha=.9*(1-t);x.lineWidth=2.2;H.s(()=>x.arc(36,36,rx+9+t*10,-.55,.55));H.s(()=>x.arc(36,36,rx+9+t*10,PI-.55,PI+.55));x.globalAlpha=1;x.lineWidth=3.2}});
  x.lineWidth=3.2}}
/* Odyssey (rangée de curseurs à capuchons colorés, liserés orange/noir) et DX7 (écran LCD avec schéma d'opérateurs qui se réorganise, boutons, curseur de données, clavier) */
{const PI=Math.PI,SN=Math.sin,cl=v=>Math.max(0,Math.min(1,v)),e=q=>SN(PI*q),ei=t=>t*t*(3-2*t),eb=(t,c)=>1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2);
 const kb=(x,H,l,t,w,h,n)=>{H.f(()=>H.R(l,t,w,h,3));const u=w/n;x.lineWidth=2;for(let i=1;i<n;i++)H.s(()=>{x.moveTo(l+u*i,t+2);x.lineTo(l+u*i,t+h-2)});x.lineWidth=3.2;for(let i=0;i<n-1;i++)if(i%7!==2&&i%7!==6)H.k(()=>H.R(l+u*(i+1)-u*.27,t,u*.54,h*.58,1))};
 const box=(x,H,l,t,w,h,col)=>{x.beginPath();H.R(l,t,w,h,1);x.fillStyle=col;x.fill();x.lineWidth=1.3;x.stroke();x.lineWidth=3.2};
 GL.odyssey=(x,H)=>{const q=H.q,C=['#f08a24','#fffef8','#2a2a35'];H.f(()=>H.R(3,5,66,35,4));
  for(let i=0;i<11;i++){const px=9.2+i*5.36,y=[15,24,13,26,18,22,12,25,17,23,14][i]+6*SN(q*PI*2.4+i*.8)*e(q);x.lineWidth=1.8;H.s(()=>{x.moveTo(px,9);x.lineTo(px,28)});x.lineWidth=3.2;box(x,H,px-2,y-2.4,4,4.8,C[i%3])}
  for(let i=0;i<6;i++){const d=q>0?-2*Math.max(0,SN(q*PI*3-i*.6))*e(q):0;box(x,H,8+i*5.4,31+d,3.6,4.2,i%2?'#f08a24':TH.pn)}
  x.save();x.lineWidth=1.8;x.strokeStyle='#f08a24';H.s(()=>{x.moveTo(6,37);x.lineTo(66,37)});x.strokeStyle=TH.ink;x.restore();x.lineWidth=3.2;
  kb(x,H,3,43,66,17,7)};
 GL.dx7=(x,H)=>{const q=H.q,s=q<.3?ei(q/.3):q<.5?1:1-eb(cl((q-.5)/.4),3),L=(a,b)=>a+(b-a)*s,on=Math.floor(q*7.99);
  H.f(()=>H.R(3,5,66,37,4));
  /* écran LCD avec mini schéma d'opérateurs */
  x.beginPath();H.R(7,9,34,16,2);x.fillStyle='#e3ebd1';x.fill();x.lineWidth=1.8;x.stroke();
  const ax=L(17,28),bx=L(17,10),cx=L(29,20),ay=11.5,by=18.5;
  x.lineWidth=1.2;x.globalAlpha=1-.8*cl(Math.abs(s)*3);H.s(()=>{x.moveTo(ax+4,ay+3.4);x.lineTo(bx+4,by);x.moveTo(bx+8,by+1.7);x.lineTo(cx,by+1.7)});x.globalAlpha=1;
  box(x,H,ax,ay,8,3.4,'#fffef8');box(x,H,bx,by,8,3.4,'#fffef8');box(x,H,cx,by,6,3.4,'#fffef8');
  /* données : curseur vertical */
  const sy=17+6*SN(q*PI*2)*e(q);x.lineWidth=1.8;H.s(()=>{x.moveTo(60,9);x.lineTo(60,25)});x.lineWidth=3.2;box(x,H,57,sy-2.2,6,4.4,'#fffef8');
  /* touches de fonction qui s'allument */
  for(let i=0;i<8;i++)box(x,H,7+i*6.6,29,4.6,4.2,(q>0&&i===on)?'#e5484d':(i<2?'#ffd23f':'#fffef8'));
  x.lineWidth=3.2;H.s(()=>{x.moveTo(46,15);x.lineTo(52,15);x.moveTo(46,19);x.lineTo(52,19)});
  kb(x,H,3,44,66,16,7)}}
/* logos v6 : Taurus (pédalier en perspective), Laser (pistolet à rayons), Glitch (décalage RVB), FX (pédale d'effet), Synthé (écran + clavier), Basse (enceinte) */
{const PI=Math.PI,SN=Math.sin,CO=Math.cos,cl=v=>Math.max(0,Math.min(1,v)),e=q=>SN(PI*q),ei=t=>t*t*(3-2*t);
 const kn=(x,H,cx,cy,r,a)=>{H.s(()=>H.C(cx,cy,r));x.lineWidth=1.8;H.s(()=>{x.moveTo(cx,cy);x.lineTo(cx+CO(a)*r,cy+SN(a)*r)});x.lineWidth=3.2};
 GL.taurus=(x,H)=>{const q=H.q,on=Math.floor(q*6.99);
  H.f(()=>H.R(8,5,56,16,4));for(let i=0;i<3;i++)kn(x,H,18+i*10,13,3.2,-2.2+i*.9+1.5*e(q)*SN(i+2));x.beginPath();x.arc(52,13,1.9,0,6.2832);x.fillStyle=(q>0&&SN(q*30)>0)?'#e5484d':TH.pn;x.fill();x.lineWidth=1.4;x.stroke();x.lineWidth=3.2;
  const pedal=(i,dy,blk)=>{const c=i-6,tx=36+c*3.3,bx=36+c*5.2,tw=blk?1.6:1.9,bw=blk?2.3:2.7,y0=blk?30:27+dy,y1=blk?50+dy*.6:63+dy*.5;H[blk?'k':'f'](()=>{x.moveTo(tx-tw,y0);x.lineTo(tx+tw,y0);x.lineTo(bx+bw,y1);x.lineTo(bx-bw,y1);x.closePath()})};
  for(let i=0;i<13;i++)if(![1,3,6,8,10].includes(i)){const k=[0,2,4,5,7,9,11,12].indexOf(i);pedal(i,q>0&&k===on?3.2*e(q*7%1):0,false)}
  [1,3,6,8,10].forEach(i=>pedal(i,0,true))};
 GL.laser=(x,H)=>{const q=H.q,rc=q>0?-3*Math.max(0,SN(q*PI*5))*(1-q):0;
  x.save();x.translate(rc,0);H.f(()=>{x.moveTo(8,30);x.lineTo(44,30);x.quadraticCurveTo(50,30,50,36);x.lineTo(50,38);x.lineTo(34,38);x.lineTo(30,56);x.quadraticCurveTo(29,60,24,60);x.lineTo(20,60);x.quadraticCurveTo(16,60,17,55);x.lineTo(21,38);x.lineTo(8,38);x.quadraticCurveTo(4,38,4,34);x.quadraticCurveTo(4,30,8,30);x.closePath()});
  H.k(()=>H.R(10,32,22,3,1.5));H.s(()=>{x.moveTo(40,34);x.lineTo(46,34)});H.f(()=>H.C(27,45,2.6));x.restore();
  const t=q>0?cl(q*1.2):0;if(q>0)[[34,0],[40,.12],[46,.24]].forEach(([y,d],i)=>{const u=cl((q-d)/.65);if(u>0&&u<1){x.globalAlpha=SN(PI*u);x.strokeStyle='#e5484d';x.lineWidth=3;x.beginPath();x.moveTo(52+u*26,y-2+i*1.2);x.lineTo(52+u*26+10,y-2+i*1.2);x.stroke();x.strokeStyle=TH.ink;x.globalAlpha=1;x.lineWidth=3.2}});
  x.globalAlpha=q>0?e(cl(q*2)):1;x.beginPath();x.arc(52,34,3.2+4*(q>0?e(cl(q*2)):0),0,6.2832);x.fillStyle='#ffd23f';x.fill();x.lineWidth=1.6;x.stroke();x.globalAlpha=1;x.lineWidth=3.2};
 GL.glitch=(x,H)=>{const q=H.q,st=Math.floor(q*10),hs=(a,b)=>((a*7+b*13+3)%5-2)*2.6*(q>0?1:0)*(1-q*q);
  const rows=[[6,12,38,10],[6,25,24,10],[6,38,44,10],[6,51,30,10]];
  rows.forEach((r,i)=>{const d=hs(st,i);x.save();x.globalAlpha=.8;x.fillStyle='#4fd4ff';x.fillRect(r[0]+d-2,r[1]-1.5,r[2],r[3]);x.fillStyle='#e5484d';x.fillRect(r[0]+d+2,r[1]+1.5,r[2],r[3]);x.restore();H.f(()=>H.R(r[0]+d,r[1],r[2],r[3],2))});
  [[50,16,14,5],[36,29,16,5],[56,42,10,5],[40,55,22,5]].forEach(([a,b,c,d],i)=>{const o=hs(st,i+4);H.k(()=>H.R(a+o,b,c,d,1))});
  if(q>0&&st%3===1){x.globalAlpha=.55;H.k(()=>H.R(3,26+st%3*10,66,2.6,1));x.globalAlpha=1}};
 GL.fxbox=(x,H)=>{const q=H.q,r=7+2.6*e(cl(q*1.6));
  H.f(()=>H.R(14,5,44,61,7));x.beginPath();H.R(18,9,36,9,3);x.fillStyle=TH.ink;x.globalAlpha=.85;x.fill();x.globalAlpha=1;
  x.beginPath();x.arc(26,13.5,1.7,0,6.2832);x.fillStyle=(q>0&&SN(q*26)>0)?'#e5484d':'#6a6f86';x.fill();
  [[27,28],[45,28]].forEach(([cx,cy],i)=>{kn(x,H,cx,cy,5.4,-2.2+(i?-1:1)*4*ei(q)+.3)});
  H.k(()=>H.C(36,47,r));x.beginPath();x.arc(36,47,r-2.8,0,6.2832);x.fillStyle=TH.pn;x.globalAlpha=.8;x.fill();x.globalAlpha=1;
  if(q>0){const t=cl((q-.1)/.8);x.globalAlpha=.9*(1-t);x.lineWidth=2;H.s(()=>H.C(36,47,9+t*14));x.globalAlpha=1;x.lineWidth=3.2}
  x.lineWidth=2;H.s(()=>{x.moveTo(14,60);x.lineTo(8,60);x.moveTo(58,60);x.lineTo(64,60)});x.lineWidth=3.2};
 GL.synth=(x,H)=>{const q=H.q,off=q*16;H.f(()=>H.R(5,8,62,30,7));
  x.beginPath();H.R(10,12,34,16,2);x.fillStyle='#e3ebd1';x.fill();x.lineWidth=1.8;x.stroke();x.save();x.beginPath();x.rect(11,13,32,14);x.clip();x.beginPath();for(let k=-2;k<5;k++){const X=14+k*16-off;x.moveTo(X,25);x.lineTo(X+13,15);x.lineTo(X+13,25)}x.lineWidth=1.8;x.stroke();x.restore();
  for(let i=0;i<3;i++)kn(x,H,52+i*0,14+i*7.5,0,0);
  [[52,16],[59,16],[52,26],[59,26]].forEach(([cx,cy],i)=>kn(x,H,cx,cy,3,-2+i*.8+1.6*e(q)));
  H.f(()=>H.R(5,41,62,19,4));x.lineWidth=2;for(let i=1;i<8;i++)H.s(()=>{x.moveTo(5+i*7.75,43);x.lineTo(5+i*7.75,58)});x.lineWidth=3.2;[0,1,3,4,5].forEach(i=>H.k(()=>H.R(5+(i+1)*7.75-2.4,41,4.8,10,1)));
  if(q>0)[1,4].forEach(j=>{x.globalAlpha=.3*e(q);H.k(()=>H.R(5+j*7.75+.8,51,6.2,8,1));x.globalAlpha=1})};
 GL.bass=(x,H)=>{const q=H.q,pm=q>0?.1*SN(q*PI*9)*e(q):0,jx=q>0?SN(q*PI*30)*.8*e(q):0;x.save();x.translate(jx,0);
  H.f(()=>H.R(11,5,50,62,9));[[16,10],[56,10],[16,62],[56,62]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,1.3,0,6.2832);x.fillStyle=TH.ink;x.fill()});
  H.s(()=>H.C(36,41,18*(1+pm)));H.f(()=>H.C(36,41,14*(1+pm)));H.s(()=>H.C(36,41,9*(1+pm)));H.k(()=>H.C(36,41,4.6*(1-pm)));
  H.s(()=>H.C(36,17,4.4));x.beginPath();x.arc(36,17,2,0,6.2832);x.fillStyle=(q>0&&SN(q*PI*9)>0)?TH.ink:TH.pn;x.fill();x.restore();
  if(q>0)[0,.25].forEach(d=>{const t=cl((q-d)/.6);if(t>0&&t<1){x.globalAlpha=.9*(1-t);x.lineWidth=2.2;H.s(()=>x.arc(64,41,2+t*6,-1.2,1.2));H.s(()=>x.arc(8,41,2+t*6,PI-1.2,PI+1.2));x.globalAlpha=1;x.lineWidth=3.2}})}}
/* logos v7 : instruments réalistes et romplers */
{const PI=Math.PI,SN=Math.sin,CO=Math.cos,cl=v=>Math.max(0,Math.min(1,v)),e=q=>SN(PI*q);
 const note=(x,H,nx,ny,al)=>{if(al<=0)return;x.globalAlpha=Math.min(1,al);H.k(()=>x.ellipse(nx,ny,3,2.2,-.45,0,6.2832));x.lineWidth=2;H.s(()=>{x.moveTo(nx+2.6,ny-.6);x.lineTo(nx+2.6,ny-9.5);x.quadraticCurveTo(nx+5.8,ny-8.5,nx+5.3,ny-4.5)});x.lineWidth=3.2;x.globalAlpha=1};
 const nt=(x,H,q,d,x0,y0,dx,dy)=>{const t=cl((q-d)/.5);if(q>0&&t>0&&t<1)note(x,H,x0+dx*t,y0-dy*t,SN(PI*t)*1.4)};
 const kb=(x,H,l,t,w,h,n)=>{H.f(()=>H.R(l,t,w,h,3));const u=w/n;x.lineWidth=2;for(let i=1;i<n;i++)H.s(()=>{x.moveTo(l+u*i,t+2);x.lineTo(l+u*i,t+h-2)});x.lineWidth=3.2;for(let i=0;i<n-1;i++)if(i%7!==2&&i%7!==6)H.k(()=>H.R(l+u*(i+1)-u*.27,t,u*.54,h*.58,1))};
 const lcdBox=(x,H,l,t,w,h,bg,px)=>{x.beginPath();H.R(l,t,w,h,2);x.fillStyle=bg;x.fill();x.lineWidth=1.8;x.stroke();x.fillStyle=px;for(let i=0;i<3;i++)for(let j=0;j<2;j++)x.fillRect(l+3+i*5.6,t+3+j*5.4,4.4,3.6);x.lineWidth=3.2};
 GL.sax=(x,H)=>{const q=H.q,sw=q>0?1.5*SN(q*PI*3)*e(q):0;x.save();x.translate(36,36);x.rotate(sw*.04);x.translate(-36,-36);
  H.f(()=>{x.moveTo(44,6);x.lineTo(40,6);x.quadraticCurveTo(36,6,36,12);x.lineTo(33,48);x.quadraticCurveTo(32,60,22,62);x.quadraticCurveTo(12,62,12,52);x.lineTo(12,44);x.lineTo(24,44);x.lineTo(24,50);x.quadraticCurveTo(25,54,28,53);x.quadraticCurveTo(30,52,30,47);x.lineTo(33,14);x.quadraticCurveTo(34,3,46,4);x.closePath()});
  H.f(()=>{x.moveTo(8,40);x.lineTo(28,40);x.lineTo(32,50);x.lineTo(4,50);x.closePath()});
  [16,24,32].forEach((y,i)=>{const d=q>0&&Math.floor(q*8)%3===i?1.6:0;x.beginPath();x.arc(35.4+d*.3,y+6,2+(d?.8:0),0,6.2832);x.fillStyle=d?'#ffd23f':TH.pn;x.fill();x.lineWidth=1.4;x.stroke()});x.lineWidth=3.2;
  H.s(()=>{x.moveTo(42,3);x.lineTo(50,3)});x.restore();if(q>0){nt(x,H,q,.1,52,26,6,20);nt(x,H,q,.4,56,36,4,22)}};
 GL.woodw=(x,H)=>{const q=H.q;H.f(()=>H.R(30,3,12,10,3));H.f(()=>H.R(32,12,8,38,2));H.f(()=>{x.moveTo(31,50);x.lineTo(41,50);x.lineTo(46,64);x.lineTo(26,64);x.closePath()});
  [18,25,32,39].forEach((y,i)=>{const on=q>0&&Math.floor(q*9)%4===i;x.beginPath();x.arc(36,y,2.4+(on?.7:0),0,6.2832);x.fillStyle=on?'#ffd23f':TH.pn;x.fill();x.lineWidth=1.5;x.stroke()});x.lineWidth=3.2;
  H.s(()=>{x.moveTo(40,28);x.lineTo(46,26);x.moveTo(40,44);x.lineTo(46,46)});if(q>0){nt(x,H,q,.05,50,22,5,16);nt(x,H,q,.35,16,30,-3,18)}};
 GL.cello=(x,H)=>{const q=H.q,bw=q>0?9*SN(q*PI*2.5):0;H.rot(14,()=>{H.f(()=>H.R(33.5,2,5,30,2));H.f(()=>H.C(36,3,4.2));H.f(()=>{x.moveTo(36,24);x.bezierCurveTo(46,24,52,29,50,37);x.bezierCurveTo(49,42,45,43,45,47);x.bezierCurveTo(45,50,53,52,53,59);x.bezierCurveTo(53,67,45,70,36,70);x.bezierCurveTo(27,70,19,67,19,59);x.bezierCurveTo(19,52,27,50,27,47);x.bezierCurveTo(27,43,23,42,22,37);x.bezierCurveTo(20,29,26,24,36,24);x.closePath()});
   H.s(()=>{x.moveTo(30.5,56);x.lineTo(30.5,64);x.moveTo(41.5,56);x.lineTo(41.5,64)});x.lineWidth=1.3;H.s(()=>{x.moveTo(36,8);x.lineTo(36,62)});x.lineWidth=3.2;H.s(()=>{x.moveTo(36,62);x.lineTo(36,70)});
   if(q>0){x.lineWidth=2.6;H.s(()=>{x.moveTo(12+bw,50);x.lineTo(58+bw,47)});x.lineWidth=3.2}});if(q>0)nt(x,H,q,.2,6,30,2,16)};
 GL.bassa=(x,H)=>{const q=H.q,pk=q>0?Math.max(0,SN(q*PI*5))*e(q):0;H.rot(-28,()=>{H.f(()=>H.R(6,31,34,6,2));H.f(()=>H.R(2,29,8,10,2));
   H.f(()=>{x.moveTo(40,26);x.quadraticCurveTo(54,20,62,26);x.quadraticCurveTo(70,36,62,46);x.quadraticCurveTo(54,52,40,46);x.quadraticCurveTo(46,36,40,26);x.closePath()});
   for(let i=0;i<4;i++){const y=31.5+i*1.7,w=pk*(i%2?-1:1)*1.4;x.lineWidth=1.1;H.s(()=>{x.moveTo(8,y);x.quadraticCurveTo(30,y+w,56,y)})}x.lineWidth=3.2;H.k(()=>H.R(50,30,6,10,2));H.s(()=>H.C(60,41,1.8))});if(q>0)nt(x,H,q,.15,12,18,3,10)};
 GL.xylo=(x,H)=>{const q=H.q,hs=[40,36,32,28,24,20,16],cols=['#e5484d','#f08a24','#ffd23f','#7ec86a','#4fb6d9','#6a7be0','#b46ad9'],ord=[1,3,5,2,4,6],sl=Math.floor(q*6),u=q*6-sl,i0=ord[Math.min(5,sl)];
  x.lineWidth=2;H.s(()=>{x.moveTo(6,26);x.lineTo(66,26);x.moveTo(6,56);x.lineTo(66,56)});x.lineWidth=3.2;
  hs.forEach((h,i)=>{const hit=q>0&&i===i0&&u>.4&&u<.8?1.4*SN((u-.4)/.4*PI):0;x.beginPath();H.R(7+i*8.7,41-h/2+hit,6.6,h,2);x.fillStyle=cols[i];x.globalAlpha=.85;x.fill();x.globalAlpha=1;x.lineWidth=2.4;x.stroke();x.lineWidth=3.2});
  if(q>0){const bx=7+i0*8.7+3.3,top=41-hs[i0]/2,by=top-3-14*Math.abs(CO(PI*u));x.lineWidth=2;H.s(()=>{x.moveTo(bx,by);x.lineTo(bx+12,by-16)});x.lineWidth=3.2;H.k(()=>H.C(bx,by,3.3))}};
 GL.d50=(x,H)=>{const q=H.q,on=Math.floor(q*7.99);H.f(()=>H.R(3,6,66,34,4));lcdBox(x,H,8,10,26,16,'#cfe3f7','#2a4a7a');
  for(let i=0;i<8;i++){x.beginPath();H.R(8+i*6.1,30,4.4,4,1);x.fillStyle=(q>0&&i===on)?'#4fa3ff':TH.pn;x.fill();x.lineWidth=1.2;x.stroke()}x.lineWidth=3.2;
  const wy=SN(q*PI*2)*3*e(q);H.f(()=>H.R(44,11,22,8,4));H.k(()=>H.C(50+wy*2,15,2.2));x.lineWidth=1.8;H.s(()=>{x.moveTo(40,23);x.lineTo(66,23)});x.lineWidth=3.2;kb(x,H,3,44,66,16,7)};
 GL.jv1080=(x,H)=>{const q=H.q,a=-2.2+3.6*e(q);H.f(()=>H.R(3,14,66,38,4));
  x.beginPath();H.R(8,19,32,14,2);x.fillStyle='#2a1b08';x.fill();x.lineWidth=1.8;x.stroke();x.fillStyle='#ffb02e';for(let i=0;i<8;i++){const hh=3+((i*5+Math.floor(q*14))%5)*1.6;x.fillRect(11+i*3.5,31-hh,2.4,hh)}
  H.s(()=>H.C(54,26,6.5));x.lineWidth=1.8;H.s(()=>{x.moveTo(54,26);x.lineTo(54+CO(a)*6,26+SN(a)*6)});x.lineWidth=3.2;
  for(let i=0;i<6;i++){x.beginPath();H.R(8+i*8,38,5.6,4,1);x.fillStyle=(q>0&&i===Math.floor(q*5.9))?'#ffb02e':TH.pn;x.fill();x.lineWidth=1.2;x.stroke()}x.lineWidth=3.2;
  [[8,56],[64,56]].forEach(([a2,b])=>{x.beginPath();x.arc(a2,b,1.6,0,6.2832);x.fillStyle=TH.ink;x.fill()});H.s(()=>{x.moveTo(14,56);x.lineTo(58,56)})};
 GL.m1=(x,H)=>{const q=H.q,on=Math.floor(q*5.99);H.f(()=>H.R(3,5,66,37,4));lcdBox(x,H,8,9,26,17,'#d3e5ee','#1d3b55');
  for(let i=0;i<6;i++){x.beginPath();H.R(38+i*5,10,4,5,1);x.fillStyle=(q>0&&i===on)?'#ffd23f':TH.pn;x.fill();x.lineWidth=1.2;x.stroke()}
  for(let i=0;i<8;i++){x.beginPath();H.R(8+i*6.8,30,5,5.2,1);x.fillStyle=(i===3&&q>0&&SN(q*30)>0)?'#e5484d':TH.pn;x.fill();x.lineWidth=1.2;x.stroke()}x.lineWidth=3.2;
  x.beginPath();H.R(40,19,24,5,1.5);x.fillStyle=TH.ink;x.fill();x.fillStyle=TH.pn;x.fillRect(46+(q>0?10*SN(q*PI*2)*e(q):0),20.5,5,2);kb(x,H,3,45,66,15,7)}}
/* logos v8 : CZ-101, Prophet VS, Pro-One, SC-88, Mellotron, Fairlight, JD-800, Emulator, Voitures, Animaux, Thérémine, Cinéma */
{const PI=Math.PI,SN=Math.sin,CO=Math.cos,cl=v=>Math.max(0,Math.min(1,v)),e=q=>SN(PI*q);
 const kn=(x,H,cx,cy,r,a)=>{H.s(()=>H.C(cx,cy,r));x.lineWidth=1.8;H.s(()=>{x.moveTo(cx,cy);x.lineTo(cx+CO(a)*r,cy+SN(a)*r)});x.lineWidth=3.2};
 const kb=(x,H,l,t,w,h,n)=>{H.f(()=>H.R(l,t,w,h,3));const u=w/n;x.lineWidth=2;for(let i=1;i<n;i++)H.s(()=>{x.moveTo(l+u*i,t+2);x.lineTo(l+u*i,t+h-2)});x.lineWidth=3.2;for(let i=0;i<n-1;i++)if(i%7!==2&&i%7!==6)H.k(()=>H.R(l+u*(i+1)-u*.27,t,u*.54,h*.58,1))};
 const lcdB=(x,H,l,t,w,h,bg)=>{x.beginPath();H.R(l,t,w,h,2);x.fillStyle=bg;x.fill();x.lineWidth=1.8;x.stroke();x.lineWidth=3.2};
 const led=(x,cx,cy,on,col)=>{x.beginPath();x.arc(cx,cy,1.8,0,6.2832);x.fillStyle=on?(col||'#e5484d'):TH.pn;x.fill();x.lineWidth=1.3;x.stroke();x.lineWidth=3.2};
 const note=(x,H,nx,ny,al)=>{if(al<=0)return;x.globalAlpha=Math.min(1,al);H.k(()=>x.ellipse(nx,ny,3,2.2,-.45,0,6.2832));x.lineWidth=2;H.s(()=>{x.moveTo(nx+2.6,ny-.6);x.lineTo(nx+2.6,ny-9.5);x.quadraticCurveTo(nx+5.8,ny-8.5,nx+5.3,ny-4.5)});x.lineWidth=3.2;x.globalAlpha=1};
 GL.cz101=(x,H)=>{const q=H.q,on=Math.floor(q*7.99);H.f(()=>H.R(3,6,66,34,5));lcdB(x,H,8,10,24,11,'#bfe9ee');x.fillStyle='#16606a';for(let i=0;i<5;i++){const hh=2+((i*3+Math.floor(q*12))%4)*1.5;x.fillRect(11+i*4.2,19-hh,2.6,hh)}
  for(let i=0;i<4;i++){const y=[16,12,17,13][i]+3*SN(q*PI*2+i)*e(q);x.lineWidth=1.6;H.s(()=>{x.moveTo(40+i*6,9);x.lineTo(40+i*6,23)});x.lineWidth=3.2;H.k(()=>H.R(38.2+i*6,y-1.4,3.6,2.8,.6))}
  for(let i=0;i<8;i++){x.beginPath();H.R(8+i*7.6,27,5,5,1);x.fillStyle=(q>0&&i===on)?'#e5484d':TH.pn;x.fill();x.lineWidth=1.2;x.stroke()}x.lineWidth=3.2;kb(x,H,3,43,66,17,9)};
 GL.vs=(x,H)=>{const q=H.q,a=q*2*PI,jx=q>0?5*CO(a)*e(q):0,jy=q>0?5*SN(a*1.3)*e(q):0;H.f(()=>H.R(3,5,66,36,5));
  x.save();x.beginPath();H.R(10,10,24,24,3);x.fillStyle='#ece6ff';x.fill();x.lineWidth=1.8;x.stroke();x.lineWidth=1;x.globalAlpha=.5;H.s(()=>{x.moveTo(22,10);x.lineTo(22,34);x.moveTo(10,22);x.lineTo(34,22)});x.globalAlpha=1;x.restore();
  x.lineWidth=2;H.s(()=>{x.moveTo(22,22);x.lineTo(22+jx,22+jy)});x.lineWidth=3.2;H.k(()=>H.C(22+jx,22+jy,3.4));
  [['A',44,12],['B',58,12],['C',44,24],['D',58,24]].forEach(([n,lx,ly],i)=>{led(x,lx,ly,q>0&&Math.abs(SN(q*PI*2+i*1.6))>.6,'#b894ff')});H.s(()=>{x.moveTo(40,32);x.lineTo(64,32)});kb(x,H,3,44,66,16,7)};
 GL.pro1=(x,H)=>{const q=H.q;H.f(()=>H.R(10,6,59,34,4));for(let r=0;r<2;r++)for(let i=0;i<5;i++)kn(x,H,19+i*10,15+r*12,3.1,-2.2+(i+r*3)*.55+1.8*e(q)*SN(i*2+r+1));led(x,63,12,q>0&&SN(q*30)>0);
  const wy=SN(q*PI*2)*2.4*e(q);H.f(()=>H.R(2,10,5.4,16,2.7));H.f(()=>H.R(2,28,5.4,12,2.7));x.lineWidth=1.6;H.s(()=>{x.moveTo(3,18+wy);x.lineTo(6,18+wy)});x.lineWidth=3.2;kb(x,H,10,44,59,16,7)};
 GL.sc88=(x,H)=>{const q=H.q;H.f(()=>H.R(2,16,68,34,3));[[6,22],[6,44],[66,22],[66,44]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,1.6,0,6.2832);x.fillStyle=TH.ink;x.fill()});lcdB(x,H,11,21,30,16,'#0e2a14');x.fillStyle='#7dff9a';for(let i=0;i<9;i++){const hh=2+((i*5+Math.floor(q*16))%6)*1.9;x.fillRect(13+i*3.1,35-hh,2,hh)}
  for(let i=0;i<3;i++)kn(x,H,48+i*7.5,26,2.8,-2.2+i*.9+1.8*e(q)*SN(i+1));for(let i=0;i<7;i++){x.beginPath();H.R(11+i*7.4,41,5,4,1);x.fillStyle=(q>0&&i===Math.floor(q*6.9))?'#7dff9a':TH.pn;x.fill();x.lineWidth=1.2;x.stroke()}x.lineWidth=3.2};
 GL.mello=(x,H)=>{const q=H.q,ra=q*PI*4;H.f(()=>H.R(3,6,66,36,4));
  [[22,22],[50,22]].forEach(([cx,cy],i)=>{x.beginPath();x.arc(cx,cy,10,0,6.2832);x.fillStyle=TH.pn;x.fill();x.lineWidth=2;x.stroke();for(let k=0;k<3;k++){const a=ra*(i?-1:1)+k*2.094;x.lineWidth=1.8;H.s(()=>{x.moveTo(cx,cy);x.lineTo(cx+CO(a)*8,cy+SN(a)*8)})}x.beginPath();x.arc(cx,cy,2.2,0,6.2832);x.fillStyle=TH.ink;x.fill()});
  x.lineWidth=1.8;H.s(()=>{x.moveTo(22,32);x.lineTo(50,32)});x.lineWidth=3.2;kb(x,H,3,45,66,15,7)};
 GL.fair=(x,H)=>{const q=H.q,pw=q*34;H.f(()=>H.R(8,4,56,32,5));x.beginPath();H.R(12,8,48,24,3);x.fillStyle='#10223a';x.fill();x.lineWidth=1.8;x.stroke();
  x.save();x.beginPath();x.rect(13,9,46,22);x.clip();x.strokeStyle='#9fd0ff';x.lineWidth=1.6;x.beginPath();for(let i=0;i<=46;i+=2){const Y=20+9*SN(i/46*PI*4+q*6)*SN(i/46*PI),X=13+i;if(i>pw&&q>0)break;i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();x.restore();x.strokeStyle=TH.ink;x.lineWidth=3.2;
  H.s(()=>{x.moveTo(62,28);x.lineTo(66,38)});H.k(()=>H.C(66,39,1.8));kb(x,H,3,43,66,17,7)};
 GL.jd800=(x,H)=>{const q=H.q;H.f(()=>H.R(3,5,66,36,4));lcdB(x,H,8,9,26,13,'#c8ccff');x.fillStyle='#2a2f90';for(let i=0;i<6;i++){x.fillRect(11+i*3.8,19-3-((i*4+Math.floor(q*10))%4)*1.4,2.4,3+((i*4+Math.floor(q*10))%4)*1.4)}
  for(let i=0;i<10;i++){const px=8+i*6.3,y=[30,26,32,27,31,28,33,26,30,29][i]+3*SN(q*PI*2+i*.7)*e(q);x.lineWidth=1.5;H.s(()=>{x.moveTo(px,24);x.lineTo(px,36)});x.lineWidth=3.2;H.k(()=>H.R(px-2,y-1.3,4,2.6,.6))}
  x.lineWidth=1.8;H.s(()=>{x.moveTo(40,10);x.lineTo(40,21);x.moveTo(46,15);x.lineTo(64,15)});x.lineWidth=3.2;H.k(()=>H.R(37.6,12+(q>0?4*SN(q*PI*2)*e(q):0),4.8,3,.8));kb(x,H,3,44,66,16,7)};
 GL.emu2=(x,H)=>{const q=H.q,sx=11+46*q;H.f(()=>H.R(3,5,66,36,4));lcdB(x,H,8,9,40,16,'#2a1019');x.save();x.beginPath();x.rect(9,10,38,14);x.clip();x.strokeStyle='#ff9fb4';x.lineWidth=1.5;x.beginPath();for(let i=0;i<=38;i+=2){const Y=17+6*SN(i*.5)*SN(i/38*PI);i?x.lineTo(9+i,Y):x.moveTo(9,Y)}x.stroke();x.restore();x.strokeStyle=TH.ink;
  if(q>0){x.lineWidth=1.4;H.s(()=>{x.moveTo(9+38*q,10);x.lineTo(9+38*q,24)})}x.lineWidth=3.2;
  for(let i=0;i<2;i++){x.beginPath();H.R(52,10+i*9,14,4,1);x.fillStyle=TH.ink;x.fill();led(x,63,12+i*9,q>0&&(i?SN(q*30)>0:SN(q*30)<=0),'#ff9fb4')}kb(x,H,3,44,66,16,7)};
 GL.cars=(x,H)=>{const q=H.q,bob=q>0?SN(q*PI*14)*.7*e(q):0,ra=q*PI*8;x.save();x.translate(0,bob);
  H.f(()=>{x.moveTo(4,46);x.lineTo(4,38);x.quadraticCurveTo(4,34,10,33);x.lineTo(20,32);x.lineTo(28,22);x.quadraticCurveTo(30,20,34,20);x.lineTo(48,20);x.quadraticCurveTo(52,20,54,24);x.lineTo(58,32);x.lineTo(64,34);x.quadraticCurveTo(68,36,68,40);x.lineTo(68,46);x.closePath()});
  H.s(()=>{x.moveTo(24,32);x.lineTo(30,23);x.lineTo(40,23);x.lineTo(40,32);x.closePath();x.moveTo(44,32);x.lineTo(44,23);x.lineTo(50,23);x.lineTo(55,32);x.closePath()});x.restore();
  [[18,47],[54,47]].forEach(([cx,cy])=>{x.beginPath();x.arc(cx,cy+bob,7,0,6.2832);x.fillStyle=TH.ink;x.fill();x.beginPath();x.arc(cx,cy+bob,3.6,0,6.2832);x.fillStyle=TH.pn;x.fill();x.lineWidth=1.6;for(let k=0;k<3;k++){const a=ra+k*2.094;H.s(()=>{x.moveTo(cx,cy+bob);x.lineTo(cx+CO(a)*3.4,cy+bob+SN(a)*3.4)})}x.lineWidth=3.2});
  H.k(()=>H.R(64,36,4,3,1));if(q>0)[0,.2,.4].forEach(d=>{const t=cl((q-d)/.6);if(t>0&&t<1){x.globalAlpha=.7*(1-t);x.beginPath();x.arc(2-t*8,46-t*4,2+t*3,0,6.2832);x.fillStyle=TH.mut;x.fill();x.globalAlpha=1}});
  x.lineWidth=1.8;if(q>0)[[6,28],[2,34],[8,40]].forEach(([a,b],i)=>{x.globalAlpha=e(q)*.7;H.s(()=>{x.moveTo(a-4-i,b);x.lineTo(a-12-i*2,b)});x.globalAlpha=1});x.lineWidth=3.2};
 GL.animals=(x,H)=>{const q=H.q,tw=q>0?SN(q*PI*10)*1.2*e(q):0,mo=q>0?Math.abs(SN(q*PI*2))*e(q):0;
  H.f(()=>{x.moveTo(12,24);x.lineTo(14,6);x.lineTo(28,15);x.quadraticCurveTo(36,13,44,15);x.lineTo(58,6);x.lineTo(60,24);x.quadraticCurveTo(66,36,56,50);x.quadraticCurveTo(46,62,36,62);x.quadraticCurveTo(26,62,16,50);x.quadraticCurveTo(6,36,12,24);x.closePath()});
  H.k(()=>x.ellipse(26,32,2.8,3.8-1.4*e(cl(q*3)),0,0,6.2832));H.k(()=>x.ellipse(46,32,2.8,3.8-1.4*e(cl(q*3)),0,0,6.2832));
  x.beginPath();x.moveTo(33,41);x.lineTo(39,41);x.lineTo(36,45);x.closePath();x.fillStyle='#e5484d';x.fill();x.lineWidth=1.4;x.stroke();x.lineWidth=3.2;
  H.s(()=>{x.moveTo(36,45);x.quadraticCurveTo(30,50+mo*4,26,47);x.moveTo(36,45);x.quadraticCurveTo(42,50+mo*4,46,47)});
  if(mo>.1){x.beginPath();x.ellipse(36,51,4+mo*2,1+mo*3.4,0,0,6.2832);x.fillStyle=TH.ink;x.fill()}
  x.lineWidth=1.6;[[-1,0],[-1,5],[1,0],[1,5]].forEach(([sg,o])=>{H.s(()=>{x.moveTo(36+sg*10,43+o*.4);x.lineTo(36+sg*26,40+o+tw*sg)})});x.lineWidth=3.2;
  if(q>0)[0,.25].forEach(d=>{const t=cl((q-d)/.6);if(t>0&&t<1){x.globalAlpha=.9*(1-t);x.lineWidth=2.2;H.s(()=>x.arc(36,48,26+t*10,-.45,.45));H.s(()=>x.arc(36,48,26+t*10,PI-.45,PI+.45));x.globalAlpha=1;x.lineWidth=3.2}})};
 GL.theremin=(x,H)=>{const q=H.q,gl=q>0?e(q):0;H.f(()=>H.R(6,40,60,22,6));H.s(()=>H.C(20,51,4));H.s(()=>H.C(33,51,4));x.lineWidth=1.8;H.s(()=>{x.moveTo(44,51);x.lineTo(58,51)});x.lineWidth=3.2;
  H.s(()=>{x.moveTo(58,40);x.lineTo(58,8)});H.k(()=>H.C(58,7,2.4));x.beginPath();x.ellipse(18,24,11,13,0,0,6.2832);x.stroke();H.s(()=>{x.moveTo(18,37);x.lineTo(18,40)});
  for(let i=0;i<3;i++){const t=cl((q-i*.15)/.55),r=15+i*6+(q>0?t*4:0);x.globalAlpha=q>0?.8*(1-(t||0)):.45-i*.1;x.lineWidth=2;H.s(()=>x.arc(58,8,r*.55,.6,1.2+(i?.4:0)));x.globalAlpha=1}
  x.lineWidth=3.2;if(q>0){x.globalAlpha=.8*gl;H.s(()=>x.arc(58,24,10+gl*5,PI*.6,PI*1.4));x.globalAlpha=1}
  const hy=14+6*SN(q*PI*3)*gl;x.beginPath();x.ellipse(40,hy+4,5,7,.3,0,6.2832);x.fillStyle='#f3c9a2';x.globalAlpha=.9;x.fill();x.globalAlpha=1;x.lineWidth=1.8;x.stroke();x.lineWidth=3.2};
 GL.vang=(x,H)=>{const q=H.q,rb=q>0?10+46*(q<.5?q*2:2-q*2)*1:10;
  [[10,10],[58,12],[34,6],[64,26],[6,28]].forEach(([a,b],i)=>{const s2=1.5+1.6*Math.max(0,SN(q*PI*6+i*1.7))*(q>0?1:0);x.save();x.translate(a,b);x.beginPath();for(let k=0;k<8;k++){const r=k%2?s2*.35:s2*2,g=k*PI/4-PI/2;k?x.lineTo(CO(g)*r,SN(g)*r):x.moveTo(CO(g)*r,SN(g)*r)}x.closePath();x.fillStyle=TH.ink;x.fill();x.restore()});
  H.f(()=>H.R(3,16,66,26,4));for(let i=0;i<8;i++){const px=9+i*7.6,y=[24,31,26,32,25,30,27,33][i]+3.5*SN(q*PI*2+i)*e(q);x.lineWidth=1.8;H.s(()=>{x.moveTo(px,20);x.lineTo(px,38)});x.lineWidth=3.2;H.k(()=>H.R(px-2.3,y-1.6,4.6,3.2,.7))}
  H.f(()=>H.R(6,46,60,6,3));H.k(()=>H.C(6+rb,49,3));x.globalAlpha=q>0?.6*e(q):0;x.beginPath();x.arc(6+rb,49,6,0,6.2832);x.fillStyle='#ffcf7a';x.fill();x.globalAlpha=1;kb(x,H,3,55,66,10,9)}}
/* logos v9 : nouvelle série de la catégorie Autres */
{const PI=Math.PI,SN=Math.sin,CO=Math.cos,cl=v=>Math.max(0,Math.min(1,v)),e=q=>SN(PI*q);
const fl=(x,c,d,a)=>{x.save();x.beginPath();d();x.globalAlpha=a==null?1:a;x.fillStyle=c;x.fill();x.restore()};
const ln=(x,c,w,d)=>{x.save();x.strokeStyle=c;x.lineWidth=w;x.beginPath();d();x.stroke();x.restore()};
const st=(x,cx,cy,r,c)=>fl(x,c,()=>{x.moveTo(cx,cy-r);x.quadraticCurveTo(cx,cy,cx+r,cy);x.quadraticCurveTo(cx,cy,cx,cy+r);x.quadraticCurveTo(cx,cy,cx-r,cy);x.quadraticCurveTo(cx,cy,cx,cy-r)});
const tw=(q,i)=>q>0?.55+.45*SN(q*PI*6+i*1.7):1;
/* pistolet laser alien : ailerons, bulbe, canon à bobines, orbe émetteur, rayon */
GL.laser=(x,H)=>{const q=H.q,rc=q>0?-3.5*Math.max(0,SN(q*PI*4))*(1-q):0,g=q>0?e(cl(q*2)):0;
 x.save();x.translate(rc,0);
 H.f(()=>{x.moveTo(12,25);x.lineTo(5,13);x.lineTo(19,21);x.closePath()});
 H.f(()=>{x.moveTo(8,32);x.bezierCurveTo(8,22,20,19,30,23);x.lineTo(36,27);x.lineTo(36,37);x.lineTo(30,41);x.bezierCurveTo(20,45,8,42,8,32);x.closePath()});
 H.f(()=>{x.moveTo(17,42);x.lineTo(28,42);x.lineTo(31,60);x.quadraticCurveTo(31,64,27,64);x.lineTo(22,64);x.quadraticCurveTo(18,64,18,60);x.closePath()});
 x.lineWidth=2;H.s(()=>{x.moveTo(21,52);x.lineTo(29,52);x.moveTo(22,57);x.lineTo(30,57)});x.lineWidth=3.2;
 H.f(()=>{x.moveTo(36,28);x.lineTo(50,30);x.lineTo(50,34);x.lineTo(36,36);x.closePath()});
 x.lineWidth=2.2;[[40,28.6,35.4],[44,29.2,34.8],[48,29.8,34.2]].forEach(([a,b,c])=>H.s(()=>{x.moveTo(a,b);x.lineTo(a,c)}));x.lineWidth=3.2;
 H.s(()=>x.ellipse(52,32,3,5.6,0,0,6.2832));
 fl(x,'#7dff9a',()=>x.arc(52,32,2+3.4*g,0,6.2832));
 fl(x,'#ffd23f',()=>x.arc(21,29,3.2,0,6.2832));x.lineWidth=1.8;H.s(()=>x.arc(21,29,3.2,0,6.2832));H.s(()=>x.arc(14,35,2,0,6.2832));x.lineWidth=3.2;
 x.restore();
 if(q>0){const u=cl((q-.05)/.7);if(u>0&&u<1){x.save();x.globalAlpha=SN(PI*u);x.lineWidth=3;x.lineJoin='miter';x.strokeStyle='#5be37a';x.beginPath();x.moveTo(58,32);for(let i=1;i<=6;i++)x.lineTo(58+i*2.2,32+(i%2?-4:4)*(.4+u));x.stroke();x.strokeStyle='#e5484d';x.lineWidth=1.6;x.beginPath();x.moveTo(58,32);x.lineTo(70,32);x.stroke();x.restore();st(x,66,22,3*e(u),'#ffd23f');st(x,67,44,2.4*e(u),'#7dff9a')}}};
/* ambre : gemme facettée avec insecte prisonnier et étincelles */
GL.ambre=(x,H)=>{const q=H.q,P=()=>{x.moveTo(20,16);x.lineTo(52,16);x.lineTo(64,30);x.lineTo(36,64);x.lineTo(8,30);x.closePath()};
 H.f(P);fl(x,'#ffae2b',P,.5);
 x.lineWidth=2;H.s(()=>{x.moveTo(8,30);x.lineTo(64,30);x.moveTo(20,16);x.lineTo(28,30);x.lineTo(36,64);x.moveTo(52,16);x.lineTo(44,30);x.lineTo(36,64);x.moveTo(36,16);x.lineTo(28,30);x.moveTo(36,16);x.lineTo(44,30)});x.lineWidth=3.2;
 fl(x,'#fff',()=>{x.moveTo(22,18);x.lineTo(33,18);x.lineTo(27,28);x.lineTo(14,28);x.closePath()},.55);
 x.save();x.fillStyle=TH.ink;x.strokeStyle=TH.ink;x.lineWidth=1.5;x.beginPath();x.ellipse(37,43,2.4,4.4,0,0,6.2832);x.fill();x.beginPath();x.arc(37,37,1.8,0,6.2832);x.fill();
 x.beginPath();x.moveTo(35,41);x.quadraticCurveTo(28,36,29,42);x.quadraticCurveTo(31,45,35,44);x.moveTo(39,41);x.quadraticCurveTo(46,36,45,42);x.quadraticCurveTo(43,45,39,44);x.stroke();
 x.beginPath();x.moveTo(35,46);x.lineTo(32,50);x.moveTo(39,46);x.lineTo(42,50);x.stroke();x.restore();
 st(x,62,11,5*tw(q,0),'#ffd23f');st(x,10,13,3.4*tw(q,1),'#fff');st(x,66,54,3.6*tw(q,2),'#ffd23f');st(x,8,52,2.6*tw(q,3),'#fff')};
/* sampler : boîtier à pads, écran de forme d'onde */
GL.sampler=(x,H)=>{const q=H.q,act=q>0?Math.floor(q*6)%6:-1,cols=['#e5484d','#f5a23c','#ffd23f','#5fbf7a','#4fd4ff','#a47bd6'];
 H.f(()=>H.R(5,9,62,54,8));
 fl(x,'#d9f2dc',()=>H.R(11,14,30,13,3));x.lineWidth=2;H.s(()=>H.R(11,14,30,13,3));
 x.lineWidth=1.6;H.s(()=>{x.moveTo(13,21);for(let i=0;i<=13;i++)x.lineTo(13+i*2,20.5+SN(i*1.3+q*9)*(2+3*SN(i*.5+1)*(q>0?1.2:1)))});x.lineWidth=3.2;
 H.s(()=>x.arc(52,19,5,0,6.2832));x.lineWidth=2;H.s(()=>{x.moveTo(52,19);x.lineTo(54.5,15.5)});x.lineWidth=3.2;
 for(let i=0;i<6;i++){const cx=11+(i%3)*18,cy=32+Math.floor(i/3)*15,on=i===act;fl(x,cols[i],()=>H.R(cx,cy,14,11,3),on?1:.55);x.lineWidth=on?3.2:2.2;H.s(()=>H.R(cx,cy,14,11,3));if(on)fl(x,'#fff',()=>H.R(cx+3,cy+2.5,8,2.4,1.2),.8)}x.lineWidth=3.2};
/* basse : caisson de basses, cône qui pompe, ondes de pression */
GL.bass=(x,H)=>{const q=H.q,p=q>0?1+.09*SN(q*PI*12)*e(q):1;
 H.f(()=>H.R(15,4,42,64,8));
 x.lineWidth=2;H.s(()=>x.arc(36,15,4,0,6.2832));H.k(()=>x.arc(36,15,1.3,0,6.2832));x.lineWidth=3.2;
 H.s(()=>x.arc(36,43,18*p,0,6.2832));x.lineWidth=2.2;H.s(()=>x.arc(36,43,12*p,0,6.2832));x.lineWidth=3.2;
 H.k(()=>x.arc(36,43,4.6*p,0,6.2832));
 [[20,8],[52,8],[20,64],[52,64]].forEach(([a,b])=>fl(x,TH.ink,()=>x.arc(a,b,1.3,0,6.2832)));
 if(q>0)[0,.3].forEach(d=>{const t=cl((q-d)/.6);if(t>0&&t<1){x.save();x.globalAlpha=.9*(1-t);x.lineWidth=2.4;x.strokeStyle=TH.ink;x.beginPath();x.arc(36,43,22+t*10,-.55,.55);x.stroke();x.beginPath();x.arc(36,43,22+t*10,PI-.55,PI+.55);x.stroke();x.restore()}});
 if(q<=0){x.lineWidth=2;x.globalAlpha=.7;H.s(()=>x.arc(36,43,25,-.5,.5));H.s(()=>x.arc(36,43,25,PI-.5,PI+.5));x.globalAlpha=1;x.lineWidth=3.2}};
/* nappe : rubans d'ondes superposés et étoiles */
GL.pad=(x,H)=>{const q=H.q,ph=q*PI*2;
 const wv=(yc,amp,ph0,h,c)=>{const top=i=>yc+amp*SN(i/72*PI*3+ph0),P=()=>{x.moveTo(4,top(4));for(let i=6;i<=68;i+=2)x.lineTo(i,top(i));for(let i=68;i>=4;i-=2)x.lineTo(i,top(i)+h);x.closePath()};fl(x,c,P,.6);x.beginPath();x.moveTo(4,top(4));for(let i=6;i<=68;i+=2)x.lineTo(i,top(i));x.stroke()};
 wv(18,5,ph,12,'#6ac7ff');wv(30,6,ph*1.3+1.4,14,'#c78bff');wv(44,5,ph*.8+2.6,16,'#ff9d6b');
 st(x,60,10,4*tw(q,0),'#fff');st(x,12,10,3*tw(q,2),'#ffd23f');st(x,64,62,3*tw(q,4),'#fff')};
/* space : planète à anneau, lune, satellite en orbite */
GL.space=(x,H)=>{const q=H.q,a=q*PI*2-1.2;
 st(x,10,12,3.4*tw(q,0),'#fff');st(x,62,10,3*tw(q,1),'#ffd23f');st(x,64,58,3.4*tw(q,2),'#fff');st(x,8,56,2.6*tw(q,3),'#ffd23f');
 x.save();x.translate(34,38);x.rotate(-.35);
 x.lineWidth=3.2;x.beginPath();x.ellipse(0,0,28,8,0,PI,PI*2);x.stroke();
 x.restore();
 H.f(()=>x.arc(34,38,14,0,6.2832));
 x.lineWidth=2;H.s(()=>{x.moveTo(22,32);x.quadraticCurveTo(34,36,46,31);x.moveTo(21,42);x.quadraticCurveTo(34,46,47,41)});x.lineWidth=3.2;
 x.save();x.translate(34,38);x.rotate(-.35);x.beginPath();x.ellipse(0,0,28,8,0,0,PI);x.stroke();
 const sx=28*CO(a),sy=8*SN(a);if(sy>0||q===0||true){x.save();x.translate(sx,sy);x.rotate(.35);fl(x,'#e8e8ee',()=>H.R(-2.5,-2.5,5,5,1));x.lineWidth=1.6;ln(x,TH.ink,1.6,()=>{x.moveTo(-3,0);x.lineTo(-8,0);x.moveTo(3,0);x.lineTo(8,0)});x.restore()}
 x.restore();
 H.f(()=>x.arc(56,19,3.4,0,6.2832))};
/* bulles : amas de bulles irisées qui montent */
GL.bulles=(x,H)=>{const q=H.q,B=[[27,42,17],[52,26,11],[19,17,7],[54,54,6.5]];
 B.forEach(([cx,cy,r],i)=>{const dy=q>0?-SN(q*PI)*5*(1+i*.25):0,dx=q>0?SN(q*PI*3+i)*1.6:0,X=cx+dx,Y=cy+dy;H.f(()=>x.arc(X,Y,r,0,6.2832));ln(x,'#ff7ac8',2,()=>x.arc(X,Y,r*.74,.15,.95));ln(x,'#4fd4ff',2,()=>x.arc(X,Y,r*.74,PI+.2,PI+.9));ln(x,'#fff',2.4,()=>x.arc(X,Y,r*.62,PI*1.05,PI*1.5));fl(x,'#fff',()=>x.arc(X-r*.42,Y-r*.5,Math.max(1.2,r*.1),0,6.2832),.9)})};
/* glitch : écran corrompu, tranches décalées, bruit */
GL.glitch=(x,H)=>{const q=H.q,s=Math.floor(q*10),hs=(i)=>q>0?((s*7+i*13+3)%5-2)*3.2*(1-q*q):((i%3)-1)*2.4;
 H.f(()=>H.R(5,9,62,48,7));
 const sc=(dx)=>{fl(x,'#bfe9ff',()=>x.rect(10,14,52,38),.7);fl(x,'#ffd23f',()=>x.arc(24,26,6,0,6.2832));fl(x,'#5fbf7a',()=>{x.moveTo(8,52);x.lineTo(28,32);x.lineTo(40,44);x.lineTo(50,34);x.lineTo(66,52);x.closePath()})};
 [[14,9],[23,7],[30,10],[40,6],[46,8]].forEach(([y0,h],i)=>{x.save();x.beginPath();x.rect(10,y0,52,h);x.clip();x.translate(hs(i),0);sc();x.restore();fl(x,i%2?'#4fd4ff':'#e5484d',()=>x.rect(10+hs(i),y0+h-1.3,52,1.6),.85)});
 [[48,18,5,3],[16,46,4,3],[56,28,5,3],[34,12,4,3]].forEach(([a,b,w,h],i)=>fl(x,TH.ink,()=>x.rect(a+hs(i+2),b,w,h)));
 x.lineWidth=3.2;H.s(()=>H.R(5,9,62,48,7));x.lineWidth=2.6;H.s(()=>{x.moveTo(26,63);x.lineTo(46,63)})};
/* voitures : coupé sport, roues à rayons, spoiler et phares */
GL.cars=(x,H)=>{const q=H.q,bob=q>0?SN(q*PI*14)*.7*e(q):0,ra=q*PI*8;
 x.save();x.translate(0,bob);
 H.f(()=>{x.moveTo(5,47);x.lineTo(5,40);x.quadraticCurveTo(5,36,10,35);x.lineTo(22,33);x.lineTo(32,25);x.quadraticCurveTo(36,22,42,22);x.lineTo(52,23);x.quadraticCurveTo(58,24,61,31);x.lineTo(64,33);x.quadraticCurveTo(68,35,68,40);x.lineTo(68,47);x.closePath()});
 fl(x,'#bfe9ff',()=>{x.moveTo(29,33);x.lineTo(35,27);x.quadraticCurveTo(37,25.5,40,25.5);x.lineTo(40,33);x.closePath()});fl(x,'#bfe9ff',()=>{x.moveTo(44,33);x.lineTo(44,25.5);x.lineTo(50,26);x.quadraticCurveTo(54,27,57,33);x.closePath()});
 x.lineWidth=2;H.s(()=>{x.moveTo(29,33);x.lineTo(35,27);x.quadraticCurveTo(37,25.5,40,25.5);x.lineTo(40,33);x.closePath();x.moveTo(44,33);x.lineTo(44,25.5);x.lineTo(50,26);x.quadraticCurveTo(54,27,57,33);x.closePath()});x.lineWidth=3.2;
 H.s(()=>{x.moveTo(6,33);x.lineTo(6,26)});H.k(()=>H.R(2,24,11,3.6,1.6));
 fl(x,'#ffd23f',()=>H.R(63,36,5,4,1.5));fl(x,'#e5484d',()=>H.R(5,38,3,4,1.2));
 H.s(()=>{x.moveTo(28,40);x.lineTo(46,40)});
 [[19,47],[54,47]].forEach(([cx,cy])=>{fl(x,TH.ink,()=>x.arc(cx,cy,8.4,0,6.2832));fl(x,'#e8e8ee',()=>x.arc(cx,cy,4.6,0,6.2832));ln(x,TH.ink,1.6,()=>{for(let i=0;i<5;i++){const a=ra+i*PI*2/5;x.moveTo(cx,cy);x.lineTo(cx+4.4*CO(a),cy+4.4*SN(a))}})});
 x.restore();
 if(q>0){x.save();x.strokeStyle=TH.ink;x.lineWidth=2.2;x.globalAlpha=.6;for(let i=0;i<3;i++){const t=((q*3+i/3)%1),y=30+i*8;x.beginPath();x.moveTo(-2-t*4,y);x.lineTo(-12*t+0,y);x.stroke()}x.restore();fl(x,'#f5a23c',()=>{x.moveTo(5,50);x.lineTo(-3-4*e(q),51);x.lineTo(5,53);x.closePath()},.9)}};
/* animaux : tête de chat, oreilles, moustaches, miaulement */
GL.animals=(x,H)=>{const q=H.q,m=q>0?e(cl(q*1.6)):0,ear=q>0?SN(q*PI*6)*.05*(1-q):0;
 x.save();x.translate(14,10);x.rotate(-ear);x.translate(-14,-10);x.restore();
 H.f(()=>{x.moveTo(12,30);x.lineTo(14,10);x.lineTo(28,20);x.quadraticCurveTo(36,18,44,20);x.lineTo(58,10);x.lineTo(60,30);x.quadraticCurveTo(66,40,58,52);x.quadraticCurveTo(48,64,36,64);x.quadraticCurveTo(24,64,14,52);x.quadraticCurveTo(6,40,12,30);x.closePath()});
 fl(x,'#ff9db8',()=>{x.moveTo(17,15);x.lineTo(25,21);x.lineTo(17,27);x.closePath()},.8);fl(x,'#ff9db8',()=>{x.moveTo(55,15);x.lineTo(47,21);x.lineTo(55,27);x.closePath()},.8);
 const by=q>0&&SN(q*PI*5)>.85?.4:1;[[27,38],[45,38]].forEach(([cx,cy])=>{fl(x,TH.ink,()=>x.ellipse(cx,cy,3.4,4.6*by,0,0,6.2832));fl(x,'#fff',()=>x.arc(cx-1,cy-1.6,1.1,0,6.2832))});
 fl(x,'#ff7aa2',()=>{x.moveTo(32.5,45);x.lineTo(39.5,45);x.lineTo(36,49.5);x.closePath()});
 x.lineWidth=2.4;H.s(()=>{x.moveTo(36,49.5);x.lineTo(36,52);x.moveTo(36,52);x.quadraticCurveTo(32,56,28.5,52.5);x.moveTo(36,52);x.quadraticCurveTo(40,56,43.5,52.5)});
 if(m>0){fl(x,'#b8324a',()=>x.ellipse(36,57,4.2*m,3.2*m,0,0,6.2832),.95);fl(x,'#ff9db8',()=>x.ellipse(36,58.6,2.4*m,1.4*m,0,0,6.2832))}
 x.lineWidth=1.8;H.s(()=>{x.moveTo(8,44);x.lineTo(21,46);x.moveTo(7,50);x.lineTo(21,50);x.moveTo(64,44);x.lineTo(51,46);x.moveTo(65,50);x.lineTo(51,50)});x.lineWidth=3.2};
/* thérémine : boîtier sur pieds, antenne de hauteur, boucle de volume, main et ondes */
GL.theremin=(x,H)=>{const q=H.q,sh=q>0?q*8:0;
 H.f(()=>H.R(6,44,46,16,4));
 H.s(()=>{x.moveTo(12,60);x.lineTo(10,68);x.moveTo(46,60);x.lineTo(48,68)});
 H.s(()=>x.arc(25,52,2.8,0,6.2832));H.s(()=>x.arc(36,52,2.8,0,6.2832));x.lineWidth=2;H.s(()=>{x.moveTo(25,50);x.lineTo(25,48.6);x.moveTo(36,50);x.lineTo(37.4,48.8)});x.lineWidth=3.2;
 H.s(()=>x.ellipse(14,32,8,11,0,0,6.2832));H.s(()=>{x.moveTo(14,43);x.lineTo(14,44)});
 H.s(()=>{x.moveTo(60,12);x.lineTo(60,50);x.lineTo(52,52)});H.f(()=>x.arc(60,10,3,0,6.2832));
 
 [6,10,14].forEach((r,i)=>ln(x,TH.ink,2,()=>x.arc(60,30,r+(q>0?(sh+i*2)%4:0),PI*.72,PI*1.28)));
 if(q>0){x.save();x.globalAlpha=.8;x.lineWidth=2;x.strokeStyle='#a47bd6';x.beginPath();for(let i=0;i<=16;i++){const X=22+i*1.1,Y=14+SN(i*.8+q*18)*3*e(q);i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();x.restore()}};
/* cinéma : clap de tournage et note de musique */
GL.vang=(x,H)=>{const q=H.q,a=-(q>0?20*Math.max(0,CO(q*PI*3))*(1-q):12)*PI/180;
 H.f(()=>H.R(8,28,56,36,5));
 x.lineWidth=2;H.s(()=>{x.moveTo(8,40);x.lineTo(64,40)});x.lineWidth=3.2;
 fl(x,TH.ink,()=>x.arc(26,55,3.4,0,6.2832));ln(x,TH.ink,2.6,()=>{x.moveTo(29.4,55);x.lineTo(29.4,44);x.quadraticCurveTo(36,45,36,50)});
 ln(x,TH.ink,2,()=>{x.moveTo(42,48);x.lineTo(58,48);x.moveTo(42,54);x.lineTo(55,54);x.moveTo(42,59);x.lineTo(52,59)});
 x.save();x.translate(10,28);x.rotate(a);
 H.f(()=>H.R(0,-11,54,10,2.4));
 x.save();x.beginPath();H.R(0,-11,54,10,2.4);x.clip();for(let i=0;i<5;i++)fl(x,TH.ink,()=>{x.moveTo(3+i*11,-11);x.lineTo(9+i*11,-11);x.lineTo(5+i*11,-1);x.lineTo(-1+i*11,-1);x.closePath()});x.restore();
 x.restore();
 fl(x,'#ffd23f',()=>x.arc(10,28,2.2,0,6.2832))};
/* fx : pédale d'effet, potards, LED et interrupteur au pied */
GL.fxbox=(x,H)=>{const q=H.q,on=q>0&&Math.floor(q*6)%2===0,r=q>0?q*2:0;
 H.f(()=>H.R(14,6,44,60,7));
 H.k(()=>H.R(9,20,5,7,1));H.k(()=>H.R(58,20,5,7,1));
 [[27,19],[45,19]].forEach(([cx,cy],i)=>{H.s(()=>x.arc(cx,cy,5.4,0,6.2832));x.save();x.translate(cx,cy);x.rotate(-.8+i*1.2+r);x.lineWidth=2;x.beginPath();x.moveTo(0,0);x.lineTo(0,-4.4);x.stroke();x.restore()});
 fl(x,on?'#ff4a3d':'#7a2a2a',()=>x.arc(36,31,3.4,0,6.2832));if(on)fl(x,'#ff4a3d',()=>x.arc(36,31,7,0,6.2832),.25);x.lineWidth=1.8;H.s(()=>x.arc(36,31,3.4,0,6.2832));x.lineWidth=3.2;
 fl(x,'#fff6d6',()=>H.R(21,38,30,10,2.5),.9);x.lineWidth=2;H.s(()=>H.R(21,38,30,10,2.5));x.lineWidth=3.2;
 fl(x,'#ffd23f',()=>{x.moveTo(38,39.5);x.lineTo(32,44);x.lineTo(35.6,44);x.lineTo(34,47);x.lineTo(40.6,42.2);x.lineTo(36.8,42.2);x.closePath()});
 H.s(()=>x.arc(36,57,6.4,0,6.2832));x.lineWidth=2;H.s(()=>x.arc(36,57,3,0,6.2832));x.lineWidth=3.2};
/* chiptune : manette 8 bits, onde carrée qui défile, boutons qui s'enfoncent */
GL.chip=(x,H)=>{const q=H.q,off=q>0?(q*30)%12:0,pa=q>0&&Math.floor(q*8)%2===0,pb=q>0&&Math.floor(q*8)%2===1;
 x.save();x.lineWidth=3;x.lineJoin='miter';x.strokeStyle='#2f9e44';x.beginPath();for(let xx=4;xx<=68;xx++){const v=((xx+off)%12)<6?7:15;xx===4?x.moveTo(xx,v):x.lineTo(xx,v)}x.stroke();x.restore();
 H.f(()=>H.R(4,22,64,38,10));
 fl(x,TH.ink,()=>H.R(10,35,18,6,1.5));fl(x,TH.ink,()=>H.R(16,29,6,18,1.5));fl(x,'#fff',()=>x.arc(19,38,1.6,0,6.2832),.5);
 H.f(()=>H.R(26,47,8,4,2));H.f(()=>H.R(36,47,8,4,2));
 fl(x,pb?'#ff6a6e':'#e5484d',()=>x.arc(53,46+(pb?1:0),4.4,0,6.2832));x.lineWidth=1.8;H.s(()=>x.arc(53,46+(pb?1:0),4.4,0,6.2832));
 fl(x,pa?'#ff6a6e':'#e5484d',()=>x.arc(61,38+(pa?1:0),4.4,0,6.2832));H.s(()=>x.arc(61,38+(pa?1:0),4.4,0,6.2832));x.lineWidth=3.2};
/* prophet vs : d'après la face avant — joystick vectoriel A/B/C/D, potards, écran, touches bleues de sélection, clavier */
GL.vs=(x,H)=>{const q=H.q,a=q*2*PI,jx=q>0?3*CO(a)*e(q):0,jy=q>0?3*SN(a*1.3)*e(q):0,B='#2d7de0',lit=q>0?Math.floor(q*8)%8:-1;
 H.f(()=>H.R(3,5,66,40,5));
 fl(x,B,()=>x.rect(8,9,56,1.8));fl(x,B,()=>x.rect(8,40.4,56,1.6));
 [[18,14.5,14.5,21.5,20,20],[18,39,14.5,34,21.5,34],[6,27,11,23.5,11,30.5],[30,27,25,23.5,25,30.5]].forEach(([a0,b0,a1,b1,a2,b2])=>{x.save();x.beginPath();x.moveTo(a0,b0);x.lineTo(a1,b1);x.lineTo(a2,b2);x.closePath();x.fillStyle=B;x.fill();x.lineWidth=1.3;x.stroke();x.restore()});
 fl(x,'#fff',()=>x.arc(18,27,4.2,0,6.2832),.8);x.lineWidth=2;H.s(()=>x.arc(18,27,4.2,0,6.2832));x.lineWidth=3.2;
 x.lineWidth=2.4;H.s(()=>{x.moveTo(18,27);x.lineTo(18+jx,27+jy)});x.lineWidth=3.2;fl(x,TH.ink,()=>x.arc(18+jx,27+jy,2.6,0,6.2832));
 [[36,18],[36,34]].forEach(([cx,cy],i)=>{H.s(()=>x.arc(cx,cy,3.6,0,6.2832));x.save();x.translate(cx,cy);x.rotate(-.7+i*1.1+(q>0?SN(q*PI*2)*.5:0));x.lineWidth=1.8;x.beginPath();x.moveTo(0,0);x.lineTo(0,-3.4);x.stroke();x.restore()});
 fl(x,'#cfe3a6',()=>H.R(43,14,13,6,1.5));x.lineWidth=1.6;H.s(()=>H.R(43,14,13,6,1.5));x.lineWidth=1.2;H.s(()=>{x.moveTo(45,17);x.lineTo(54,17)});x.lineWidth=3.2;
 fl(x,'#3b0c0c',()=>H.R(58,14,8,6,1.2));const d1=q>0&&Math.floor(q*10)%2===0;ln(x,d1?'#ff4b4b':'#b22a2a',1.1,()=>{x.rect(59.4,15.6,2,2.8);x.rect(62.4,15.6,2,2.8)});
 for(let i=0;i<8;i++){const bx=39+i*3.5,on=i===lit;fl(x,on?'#9fd0ff':B,()=>x.rect(bx,29,2.6,5.2),on?1:.95);if(on)ln(x,'#fff',.8,()=>x.rect(bx,29,2.6,5.2))}
 fl(x,TH.ink,()=>H.R(38,22,3,2.6,.6),.9);fl(x,'#f08a2c',()=>H.R(61,22,5,2.6,.8));
 H.f(()=>H.R(3,47,66,17,3));
 for(let i=1;i<15;i++){x.save();x.strokeStyle=TH.ink;x.lineWidth=.9;x.globalAlpha=.7;x.beginPath();x.moveTo(3+i*4.4,47);x.lineTo(3+i*4.4,64);x.stroke();x.restore()}
 [0,1,3,4,5,7,8,10,11,12].forEach(i=>fl(x,TH.ink,()=>H.R(3+(i+1)*4.4-1.5,47,3,9.5,.8)))};
}
/* logos v10 : micro, nappe, space, bulles, ambre, laser, romplers et synthés distincts */
{const PI=Math.PI,SN=Math.sin,CO=Math.cos,cl=v=>Math.max(0,Math.min(1,v)),e=q=>SN(PI*q);
const fl=(x,c,d,a)=>{x.save();x.beginPath();d();x.globalAlpha=a==null?1:a;x.fillStyle=c;x.fill();x.restore()};
const ln=(x,c,w,d)=>{x.save();x.strokeStyle=c;x.lineWidth=w;x.beginPath();d();x.stroke();x.restore()};
const st=(x,cx,cy,r,c)=>fl(x,c,()=>{x.moveTo(cx,cy-r);x.quadraticCurveTo(cx,cy,cx+r,cy);x.quadraticCurveTo(cx,cy,cx,cy+r);x.quadraticCurveTo(cx,cy,cx-r,cy);x.quadraticCurveTo(cx,cy,cx,cy-r)});
const tw=(q,i)=>q>0?.55+.45*SN(q*PI*6+i*1.7):1;
const kn=(x,H,cx,cy,r,a)=>{H.s(()=>H.C(cx,cy,r));x.lineWidth=1.8;H.s(()=>{x.moveTo(cx,cy);x.lineTo(cx+CO(a)*r,cy+SN(a)*r)});x.lineWidth=3.2};
const kb=(x,H,l,t,w,h,n)=>{H.f(()=>H.R(l,t,w,h,3));const u=w/n;x.lineWidth=2;for(let i=1;i<n;i++)H.s(()=>{x.moveTo(l+u*i,t+2);x.lineTo(l+u*i,t+h-2)});x.lineWidth=3.2;for(let i=0;i<n-1;i++)if(i%7!==2&&i%7!==6)H.k(()=>H.R(l+u*(i+1)-u*.27,t,u*.54,h*.58,1))};
const lcdB=(x,H,l,t,w,h,bg)=>{x.beginPath();H.R(l,t,w,h,2);x.fillStyle=bg;x.fill();x.lineWidth=1.8;x.stroke();x.lineWidth=3.2};
const led=(x,cx,cy,on,col)=>{x.beginPath();x.arc(cx,cy,1.8,0,6.2832);x.fillStyle=on?(col||'#e5484d'):TH.pn;x.fill();x.lineWidth=1.3;x.stroke();x.lineWidth=3.2};
const bt=(x,H,l,t,w,h,on,c)=>{x.beginPath();H.R(l,t,w,h,1);x.fillStyle=on?c:TH.pn;x.fill();x.lineWidth=1.2;x.stroke();x.lineWidth=3.2};
const jack=(x,cx,cy)=>{x.beginPath();x.arc(cx,cy,2.7,0,6.2832);x.fillStyle=TH.pn;x.fill();x.lineWidth=1.4;x.stroke();x.beginPath();x.arc(cx,cy,1.1,0,6.2832);x.fillStyle=TH.ink;x.fill();x.lineWidth=3.2};
const cable=(x,x0,y0,x1,y1,sag,col)=>{x.save();x.strokeStyle=col;x.lineWidth=2.4;x.lineCap='round';x.beginPath();x.moveTo(x0,y0);x.bezierCurveTo(x0,y0+sag,x1,y1+sag,x1,y1);x.stroke();x.restore();x.lineWidth=3.2};
const sld=(x,H,px,y0,y1,y,w)=>{x.lineWidth=1.6;H.s(()=>{x.moveTo(px,y0);x.lineTo(px,y1)});x.lineWidth=3.2;H.k(()=>H.R(px-w/2,y-1.4,w,2.8,.6))};
/* sampler : micro de studio à capsule et ondes */
GL.sampler=(x,H)=>{const q=H.q,v=q>0?1+.04*SN(q*PI*14)*e(q):1;
 x.save();x.translate(36,22);x.scale(v,v);x.translate(-36,-22);
 H.f(()=>H.R(24,5,24,36,12));x.lineWidth=1.6;H.s(()=>{x.moveTo(24,16);x.lineTo(48,16);x.moveTo(24,23);x.lineTo(48,23);x.moveTo(24,30);x.lineTo(48,30);x.moveTo(30,7);x.lineTo(30,39);x.moveTo(36,5);x.lineTo(36,41);x.moveTo(42,7);x.lineTo(42,39)});x.lineWidth=3.2;
 x.restore();
 fl(x,TH.ink,()=>H.R(23,38,26,5,2));
 H.s(()=>{x.moveTo(15,24);x.bezierCurveTo(15,52,57,52,57,24)});H.s(()=>{x.moveTo(36,49);x.lineTo(36,60)});H.f(()=>x.ellipse(36,63,15,3.6,0,0,6.2832));
 if(q>0)[0,.3].forEach(d=>{const t=cl((q-d)/.6);if(t>0&&t<1){x.save();x.globalAlpha=.9*(1-t);x.lineWidth=2.2;x.strokeStyle=TH.ink;x.beginPath();x.arc(36,24,24+t*8,-.6,.6);x.stroke();x.beginPath();x.arc(36,24,24+t*8,PI-.6,PI+.6);x.stroke();x.restore()}});
 if(q<=0){x.lineWidth=2;x.globalAlpha=.6;H.s(()=>x.arc(36,24,27,-.5,.5));H.s(()=>x.arc(36,24,27,PI-.5,PI+.5));x.globalAlpha=1;x.lineWidth=3.2}};
/* nappe : vagues parallèles superposées, ton sur ton */
GL.pad=(x,H)=>{const q=H.q,ph=q*PI*2;
 x.save();x.beginPath();H.R(4,6,64,60,9);x.clip();
 for(let j=0;j<4;j++){const yc=21+j*12,top=i=>yc+4*SN(i/72*PI*2.5+ph);
  H.f(()=>{x.moveTo(2,top(2));for(let i=4;i<=70;i+=2)x.lineTo(i,top(i));x.lineTo(70,70);x.lineTo(2,70);x.closePath()})}
 x.restore();
 H.s(()=>H.R(4,6,64,60,9))};
/* space : planète à anneau inclinée et étoiles */
GL.space=(x,H)=>{const q=H.q,w=q>0?.13*SN(q*PI*2):0,bob=q>0?-2.5*SN(q*PI*2):0;
 st(x,11,13,3.6*tw(q,0),TH.ink);st(x,61,12,2.8*tw(q,1),'#ffd23f');st(x,61,60,3.4*tw(q,2),TH.ink);st(x,11,58,2.6*tw(q,3),'#ffd23f');
 x.save();x.translate(36,36+bob);x.rotate(-.3+w);
 x.lineWidth=3.2;x.beginPath();x.ellipse(0,0,30,9,0,PI,PI*2);x.stroke();
 H.f(()=>x.arc(0,0,15,0,6.2832));
 x.save();x.beginPath();x.arc(0,0,13.4,0,6.2832);x.clip();x.lineWidth=2;x.beginPath();x.moveTo(-16,-6);x.lineTo(16,-6);x.moveTo(-16,3);x.lineTo(16,3);x.stroke();x.restore();
 x.lineWidth=3.2;x.beginPath();x.ellipse(0,0,30,9,0,0,PI);x.stroke();
 x.restore()};
/* bulles : cyan et blanc, bien espacées */
GL.bulles=(x,H)=>{const q=H.q,B=[[22,45,14],[48,29,9.5],[26,13,5.5],[54,57,5]];
 B.forEach(([cx,cy,r],i)=>{const dy=q>0?-SN(q*PI)*5*(1+i*.2):0,dx=q>0?SN(q*PI*3+i)*1.4:0,X=cx+dx,Y=cy+dy;
  H.f(()=>x.arc(X,Y,r,0,6.2832));
  ln(x,'#fff',2.2,()=>x.arc(X,Y,r*.68,PI*1.08,PI*1.55));
  ln(x,'#4fd4ff',2,()=>x.arc(X,Y,r*.68,.2,.9));
  fl(x,'#fff',()=>x.arc(X-r*.38,Y-r*.42,Math.max(1.2,r*.09),0,6.2832),.95)})};
/* ambre : cabochon poli, dégradé, reflet et moustique piégé */
GL.ambre=(x,H)=>{const q=H.q,P=()=>{x.moveTo(34,7);x.bezierCurveTo(52,5,67,20,65,38);x.bezierCurveTo(63,56,48,67,32,65);x.bezierCurveTo(14,63,6,48,8,31);x.bezierCurveTo(10,16,22,8,34,7);x.closePath()};
 const g=x.createRadialGradient(26,24,2,36,38,36);g.addColorStop(0,'#ffe9a0');g.addColorStop(.45,'#f6b04a');g.addColorStop(1,'#b9601a');
 x.save();x.beginPath();P();x.fillStyle=g;x.fill();x.clip();
 const fw=q>0?SN(q*PI*18):0;
 x.save();x.translate(37,39);x.rotate(-.55);
 [-1,1].forEach(s=>{x.save();x.translate(s*2,-4);x.rotate(s*(.5+.18*fw));x.beginPath();x.ellipse(0,-6,3,8,0,0,6.2832);x.fillStyle='rgba(255,255,255,.45)';x.fill();x.lineWidth=1;x.strokeStyle=TH.ink;x.stroke();x.restore()});
 x.lineWidth=1.1;x.strokeStyle=TH.ink;x.beginPath();[-1,1].forEach(s=>{[-3,0,3].forEach((y,k)=>{x.moveTo(s*2,y);x.lineTo(s*(6+k),y+3+k*2)})});x.stroke();
 x.fillStyle=TH.ink;x.beginPath();x.ellipse(0,7,2.6,6.5,0,0,6.2832);x.fill();x.beginPath();x.ellipse(0,-1,2.8,3.6,0,0,6.2832);x.fill();x.beginPath();x.arc(0,-7.5,2.4,0,6.2832);x.fill();
 x.restore();
 [[19,48,2],[50,19,1.5],[52,50,1.2]].forEach(([a,b,r])=>ln(x,TH.ink,1,()=>x.arc(a,b,r,0,6.2832)));
 x.globalAlpha=.55;
 fl(x,'#fff',()=>{x.moveTo(15,28);x.bezierCurveTo(17,18,28,12,42,12);x.bezierCurveTo(30,17,22,22,15,28)},.7);
 fl(x,'#fff',()=>x.arc(48,14.5,1.7,0,6.2832),.8);
 if(q>0){const sp=-14+q*96;fl(x,'#fff',()=>{x.moveTo(sp,0);x.lineTo(sp+9,0);x.lineTo(sp-9,72);x.lineTo(sp-18,72);x.closePath()},.32*e(q))}
 x.restore();
 x.lineWidth=3.2;H.s(P)};
/* laser : pistolet à canon long, centré */
GL.laser=(x,H)=>{const q=H.q,rc=q>0?-3*Math.max(0,SN(q*PI*4))*(1-q):0,g=q>0?e(cl(q*2)):0;
 x.save();x.translate(rc,-1);
 H.f(()=>{x.moveTo(12,25);x.lineTo(6,13);x.lineTo(20,21);x.closePath()});
 H.f(()=>{x.moveTo(8,33);x.bezierCurveTo(8,23,20,20,29,24);x.lineTo(34,27);x.lineTo(34,41);x.lineTo(29,44);x.bezierCurveTo(20,48,8,45,8,33);x.closePath()});
 H.f(()=>{x.moveTo(15,44);x.lineTo(27,44);x.lineTo(30,60);x.quadraticCurveTo(30,64,26,64);x.lineTo(20,64);x.quadraticCurveTo(16,64,16,60);x.closePath()});
 x.lineWidth=2;H.s(()=>{x.moveTo(19,52);x.lineTo(27,52);x.moveTo(20,57);x.lineTo(28,57)});x.lineWidth=3.2;
 H.f(()=>H.R(34,29,22,10,3));
 x.lineWidth=2.2;[40,45.5,51].forEach(a=>H.s(()=>{x.moveTo(a,30);x.lineTo(a,38)}));x.lineWidth=3.2;
 H.f(()=>H.R(56,27,4,14,2));
 H.f(()=>x.ellipse(63,34,2.6,4.6,0,0,6.2832));
 x.restore();
 if(g>0){st(x,64+rc,33,3+9*g,'#ffd23f');ln(x,'#ffd23f',2,()=>x.arc(64+rc,33,5+7*g,-.8,.8))}};
/* romplers : sans clavier, chacun sa signature */
GL.d50=(x,H)=>{const q=H.q,on=Math.floor(q*15.99);H.f(()=>H.R(3,14,66,42,4));
 lcdB(x,H,8,18,38,15,'#cfe3f7');x.fillStyle='#2a4a7a';for(let i=0;i<9;i++){const hh=2+5*(.5+.5*SN(i*.8+(q>0?q*10:0)));x.fillRect(11+i*3.9,30-hh,2.6,hh)}
 sld(x,H,56,19,33,24+(q>0?8*SN(q*PI*2)*e(q):0),7);
 for(let r=0;r<2;r++)for(let i=0;i<8;i++)bt(x,H,8+i*7.4,38+r*8,5.4,4.4,q>0&&on===r*8+i,'#4fa3ff')};
GL.m1=(x,H)=>{const q=H.q,on=Math.floor(q*8.99);H.f(()=>H.R(3,12,66,46,4));
 lcdB(x,H,7,17,34,21,'#d3e5ee');x.fillStyle='#1d3b55';x.fillRect(10,21,16,3);x.fillRect(10,27,26,3);x.fillRect(10,33,12,2.6);if(q>0&&SN(q*PI*8)>0)x.fillRect(28,33,4,2.6);
 for(let j=0;j<3;j++)for(let i=0;i<3;i++)bt(x,H,47+i*6.6,17+j*6.6,5,5,q>0&&on===j*3+i,'#ffd23f');
 x.lineWidth=2;H.s(()=>{x.moveTo(8,48);x.lineTo(64,48)});x.lineWidth=3.2;H.k(()=>H.R(30+(q>0?14*SN(q*PI*2)*e(q):0),45.6,8,4.8,1.5))};
GL.jd800=(x,H)=>{const q=H.q;H.f(()=>H.R(3,12,66,48,4));
 lcdB(x,H,7,16,22,10,'#c8ccff');x.fillStyle='#2a2f90';for(let i=0;i<5;i++){const hh=2+((i*4+Math.floor(q*10))%4)*1.4;x.fillRect(10+i*3.8,24-hh,2.4,hh)}
 for(let i=0;i<3;i++)kn(x,H,41+i*10,21,3.1,-2.2+i*.9+1.8*e(q)*SN(i+1));
 for(let i=0;i<10;i++)sld(x,H,8+i*6.3,31,55,[39,35,43,37,42,36,44,35,40,38][i]+4*SN(q*PI*2+i*.7)*e(q),4.4)};
GL.jv1080=(x,H)=>{const q=H.q,a=-2.2+3.6*e(q);H.f(()=>H.R(3,18,66,36,3));
 x.lineWidth=1.8;H.s(()=>{x.moveTo(12,18);x.lineTo(12,54);x.moveTo(60,18);x.lineTo(60,54)});x.lineWidth=3.2;
 [[7.5,24],[7.5,48],[64.5,24],[64.5,48]].forEach(([a2,b])=>{x.beginPath();x.arc(a2,b,1.7,0,6.2832);x.fillStyle=TH.ink;x.fill()});
 x.beginPath();H.R(16,23,30,14,2);x.fillStyle='#2a1b08';x.fill();x.lineWidth=1.8;x.stroke();x.fillStyle='#ffb02e';for(let i=0;i<8;i++){const hh=3+((i*5+Math.floor(q*14))%5)*1.5;x.fillRect(19+i*3.5,35-hh,2.4,hh)}x.lineWidth=3.2;
 kn(x,H,54,30,5.4,a);
 for(let i=0;i<6;i++)bt(x,H,16+i*7.2,42,5.4,4,q>0&&i===Math.floor(q*5.9),'#ffb02e')};
GL.sc88=(x,H)=>{const q=H.q;H.f(()=>H.R(3,16,66,40,7));
 lcdB(x,H,8,21,56,18,'#0e2a14');x.fillStyle='#7dff9a';for(let i=0;i<18;i++){const hh=2+((i*5+Math.floor(q*16))%7)*1.9;x.fillRect(10.4+i*3,37-hh,2,hh)}
 for(let i=0;i<3;i++)kn(x,H,14+i*10,48,3,-2.2+i*.9+1.8*e(q)*SN(i+1));
 for(let i=0;i<6;i++)bt(x,H,44+i*3.9,45.5,2.8,5,q>0&&i===Math.floor(q*5.9),'#7dff9a')};
GL.mello=(x,H)=>{const q=H.q,ra=q*PI*4;H.f(()=>H.R(3,12,66,46,4));
 [[22,28],[50,28]].forEach(([cx,cy],i)=>{x.beginPath();x.arc(cx,cy,11,0,6.2832);x.fillStyle=TH.pn;x.fill();x.lineWidth=2;x.stroke();for(let k=0;k<3;k++){const a=ra*(i?-1:1)+k*2.094;x.lineWidth=1.8;H.s(()=>{x.moveTo(cx,cy);x.lineTo(cx+CO(a)*9,cy+SN(a)*9)})}x.beginPath();x.arc(cx,cy,2.2,0,6.2832);x.fillStyle=TH.ink;x.fill()});
 x.lineWidth=1.8;H.s(()=>{x.moveTo(22,39);x.lineTo(50,39)});H.k(()=>H.R(32,37,8,4,1));
 x.lineWidth=1.8;H.s(()=>{x.moveTo(10,46);x.lineTo(62,46);x.moveTo(10,50);x.lineTo(62,50);x.moveTo(10,54);x.lineTo(62,54)});x.lineWidth=3.2};
GL.fair=(x,H)=>{const q=H.q,pw=q*38;H.f(()=>H.R(8,8,52,36,6));x.beginPath();H.R(12,12,44,28,3);x.fillStyle='#10223a';x.fill();x.lineWidth=1.8;x.stroke();
 x.save();x.beginPath();x.rect(13,13,42,26);x.clip();x.strokeStyle='#9fd0ff';x.lineWidth=1.6;x.beginPath();for(let i=0;i<=42;i+=2){const Y=26+8*SN(i/42*PI*4+q*6)*SN(i/42*PI),X=13+i;if(i>pw&&q>0)break;i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();x.restore();x.strokeStyle=TH.ink;x.lineWidth=3.2;
 H.s(()=>{x.moveTo(60,34);x.bezierCurveTo(68,38,60,50,66,54)});H.f(()=>H.R(63,53,6,7,2));
 H.f(()=>H.R(8,49,46,12,3));H.k(()=>H.R(14,53,22,2.6,1));led(x,46,55,q>0&&SN(q*30)>0,'#9fd0ff')};
GL.emu2=(x,H)=>{const q=H.q;H.f(()=>H.R(3,12,66,46,4));lcdB(x,H,8,17,40,20,'#2a1019');x.save();x.beginPath();x.rect(9,18,38,18);x.clip();x.strokeStyle='#ff9fb4';x.lineWidth=1.5;x.beginPath();for(let i=0;i<=38;i+=2){const Y=27+7*SN(i*.5)*SN(i/38*PI);i?x.lineTo(9+i,Y):x.moveTo(9,Y)}x.stroke();x.restore();x.strokeStyle=TH.ink;
 if(q>0){x.lineWidth=1.4;H.s(()=>{x.moveTo(9+38*q,18);x.lineTo(9+38*q,36)})}x.lineWidth=3.2;
 for(let i=0;i<2;i++){x.beginPath();H.R(53,18+i*9,13,4,1);x.fillStyle=TH.ink;x.fill();led(x,60,28+i*0,false)}
 led(x,59,38,q>0&&SN(q*30)>0,'#ff9fb4');
 H.k(()=>H.R(8,44,30,3.6,1.5));H.f(()=>H.R(42,43,9,6,1.5));kn(x,H,60,47,4,-2+1.6*e(q))};
/* synthés : MS-20 (patch), ARP 2600 (curseurs), Polysix (joues en bois), CZ-101 (grand clavier) */
GL.ms20=(x,H)=>{const q=H.q,sw=q>0?SN(q*PI*3)*e(q):0;H.f(()=>H.R(3,8,66,56,4));
 for(let i=0;i<5;i++)kn(x,H,13+i*11.5,19,4.2,-2.2+i*.8+1.7*e(q)*SN(i+1));
 for(let i=0;i<3;i++)kn(x,H,12+i*10,37,2.4,-2+i*.9+1.5*e(q)*SN(i+2));
 x.lineWidth=1.6;H.s(()=>{x.moveTo(9,53);x.lineTo(33,53)});x.lineWidth=3.2;H.k(()=>H.R(15+(q>0?10*SN(q*PI*2)*e(q):0),51.6,6,3.2,1));
 for(let j=0;j<2;j++)for(let i=0;i<4;i++)jack(x,40+i*8,32+j*13);
 cable(x,40,32,64,45,7+4*sw,'#e5484d');cable(x,48,45,56,32,6-3*sw,'#4a90d9');cable(x,40,45,64,32,8+3*sw,'#ffd23f')};
GL.arp2600=(x,H)=>{const q=H.q,sw=q>0?SN(q*PI*2.5)*e(q):0;H.f(()=>H.R(3,8,66,56,4));
 for(let r=0;r<2;r++)for(let i=0;i<8;i++){const px=11+i*7.2,b=r?[41,37,43,39,42,38,44,40][i]:[19,23,17,25,21,24,18,22][i];sld(x,H,px,r?33:13,r?48:30,b+4*SN(q*PI*2+i+r*2)*e(q),4.6)}
 [12,22,32,42,52,62].forEach(a=>jack(x,a,56));
 cable(x,12,56,32,56,6+3*sw,'#e5484d');cable(x,42,56,62,56,6-2*sw,'#4a90d9')};
GL.polysix=(x,H)=>{const q=H.q,on=Math.floor(q*5.99);
 fl(x,'#a8743f',()=>{H.R(2,8,8,52,3)});fl(x,'#a8743f',()=>{H.R(62,8,8,52,3)});H.s(()=>H.R(2,8,8,52,3));H.s(()=>H.R(62,8,8,52,3));
 H.f(()=>H.R(10,8,52,31,2));
 for(let i=0;i<7;i++)sld(x,H,15+i*5.6,13,29,[20,25,17,26,21,24,19][i]+4*SN(q*PI*2+i*.9)*e(q),3.8);
 for(let i=0;i<6;i++)led(x,15+i*5.6,34.5,q>0&&i===on,'#e5484d');
 H.f(()=>H.R(50,32,10,5,2));if(q>0){x.globalAlpha=.5+.5*SN(q*30);H.k(()=>H.R(52,33.4,6,2.2,1));x.globalAlpha=1}
 kb(x,H,10,43,52,17,7)};
GL.cz101=(x,H)=>{const q=H.q;H.f(()=>H.R(3,10,66,22,5));lcdB(x,H,7,14,24,12,'#bfe9ee');x.fillStyle='#16606a';for(let i=0;i<5;i++){const hh=2+((i*3+Math.floor(q*12))%4)*1.6;x.fillRect(10+i*4.2,24-hh,2.6,hh)}
 for(let i=0;i<3;i++)sld(x,H,39+i*7,14,28,[19,23,18][i]+3*SN(q*PI*2+i)*e(q),3.8);
 led(x,62,16,q>0&&SN(q*30)>0);
 kb(x,H,3,35,66,28,9)};
}
/* logos v11 : instruments réalistes redessinés (silhouettes pleines, détails nets) et Prophet */
{const PI=Math.PI,SN=Math.sin,CO=Math.cos,cl=v=>Math.max(0,Math.min(1,v)),e=q=>SN(PI*q);
const fl=(x,c,d,a)=>{x.save();x.beginPath();d();x.globalAlpha=a==null?1:a;x.fillStyle=c;x.fill();x.restore()};
const ln=(x,c,w,d,a)=>{x.save();x.strokeStyle=c;x.lineWidth=w;x.globalAlpha=a==null?1:a;x.lineCap='round';x.beginPath();d();x.stroke();x.restore()};
const note=(x,H,nx,ny,al)=>{if(al<=0)return;x.globalAlpha=Math.min(1,al);H.k(()=>x.ellipse(nx,ny,3.1,2.3,-.45,0,6.2832));x.lineWidth=2;H.s(()=>{x.moveTo(nx+2.7,ny-.6);x.lineTo(nx+2.7,ny-10);x.quadraticCurveTo(nx+6,ny-9,nx+5.5,ny-5)});x.lineWidth=3.2;x.globalAlpha=1};
const pk=(x,H,l,t,w,h,n,on)=>{fl(x,'#fff',()=>H.R(l,t,w,h,3),.8);if(on>=0)H.f(()=>H.R(l+w/n*on+1.2,t+1.2,w/n-2.4,h-2.4,2));
 const u=w/n;x.lineWidth=1.8;H.s(()=>{for(let i=1;i<n;i++){x.moveTo(l+u*i,t);x.lineTo(l+u*i,t+h)}});x.lineWidth=3.2;
 for(let i=0;i<n-1;i++)if(i%7!==2&&i%7!==6)H.k(()=>H.R(l+u*(i+1)-u*.27,t,u*.54,h*.6,1));H.s(()=>H.R(l,t,w,h,3))};
const bz=(a,b,c,d)=>t=>{const u=1-t;return[u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]]};
const tube=(x,H,pt,w,n)=>{n=n||30;const A=[],B=[];for(let i=0;i<=n;i++){const t=i/n,p=pt(t),p2=pt(Math.min(1,t+.01)),p1=pt(Math.max(0,t-.01)),dx=p2[0]-p1[0],dy=p2[1]-p1[1],d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,hw=w(t)/2;A.push([p[0]+nx*hw,p[1]+ny*hw]);B.push([p[0]-nx*hw,p[1]-ny*hw])}
 H.f(()=>{A.forEach((a,i)=>i?x.lineTo(a[0],a[1]):x.moveTo(a[0],a[1]));for(let i=n;i>=0;i--)x.lineTo(B[i][0],B[i][1]);x.closePath()})};
const sym=(x,y0,seg)=>{const P=[[0,y0]];x.moveTo(0,y0);seg.forEach(s=>{x.bezierCurveTo(s[0],s[1],s[2],s[3],s[4],s[5]);P.push([s[4],s[5]])});
 for(let i=seg.length;i>=1;i--){const s=seg[i-1];x.bezierCurveTo(-s[2],s[3],-s[0],s[1],-P[i-1][0],P[i-1][1])}x.closePath()};
const grp=(x,cx,cy,a,s,f)=>{x.save();x.translate(cx,cy);x.rotate(a*PI/180);x.scale(s,s);f();x.restore();x.lineWidth=3.2};
const kn=(x,H,cx,cy,r,a)=>{H.s(()=>H.C(cx,cy,r));x.lineWidth=1.8;H.s(()=>{x.moveTo(cx,cy);x.lineTo(cx+CO(a)*r,cy+SN(a)*r)});x.lineWidth=3.2};
/* piano électrique : caisse avec boutons et clavier */
GL.epiano=(x,H)=>{const q=H.q,on=q>0?[0,2,4,6,5,3][Math.floor(q*6)%6]:-1;
 H.f(()=>H.R(4,10,64,26,5));H.k(()=>H.C(15,21,3));H.k(()=>H.C(26,21,3));x.lineWidth=2;H.s(()=>{x.moveTo(38,19);x.lineTo(60,19);x.moveTo(38,27);x.lineTo(60,27)});x.lineWidth=3.2;
 pk(x,H,4,36,64,26,7,on)};
/* clavinet : corps anguleux et inverseurs */
GL.clav=(x,H)=>{const q=H.q,on=q>0?[0,3,1,5,2,6,4,3,0,5][Math.floor(q*10)%10]:-1,sw=q>0?Math.floor(q*5)%5:-1;
 H.f(()=>{x.moveTo(4,36);x.lineTo(10,10);x.lineTo(62,10);x.lineTo(68,36);x.closePath()});
 for(let i=0;i<5;i++){x.beginPath();H.R(17+i*8.6,16,6,10,1.2);x.fillStyle=i===sw?'#e5484d':TH.pn;x.fill();x.lineWidth=1.4;x.stroke();x.beginPath();x.moveTo(17+i*8.6,i%2?21:16);x.lineTo(23+i*8.6,i%2?21:26);x.lineWidth=1.2;x.stroke()}
 x.lineWidth=2;H.s(()=>{x.moveTo(14,31);x.lineTo(58,31)});x.lineWidth=3.2;
 pk(x,H,4,36,64,26,7,on)};
/* orgue Hammond : tirettes et clavier */
GL.organ=(x,H)=>{const q=H.q;H.f(()=>H.R(4,8,64,28,4));
 const L=[10,16,6,18,12,8,16,10,14],C=['#8a5a2b','#8a5a2b','#fff','#fff','#2a2a33','#fff','#fff','#2a2a33','#fff'];
 L.forEach((l,i)=>{const px=11+i*6.2,y=12,len=l+(q>0?4*SN(q*PI*2+i*.8)*e(q):0);fl(x,C[i],()=>H.R(px-2,y,4,len+4,1.2));ln(x,TH.ink,1.3,()=>H.R(px-2,y,4,len+4,1.2));H.k(()=>H.C(px,y+len+5.5,1.6))});
 pk(x,H,4,40,64,22,7,-1)};
/* cordes : volute, chevilles et archet */
GL.strings=(x,H)=>{const q=H.q,dx=q>0?-5*SN(q*PI*2)*e(q):0;
 H.f(()=>H.R(31,38,10,30,2));
 H.f(()=>H.R(28,20,16,20,3));
 [[28,25,22,25],[28,33,22,33],[44,29,50,29],[44,37,50,37]].forEach(([a,b,c,d])=>{ln(x,TH.ink,2.4,()=>{x.moveTo(a,b);x.lineTo(c,d)});H.k(()=>H.C(c,d,2.2))});
 H.f(()=>H.C(36,13,9));ln(x,TH.ink,2,()=>x.arc(36,13,4.6,.4,5.2));
 [33.6,35.2,36.8,38.4].forEach(a=>ln(x,'#fff',.9,()=>{x.moveTo(a,40);x.lineTo(a,68)},.9));
 x.save();x.translate(dx,0);ln(x,TH.ink,2.6,()=>{x.moveTo(4,60);x.lineTo(68,51)});ln(x,TH.ink,1.2,()=>{x.moveTo(5,63);x.lineTo(66,54)},.55);fl(x,TH.ink,()=>H.R(2,57,7,7,1.5));x.restore()};
/* violon */
GL.violin=(x,H)=>{const q=H.q,dy=q>0?4*SN(q*PI*2)*e(q):0;
 grp(x,38,36,-32,.88,()=>{
  H.f(()=>H.R(-2.8,-28,5.6,26,1.5));
  H.f(()=>H.R(-3.4,-30,6.8,6,1.5));H.f(()=>H.C(0,-33,3.6));
  [[-3.4,-27,-7,-27],[3.4,-27,7,-27]].forEach(([a,b,c,d])=>{ln(x,TH.ink,2,()=>{x.moveTo(a,b);x.lineTo(c,d)})});
  H.f(()=>sym(x,-6,[[9,-6,13,0,11,6],[9.5,9,6.5,9.5,6.5,12.5],[6.5,16,15,17,15,25],[15,33,7,36,0,36]]));
  fl(x,TH.ink,()=>H.R(-2.3,-26,4.6,32,1));
  ln(x,TH.ink,1.8,()=>{x.moveTo(-6.5,16);x.quadraticCurveTo(-9.5,19.5,-6.5,24);x.moveTo(6.5,16);x.quadraticCurveTo(9.5,19.5,6.5,24)});
  ln(x,TH.ink,2.4,()=>{x.moveTo(-5,22);x.lineTo(5,22)});fl(x,TH.ink,()=>{x.moveTo(-2.6,28);x.lineTo(2.6,28);x.lineTo(1.6,35);x.lineTo(-1.6,35);x.closePath()});
  ln(x,'#fff',.8,()=>{[-1.3,-.45,.45,1.3].forEach(a=>{x.moveTo(a,-26);x.lineTo(a,6)})},.85);
  ln(x,TH.ink,2.4,()=>{x.moveTo(-27,21+dy);x.lineTo(27,17+dy)});ln(x,TH.ink,1.1,()=>{x.moveTo(-26,23.4+dy);x.lineTo(26,19.4+dy)},.55);fl(x,TH.ink,()=>H.R(-29,18+dy,6,7,1.5))})};
/* violoncelle : plus large, pique et archet horizontal */
GL.cello=(x,H)=>{const q=H.q,dy=q>0?4*SN(q*PI*2)*e(q):0;
 grp(x,36,37,-12,.72,()=>{
  H.f(()=>H.R(-3.2,-36,6.4,32,1.5));
  H.f(()=>H.R(-3.8,-38,7.6,7,1.5));H.f(()=>H.C(0,-41,4));
  [[-3.8,-36,-8,-36],[3.8,-36,8,-36]].forEach(([a,b,c,d])=>{ln(x,TH.ink,2.2,()=>{x.moveTo(a,b);x.lineTo(c,d)})});
  ln(x,TH.ink,2.4,()=>{x.moveTo(0,44);x.lineTo(0,53)});
  H.f(()=>sym(x,-6,[[11,-6,15,0,13,7],[11,11,7.5,11,7.5,14.5],[7.5,19,18,20,18,30],[18,40,8,44,0,44]]));
  fl(x,TH.ink,()=>H.R(-2.6,-34,5.2,40,1));
  ln(x,TH.ink,2,()=>{x.moveTo(-7.5,22);x.quadraticCurveTo(-11,27,-7.5,33);x.moveTo(7.5,22);x.quadraticCurveTo(11,27,7.5,33)});
  ln(x,TH.ink,2.6,()=>{x.moveTo(-6,28);x.lineTo(6,28)});fl(x,TH.ink,()=>{x.moveTo(-3,35);x.lineTo(3,35);x.lineTo(1.8,43);x.lineTo(-1.8,43);x.closePath()});
  ln(x,'#fff',.9,()=>{[-1.5,-.5,.5,1.5].forEach(a=>{x.moveTo(a,-34);x.lineTo(a,6)})},.85);
  ln(x,TH.ink,2.6,()=>{x.moveTo(-31,27+dy);x.lineTo(31,25+dy)});ln(x,TH.ink,1.2,()=>{x.moveTo(-30,29.6+dy);x.lineTo(30,27.6+dy)},.55);fl(x,TH.ink,()=>H.R(-33,24+dy,6,7,1.5))})};
/* guitare acoustique */
GL.guitar=(x,H)=>{const q=H.q,v=q>0?e(q):0,wb=q>0?SN(q*PI*3)*2.6*e(q):0;
 grp(x,37,37,-36+wb,.78,()=>{
  H.f(()=>H.R(-3.4,-38,6.8,34,1));
  H.f(()=>H.R(-5.4,-48,10.8,13,3));
  [-45,-40.5,-36].forEach(y=>{ln(x,TH.ink,2.2,()=>{x.moveTo(-5.4,y);x.lineTo(-9,y);x.moveTo(5.4,y);x.lineTo(9,y)});H.k(()=>H.C(-9.4,y,1.6));H.k(()=>H.C(9.4,y,1.6))});
  H.f(()=>sym(x,-10,[[12,-10,14.5,-4,13,3],[11.7,7,10,9.5,11.5,13],[13,16.5,18,20,18,28],[18,37,8,41,0,41]]));
  [-30,-23,-16,-9].forEach(y=>ln(x,TH.ink,1.3,()=>{x.moveTo(-3.4,y);x.lineTo(3.4,y)}));
  H.k(()=>H.C(0,19,5.2));ln(x,TH.ink,2,()=>x.arc(0,19,7.4,0,6.2832));
  fl(x,TH.ink,()=>H.R(-8,31,16,3.6,1.2));
  for(let i=0;i<6;i++){const a=-2.5+i,o=SN(q*60+i*1.3)*2*v;ln(x,TH.ink,.9,()=>{x.moveTo(a,-38);x.quadraticCurveTo(a+o,-2,a*1.5,32)},.8)}});
 if(q>0)[0,.25,.5,.75].forEach((d,n)=>{const t=cl((q-d)/.5);if(t>0&&t<1)note(x,H,38+n*6+6*t,34-26*t-n,Math.sin(PI*t)*1.2)})};
/* Prophet-5 : joues en bois, panneau noir à boutons clairs, molettes */
GL.prophet=(x,H)=>{const q=H.q,on=q>0?Math.floor(q*6)%6:-1;
 fl(x,'#a8743f',()=>H.R(2,8,8,54,3));fl(x,'#a8743f',()=>H.R(62,8,8,54,3));ln(x,TH.ink,3.2,()=>{H.R(2,8,8,54,3);H.R(62,8,8,54,3)});
 fl(x,TH.ink,()=>H.R(10,8,52,32,2),.88);
 for(let r=0;r<2;r++)for(let i=0;i<7;i++){const cx=17+i*6.4,cy=16+r*10,a=-2.2+(i+r*3)*.7+1.8*e(q)*SN(i*2+r+1);x.beginPath();x.arc(cx,cy,2.5,0,6.2832);x.fillStyle='#ececf2';x.fill();x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+CO(a)*2.5,cy+SN(a)*2.5);x.lineWidth=1.3;x.strokeStyle=TH.ink;x.stroke();x.lineWidth=3.2}
 ['#e5484d','#4a90d9','#f5a23c'].forEach((c,i)=>{x.beginPath();H.R(17+i*8,32,5.4,4.4,1);x.fillStyle=i===on%3&&q>0?'#fff':c;x.fill()});
 for(let i=0;i<2;i++){x.beginPath();x.arc(52+i*5,34,1.6,0,6.2832);x.fillStyle=(q>0&&on%2===i)?'#e5484d':'#7a7a86';x.fill()}
 pk(x,H,10,43,52,19,7,q>0?[0,2,4,6,5,3][on]:-1)};
/* accordéon : soufflet central plus clair */
GL.accordion=(x,H)=>{const q=H.q,ei=t=>t*t*(3-2*t),eb=(t,c)=>1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2),s=q<.4?ei(q/.4):q<.5?1:1-eb(cl((q-.5)/.4),5),d=8*s,bx=20+d,bw=32-2*d,top=22-2*s,hh=28+4*s;
 H.f(()=>H.R(bx,top,bw,hh,2));fl(x,'#fff',()=>H.R(bx+1.6,top+1.6,bw-3.2,hh-3.2,1),.55);[26,32,38,44].forEach(a=>{const px=bx+(a-20)*bw/32;H.s(()=>{x.moveTo(px,top);x.lineTo(px,top+hh)})});
 H.f(()=>H.R(6+d,16,14,40,4));H.f(()=>H.R(52-d,16,14,40,4));[26,36,46].forEach(y=>H.k(()=>H.C(13+d,y,2.8)));[24,32,40,48].forEach(y=>H.k(()=>H.R(55-d,y-1.2,8,2.6,1.2)))};
 GL.harp=(x,H)=>{const q=H.q,nk=bz([13,10],[24,4],[44,6],[56,18]),cv=[];for(let i=0;i<=80;i++)cv.push(nk(i/80));
 const yAt=px=>{let b=cv[0],d=1e9;cv.forEach(p=>{const dd=Math.abs(p[0]-px);if(dd<d){d=dd;b=p}});return b[1]},pos=q>0?q*1.5*9-1:-9,sw=q>0?2*SN(q*PI*2)*e(q):0;
 x.save();x.translate(30,64);x.rotate(sw*PI/180);x.translate(-30,-64);
 H.f(()=>{x.moveTo(52,16);x.lineTo(64,20);x.lineTo(52,64);x.lineTo(40,64);x.closePath()});
 for(let k=0;k<8;k++){const px=20+k*4.2,ty=yAt(px),by=Math.min(60,16+(52-px)*4),w=Math.max(0,1-Math.abs(k-pos)/2.4),amp=3.2*w*SN(q*95-k*1.1);ln(x,TH.ink,1.7+.5*w,()=>{x.moveTo(px,ty);x.quadraticCurveTo(px+amp,(ty+by)/2,px,by)},.95)}
 ln(x,TH.ink,5.4,()=>{x.moveTo(13,10);x.lineTo(13,60)});
 ln(x,TH.ink,5,()=>{x.moveTo(13,10);x.bezierCurveTo(24,4,44,6,56,18)});
 fl(x,TH.ink,()=>H.R(5,60,40,5,2));x.restore();
 if(q>0)[0,.25,.5].forEach((d,n)=>{const t=cl((q-d)/.5);if(t>0&&t<1)note(x,H,56+n*3+4*t,36-26*t,Math.sin(PI*t)*1.2)})};
/* sitar : balancement, cordes qui vibrent, notes */
GL.sitar=(x,H)=>{const q=H.q,v=q>0?SN(q*70)*2.4*e(q):0,sw=q>0?3.5*SN(q*PI*3)*e(q):0,pu=q>0?1+.05*SN(q*PI*10)*e(q):1;
 grp(x,36,36,-38+sw,.78,()=>{
  H.f(()=>H.C(9,-10,6.4));
  H.f(()=>H.R(-5.5,-36,11,56,2));
  ln(x,TH.ink,3.2,()=>{x.moveTo(-2,-36);x.quadraticCurveTo(-2,-48,7,-45)});
  [-30,-23,-16].forEach(y=>{ln(x,TH.ink,2.2,()=>{x.moveTo(-5.5,y);x.lineTo(-9.5,y)});H.k(()=>H.C(-10,y,1.5))});
  x.save();x.translate(0,32);x.scale(pu,pu);x.translate(0,-32);H.f(()=>H.C(0,32,17));ln(x,TH.ink,1.6,()=>x.arc(0,32,11,0,6.2832),.8);x.restore();
  for(let i=0;i<8;i++){const y=-30+i*7,lit=q>0&&Math.floor(q*8)%8===i;ln(x,lit?'#ffd23f':TH.ink,lit?2.2:1.3,()=>{x.moveTo(-5.5,y);x.quadraticCurveTo(0,y-2.2,5.5,y)})}
  fl(x,TH.ink,()=>H.R(-6,31,12,3,1.2));
  for(let i=0;i<4;i++){const a=-3.5+i*2.3;ln(x,TH.ink,.9,()=>{x.moveTo(a,-36);x.quadraticCurveTo(a+v*(i%2?-1:1),0,a*1.3,32)},.8)}});
 if(q>0)[0,.3,.6].forEach((d,n)=>{const t=cl((q-d)/.5);if(t>0&&t<1)note(x,H,40+n*7+6*t,30-22*t,Math.sin(PI*t)*1.2)})};
/* kalimba en bois : table, lamelles métalliques, trou de résonance */
GL.kalimba=(x,H)=>{const q=H.q,act=q>0?Math.floor(q*8)%7:-1,bob=q>0?-1.6*Math.abs(SN(q*PI*4))*e(q):0;
 x.save();x.translate(0,bob);
 fl(x,'#c98f55',()=>H.R(9,8,54,58,9));
 ln(x,'#9a6535',1.2,()=>{x.moveTo(14,48);x.bezierCurveTo(26,44,44,52,58,46);x.moveTo(14,56);x.bezierCurveTo(28,52,42,60,58,55);x.moveTo(14,40);x.bezierCurveTo(24,38,46,42,58,38)},.7);
 for(let i=0;i<7;i++){const px=17+i*6.3,top=10+Math.abs(3-i)*3.4,o=i===act?SN(q*90)*1.4*(1-q):0;fl(x,'#dfe3ec',()=>H.R(px-1.9+o,top,3.8,34-top,1.9));ln(x,TH.ink,1.3,()=>{H.R(px-1.9+o,top,3.8,34-top,1.9)})}
 H.k(()=>H.R(12,33,48,3.6,1.8));fl(x,'#dfe3ec',()=>H.R(12,38,48,2.4,1.2),.9);
 H.k(()=>H.C(36,54,6.2));ln(x,'#fff',1.2,()=>x.arc(36,54,4.4,3.6,5.2),.6);
 H.s(()=>H.R(9,8,54,58,9));x.restore();
 if(q>0)[0,.35].forEach((d,n)=>{const t=cl((q-d)/.55);if(t>0&&t<1)note(x,H,50+n*8,14-6*t,Math.sin(PI*t)*1.2)})};
/* flûte traversière : tube argenté, bouchon, plaque, clés à pastilles */
GL.flute=(x,H)=>{const q=H.q,act=q>0?Math.floor(q*7)%6:-1;
 grp(x,37,37,-24,.93,()=>{
  H.f(()=>H.R(-34,-5,70,10,5));
  ln(x,TH.ink,2.4,()=>{[-10,12,30].forEach(a=>{x.moveTo(a,-5.4);x.lineTo(a,5.4)})});
  H.f(()=>H.R(-38,-5.8,7,11.6,3));
  H.f(()=>x.ellipse(-24,-6,5.4,3.2,0,0,6.2832));H.k(()=>x.ellipse(-24,-6,2.4,1.2,0,0,6.2832));
  ln(x,TH.ink,1.6,()=>{x.moveTo(-12,9);x.lineTo(30,9)});
  for(let i=0;i<6;i++){const px=-12+i*7.4,d=i===act?1.6:0;ln(x,TH.ink,1.6,()=>{x.moveTo(px,4);x.lineTo(px,9)});fl(x,i===act?'#ffd23f':'#e8e8ee',()=>x.ellipse(px,d,2.9,2.6,0,0,6.2832));ln(x,TH.ink,1.5,()=>x.ellipse(px,d,2.9,2.6,0,0,6.2832))}
  ln(x,'#fff',1,()=>{x.moveTo(-14,-3.2);x.lineTo(32,-3.2)},.7)});
 if(q>0)[0,.3].forEach(d=>{const t=cl((q-d)/.6);if(t>0&&t<1)note(x,H,56+6*t,24-14*t,Math.sin(PI*t)*1.2)})};
/* saxophone alto : corps épais, bec, grand pavillon et clés */
GL.sax=(x,H)=>{const q=H.q,sw=q>0?3*SN(q*PI*3)*e(q):0,b1=bz([33,14],[34,36],[36,56],[46,60]),b2=bz([46,60],[56,64],[60,52],[58,32]),pt=t=>t<.62?b1(t/.62):b2((t-.62)/.38),
 wd=t=>t<.62?8+t/.62*3:11+Math.pow((t-.62)/.38,1.6)*13;
 x.save();x.translate(36,36);x.rotate(sw*PI/180);x.translate(-36,-36);
 tube(x,H,bz([33,14],[33,9],[30,6],[24,6]),()=>5.5);
 fl(x,TH.ink,()=>{x.moveTo(24,3.4);x.lineTo(11,6.2);x.lineTo(11,9.6);x.lineTo(24,8.6);x.closePath()});ln(x,TH.ink,2,()=>{x.moveTo(20,3.4);x.lineTo(20,8.8)});
 tube(x,H,pt,wd,40);
 const e1=pt(1);fl(x,TH.ink,()=>x.ellipse(e1[0],e1[1],wd(1)/2,3.6,0,0,6.2832),.4);ln(x,TH.ink,2.4,()=>x.ellipse(e1[0],e1[1],wd(1)/2,3.6,0,0,6.2832));
 [.08,.17,.26,.36,.46].forEach((t,i)=>{const p=pt(t*.62/.62);const on=q>0&&Math.floor(q*10)%5===i;H.k(()=>H.C(p[0],p[1],2.3));fl(x,on?'#ffd23f':'#e8e8ee',()=>x.arc(p[0],p[1],1.2,0,6.2832))});
 ln(x,TH.ink,1.6,()=>{x.moveTo(37,18);x.lineTo(40,52)},.7);x.restore();
 if(q>0)[0,.3].forEach(d=>{const t=cl((q-d)/.6);if(t>0&&t<1)note(x,H,52+4*t,20-12*t,Math.sin(PI*t)*1.2)})};
/* trompette : un peu plus bas dans la vignette */
GL.brass=(x,H)=>{const q=H.q,pr=i=>q>0?Math.max(0,1-Math.abs(q-(.2+.22*i))/.12)*3:0;
 x.save();x.translate(0,6);
 H.f(()=>{x.moveTo(46,32);x.lineTo(52,31);x.lineTo(60,24);x.lineTo(68,12);x.lineTo(68,56);x.lineTo(60,44);x.lineTo(52,37);x.lineTo(46,36);x.closePath()});
 H.f(()=>H.R(5,32,14,5,2));H.f(()=>H.R(14,24,34,22,10));
 ln(x,TH.ink,1.6,()=>{x.moveTo(20,30);x.lineTo(44,30);x.moveTo(20,40);x.lineTo(44,40)});
 fl(x,TH.ink,()=>H.R(1,31,7,7,3));
 [24,31,38].forEach((a,i)=>{const d=pr(i);H.f(()=>H.R(a-2.6,16+d,5.2,22,2));H.k(()=>H.R(a-3.8,12+d,7.6,3.6,1.6))});
 x.restore();
 [0,1].forEach(n=>{const t=cl((q-.12-n*.3)/.55);if(q>0&&t>0&&t<1)note(x,H,64-6*t-n*3,12-6*t,Math.sin(PI*t)*1.2)})};
/* didgeridoo : tube conique peint, bandes et points qui pulsent, ondes au pavillon */
GL.didj=(x,H)=>{const q=H.q,v=q>0?SN(q*PI*14)*1.4*e(q):0,pu=i=>q>0?.5+.5*SN(q*PI*6-i*.7):0;
 grp(x,36,38,-36+v*.5,1.06,()=>{
  H.f(()=>{x.moveTo(-32,-4);x.bezierCurveTo(-10,-5.4,14,-7.8,34,-10.5);x.lineTo(34,10.5);x.bezierCurveTo(14,7.8,-10,5.4,-32,4);x.closePath()});
  fl(x,TH.ink,()=>H.R(-37,-4.8,6,9.6,3));
  ln(x,TH.ink,1.6,()=>{x.moveTo(-20,0);for(let i=0;i<7;i++)x.lineTo(-20+i*3.2+1.6,i%2?-2.6:2.6);});
  ln(x,TH.ink,1.4,()=>{x.moveTo(-23,-4.2);x.lineTo(-23,4.2);x.moveTo(-0,-5.8);x.lineTo(0,5.8)});
  for(let i=0;i<6;i++){const px=3+i*4.8,r=1+.7*pu(i);[-1,1].forEach(s=>H.k(()=>H.C(px,s*(4.2+i*.22),r)));H.k(()=>H.C(px,0,r*.8))}
  ln(x,TH.ink,2,()=>{x.moveTo(28,-9.6);x.lineTo(28,9.6);x.moveTo(31,-10);x.lineTo(31,10)});
  fl(x,TH.ink,()=>x.ellipse(34,0,2.6,10.5,0,0,6.2832),.35)});
 if(q>0)[0,.25,.5].forEach(d=>{const t=cl((q-d)/.5);if(t>0&&t<1){x.globalAlpha=1-t;x.lineWidth=2.2;H.s(()=>x.arc(52,18,4+t*10,PI*1.1,PI*1.9));x.globalAlpha=1;x.lineWidth=3.2}});
 if(q>0){const t=cl((q-.2)/.6);if(t>0&&t<1)note(x,H,52+4*t,16-10*t,Math.sin(PI*t)*1.2)}};
/* clarinette : tube noir, anneaux et clés argentées, pavillon, bec */
GL.woodw=(x,H)=>{const q=H.q,sw=q>0?3.5*SN(q*PI*2)*e(q):0,act=q>0?Math.floor(q*9)%6:-1;
 grp(x,36,34,-14+sw,.88,()=>{
  fl(x,TH.ink,()=>{x.moveTo(-3.2,-36);x.lineTo(3.2,-36);x.lineTo(4,-27);x.lineTo(-4,-27);x.closePath()});ln(x,'#fff',1,()=>{x.moveTo(-1.2,-35);x.lineTo(-1.6,-28)},.7);
  H.f(()=>H.R(-5.8,-28,11.6,5.6,2));
  fl(x,TH.ink,()=>H.R(-5,-22.4,10,21,1.5),.92);fl(x,TH.ink,()=>H.R(-5.4,.4,10.8,24,1.5),.92);
  H.f(()=>H.R(-6.2,-2.2,12.4,3.4,1.2));H.f(()=>H.R(-6.2,-23.4,12.4,2.8,1.2));
  for(let i=0;i<6;i++){const y=-17+i*7.2+(i>2?3:0),sd=i%2?2.2:-2.2,on=i===act;ln(x,'#e8e8ee',1.2,()=>{x.moveTo(sd,y);x.lineTo(sd,y+5)},.9);fl(x,on?'#ffd23f':'#e8e8ee',()=>x.arc(0,y,2.5,0,6.2832));ln(x,TH.ink,1.2,()=>x.arc(0,y,2.5,0,6.2832))}
  H.f(()=>{x.moveTo(-5.4,24.4);x.lineTo(5.4,24.4);x.lineTo(11.5,37);x.lineTo(-11.5,37);x.closePath()});
  ln(x,TH.ink,1.6,()=>{x.moveTo(-8,31);x.lineTo(8,31)})});
 if(q>0)[0,.3,.6].forEach((d,n)=>{const t=cl((q-d)/.5);if(t>0&&t<1)note(x,H,48+n*5+5*t,22-14*t,Math.sin(PI*t)*1.2)})};
/* xylophone : une vague parcourt les lames colorées, qui se soulèvent et s'éclairent */
GL.xylo=(x,H)=>{const q=H.q,hs=[40,36,32,28,24,20,16],cols=['#e5484d','#f08a24','#ffd23f','#7ec86a','#4fb6d9','#6a7be0','#b46ad9'],pos=q>0?-1.2+q*9.4:-9;
 x.lineWidth=2;H.s(()=>{x.moveTo(6,26);x.lineTo(66,26);x.moveTo(6,58);x.lineTo(66,58)});x.lineWidth=3.2;
 hs.forEach((h,i)=>{const w=Math.max(0,1-Math.abs(i-pos)/1.7),up=-4.5*w*w*(3-2*w),y=43-h/2+up,l=7+i*8.7;x.beginPath();H.R(l,y,6.6,h,2);x.fillStyle=cols[i];x.globalAlpha=.85;x.fill();x.globalAlpha=1;if(w>0){x.beginPath();H.R(l,y,6.6,h,2);x.fillStyle='#fff';x.globalAlpha=.5*w;x.fill();x.globalAlpha=1}x.lineWidth=2.4;x.beginPath();H.R(l,y,6.6,h,2);x.stroke();x.lineWidth=3.2;
  if(w>.55){x.globalAlpha=(w-.55)/.45;x.lineWidth=1.8;H.s(()=>x.arc(l+3.3,y-2,3+(1-w)*8,PI*1.1,PI*1.9));x.globalAlpha=1;x.lineWidth=3.2}})};
}
/* animaux : grosse tête de souris gris-bleu */
{const PI=Math.PI,SN=Math.sin,cl=v=>Math.max(0,Math.min(1,v)),e=q=>SN(PI*q),fl=(x,c,d,a)=>{x.save();x.beginPath();d();x.globalAlpha=a==null?1:a;x.fillStyle=c;x.fill();x.restore()};
GL.animals=(x,H)=>{const q=H.q,G='#aeb8c8',mo=q>0?Math.abs(SN(q*PI*3))*e(q):0,ew=q>0?SN(q*PI*9)*.08*e(q):0,tw=q>0?SN(q*PI*12)*1.4*e(q):0,bl=q>0&&SN(q*PI*5)>.85?.3:1;
 [[16,19,-1],[56,19,1]].forEach(([cx,cy,s])=>{x.save();x.translate(cx,cy+8);x.rotate(s*ew);x.translate(-cx,-cy-8);x.beginPath();x.arc(cx,cy,12.5,0,6.2832);x.fillStyle=G;x.fill();x.lineWidth=3.2;x.stroke();x.beginPath();x.arc(cx,cy,7,0,6.2832);x.fillStyle='#e9a9bd';x.fill();x.restore()});
 const P=()=>{x.moveTo(11,38);x.bezierCurveTo(11,22,23,15,36,15);x.bezierCurveTo(49,15,61,22,61,38);x.bezierCurveTo(61,52,50,62,36,65);x.bezierCurveTo(22,62,11,52,11,38);x.closePath()};
 x.beginPath();P();x.fillStyle=G;x.fill();x.lineWidth=3.2;x.stroke();
 fl(x,'#fff',()=>x.ellipse(28,28,6,3.4,-.5,0,6.2832),.35);
 [[26.5,38],[45.5,38]].forEach(([cx,cy])=>{fl(x,TH.ink,()=>x.ellipse(cx,cy,3.2,4.4*bl,0,0,6.2832));fl(x,'#fff',()=>x.arc(cx-1,cy-1.6,1.1,0,6.2832))});
 fl(x,'#e58aa6',()=>x.ellipse(36,51,3.6,2.8,0,0,6.2832));
 x.lineWidth=2.2;x.strokeStyle=TH.ink;x.beginPath();x.moveTo(36,53.6);x.lineTo(36,56);x.moveTo(36,56);x.quadraticCurveTo(32,60,28.5,56.5);x.moveTo(36,56);x.quadraticCurveTo(40,60,43.5,56.5);x.stroke();
 if(mo>.05){fl(x,'#b8324a',()=>x.ellipse(36,58.5,3.8*mo+1,2.8*mo+.4,0,0,6.2832),.95);fl(x,'#fff',()=>H.R(33.6,56.6,2.3,2.6*mo+.5,.6));fl(x,'#fff',()=>H.R(36.1,56.6,2.3,2.6*mo+.5,.6))}
 x.lineWidth=1.8;[[-1],[1]].forEach(([s])=>{x.beginPath();[[0,-3],[2,1],[0,5]].forEach(([o,d],i)=>{x.moveTo(36+s*9,52+i*2.2);x.lineTo(36+s*30,50+d*2.2+i*1.4+tw*s*(i-1)*.6)});x.stroke()});
 if(q>0)[0,.25].forEach(d=>{const t=cl((q-d)/.6);if(t>0&&t<1){x.globalAlpha=.9*(1-t);x.lineWidth=2.2;H.s(()=>x.arc(36,44,31+t*8,-.5,.5));H.s(()=>x.arc(36,44,31+t*8,PI-.5,PI+.5));x.globalAlpha=1;x.lineWidth=3.2}});x.lineWidth=3.2}}
/* animation image par image de la tuile sélectionnée (cycle de 3 s, phase active = dernier cinquième) */
const FANIM={dx7:1,odyssey:1,e808:1,jupiter:1,brass:1,musicbox:1,accordion:1,epiano:1,clav:1,harp:1,violin:1,guitar:1,sitar:1,pluck:1,marimba:1,kalimba:1,flute:1,didj:1,synth:1,bass:1,laser:1,glitch:1,fxbox:1,ambre:1,strings:1,organ:1,choir:1,pad:1,bulles:1,juno:1,prophet:1,cs80:1,moog:1,sh101:1,tb303:1,taurus:1,ms20:1,arp2600:1,polysix:1,vox:1,sax:1,woodw:1,cello:1,bassa:1,xylo:1,cz101:1,vs:1,ppg:1,buchla:1,pro1:1,sc88:1,mello:1,fair:1,jd800:1,emu2:1,cars:1,animals:1,theremin:1,vang:1,d50:1,jv1080:1,m1:1,obxa:1,sampler:1,space:1,chip:1};
let selT=null,selT0=0,selQ=0,selLast=0;
function selTile(arr,i,c){const old=selT;selT=null;if(old&&selQ){old.x.clearRect(0,0,72,72);icon(old.x,old.arr[old.i],0)}selQ=0;selT0=performance.now()-4400;if(c&&arr&&FANIM[bs(arr[i].inst)])selT={x:c.getContext('2d'),arr,i}}
function selTick(now){requestAnimationFrame(selTick);if(!selT||document.hidden||now-selLast<33)return;selLast=now;const ph=((now-selT0)%5000)/5000,q=ph<.88?0:(ph-.88)/.12;if(q===0&&selQ===0)return;selQ=q;const t=selT;t.x.clearRect(0,0,72,72);icon(t.x,t.arr[t.i],q)}
try{if(typeof requestAnimationFrame==='function'&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))requestAnimationFrame(selTick)}catch(_){_ce(_)}
