/* ---------- bibliothèque de sons : pools de presets par instrument ---------- */
const SYX={'Musette':'aw3 pw.3 bw3 bl.8 bd14 uni2 ud10 cut.5 aa.03 as.95 ar.1 gate.7 lr6 lp.03','Bandonéon':'aw3 pw.4 bw2 bl.5 bd8 cut.4 vamt.3 vow3 aa.05 as.9 ar.15 gate.7','Concertina':'aw3 pw.2 bw3 bl.7 bo1 bd6 cut.55 aa.02 as.9 ar.1 gate.5','Didjeridu Drone':'aw2 ao-1 bw3 pw.3 bl.5 bd3 sub.4 cut.2 res.35 vamt.6 vow3 aa.1 as.95 ar.3 gate1 lr.5 lf.25','Didjeridu Growl':'aw2 ao-1 bw3 pw.2 bl.6 cut.25 res.4 vamt.7 vow0 aa.08 as.9 ar.2 gate.9 lr2.5 lf.5 drv.3','Conque':'aw3 pw.3 ao-1 cut.25 vamt.5 vow3 aa.15 as.9 ar.4 gate1 lr5 lp.03','Corne de Brume':'aw2 ao-1 bw2 bl.7 bo-1 bd2 cut.18 res.2 aa.25 as1 ar.8 gate1.4','Drone Tibétain':'aw2 ao-1 bw1 bl.6 bd5 sub.5 cut.22 aa.8 as1 ar1.6 gate2 lr.2 lf.2 vamt.3 vow3'};
const FMB=`Carillon|3|2,2.4,3,5.4|1,.12,.5,.07|3,1.2,2,.8|0,0,0,0|.001,2.4,.3
Cloche d’Église|3|.5,1.4,1,2.76|1,.2,.7,.12|7,3,5,2|0,0,0,0|.001,4,.3
Gong FM|3|.5,1.4,1.2,2.5|1,.25,.7,.18|6,3.5,5,2|.03,0,.02,0|.01,4,.4
Cloche Tibétaine|3|1,2.76,1.2,3.5|1,.12,.6,.1|6,2,4,1.5|0,0,0,0|.005,4,.4
Clochette Cristal|3|3,1.4,4,3.5|1,.1,.5,.06|2.2,.8,1.6,.5|0,0,0,0|.001,1.8,.25
Cloche de Verre|3|2,3.5,3,5.4|1,.1,.45,.05|3,1,2.2,.6|0,0,0,0|.002,2.4,.3
Cloche Profonde|3|.5,1.4,1,2.4|1,.2,.6,.1|6,2.5,4,1.6|0,0,0,0|.002,4,.35
Cloche Légère|3|2,1.4,4,2.76|1,.12,.45,.06|2.5,.9,1.6,.5|0,0,0,0|.001,1.6,.25
Cloche Métal|3|1,1.4,2.76,3.5|1,.25,.6,.15|1.6,.7,1,.4|0,0,0,0|.001,.9,.3`;
function parseFM(l){const a=l.split('|'),r=a[2].split(',').map(Number),L=a[3].split(',').map(Number),d=a[4].split(',').map(Number),sv=a[5].split(',').map(Number),t=a[6].split(',').map(Number),x={};(a[7]||'').split(' ').forEach(e=>{const m=/^([a-z]+)([\d.]+)$/.exec(e);if(m)x[m[1]]=+m[2]});return[a[0],FX(+a[1],r,L,d,sv,Object.assign({att:t[0],rel:t[1],gate:t[2]},x))]}
const POOLP={};BANK.dx7.forEach(([n,p])=>{POOLP[n]=p});FMB.split('\n').forEach(l=>{const r=parseFM(l);POOLP[r[0]]=r[1]});RC.forEach(([n,,s])=>{POOLP[n]=SB(PS(s))});Object.keys(SYX).forEach(n=>{POOLP[n]=SB(PS(SYX[n]))});
const PXN={};
function addPool(inst,list){const used=new Set((PRES[inst]||[]).map(p=>p[1]));list.forEach(nm=>{const p=POOLP[nm];if(!p)throw new Error('pool '+nm);let lab=p.e==='fm'?(/FM$/.test(nm)||FMB.indexOf(nm+'|')===0||FMB.indexOf('\n'+nm+'|')>=0?nm:nm+' FM'):nm;if(used.has(lab))lab+=p.e==='fm'?' FM':' Synth';if(used.has(lab))return;used.add(lab);const id=inst+'X'+(PXN[inst]=(PXN[inst]||0)+1);regSyn(id,p);PRES[inst].push(['~'+id,lab,0])})}
PRES.bell=PRES.bell.filter(p=>p[1]!=='Clochette');
const MORE2={pluck:[['guitar_harmonics','Harmoniques',4.46]],marimba:[['melodic_tom','Tom mélodique',11.3]],epiano:[['bright_acoustic_piano','Piano brillant',11.6],['electric_grand_piano','Piano électrique',8.16]],flute:[['shakuhachi','Shakuhachi',4.8]],brass:[['muted_trumpet','Sourdine',6.95],['brass_section','Section GM',6.99],['soprano_sax','Sax soprano',6.28],['alto_sax','Sax alto',5.27],['tenor_sax','Sax ténor',6.56],['english_horn','Cor anglais',9]],guitar:[['electric_guitar_jazz','Jazz',6.71],['guitar_harmonics','Harmoniques',4.46]],vibes:[['vibraphone','Vibraphone',12.8],['marimba','Marimba',10.1]],musicbox:[['music_box','Boîte GM',9.1]],sitar:[['shanai','Shanai',7.89],['dulcimer','Dulcimer',9],['koto','Koto',9]],violin:[['pizzicato_strings','Pizzicato',9]],strings:[['synth_strings_2','Synth 2',6.48],['orchestra_hit','Orchestre',8.3]],pad:[['pad_5_bowed','Bowed',6.09],['pad_6_metallic','Métallique',6.31]],space:[['fx_2_soundtrack','Soundtrack',12.3],['fx_6_goblins','Goblins',20]],didj:[['baritone_sax','Sax baryton',9]],clav:[['electric_piano_1','Électrique',6.87]],harp:[['guitar_harmonics','Harmoniques',4.46]]};
Object.keys(MORE2).forEach(k=>PRES[k]&&MORE2[k].forEach(p=>{if(!PRES[k].some(q=>q[0]===p[0]))PRES[k].push(p)}));
const POOLS={bell:['Tub Bells','Glockenspiel FM','Carillon','Cloche d’Église','Gong FM','Cloche Tibétaine','Clochette Cristal','Cloche de Verre','Cloche Profonde','Cloche Légère','Cloche Métal','Rhodes Bell','Cloche Synth'],
 marimba:['Marimba','Xylophone FM','Vibes FM','Steel Drums FM','Kalimba FM','Marimba Synth','Kalimba Synth','Célesta Synthé'],
 kalimba:['Kalimba FM','Music Box FM','Harp FM','Koto','Glockenspiel FM','Kalimba Synth','Harpe Synth','Pluck Doux','Carillon'],
 epiano:['E.Piano 1','E.Piano 2','E.Piano Tine','E.Piano Soft','Wurly FM','Piano FM','Honky Tonk','E.Piano Synthé','Piano Synthé','Wurli'],
 flute:['Flute FM','Pan Flute FM','Clarinet FM','Oboe FM','Flûte Synthé','Flûte de Pan','Clarinette','Hautbois'],
 harp:['Harp FM','Koto','Kalimba FM','Guitar FM','Harpe Synth','Pluck Doux','Pluck Brillant','Cloche Légère'],
 musicbox:['Music Box FM','Glockenspiel FM','Kalimba FM','Vibes FM','Rhodes Bell','Célesta Synthé','Cloche Synth','Kalimba Synth','Marimba Synth','Carillon','Clochette Cristal'],
 vibes:['Vibes FM','Marimba','Xylophone FM','Steel Drums FM','Tub Bells','Vibraphone Synthé','Marimba Synth','Célesta Synthé'],
 guitar:['Guitar FM','Koto','Pluck Doux','Pluck Brillant'],
 brass:['Brass 1','Brass 2','Brass Swell','Fanfare FM','Trombone FM','French Horn FM','Section Cuivres','Cuivres Swell','Fanfare','Stab Cuivres','Cor Synthé','Cuivres Doux'],
 clav:['Clavi FM','Clav Funk','Harpsichord FM','Clavinet','Clavecin Synthé','Wurli','Stab Court','Harpsichord FM'],
 organ:['Organ 1','Organ Jazz','Organ Rock FM','Church Organ FM','Orgue Plein','Orgue Rock','Orgue à Anches'],
 sitar:['Sitar FM','Guitar FM','Harp FM','Pluck Brillant'],
 violin:['Violin FM','Cello FM','Strings FM','Cordes Lentes','Solina'],
 strings:['Strings FM','Slow Strings FM','Ensemble Cordes','Cordes Lentes','Solina','Pizzicato Synthé','Cordes Trémolo'],
 choir:['Choir FM','Voice Ahh','Chœur Aah','Chœur Ooh','Chœur Eeh','Chœur Uuh','Vox Humana'],
 pad:['Pad FM Warm','Pad FM Glass','Pad FM Dark','Sweep FM','Nappe Chaude','Nappe Douce','Nappe Sweep','Nappe Verre','Nappe Sombre','Nappe Évolutive','Nappe PWM','Nappe Air','Nappe Brillante'],
 space:['Drone Spatial','Sweep Montant','Vent Bruité','Riser','Alien','Pad FM Glass'],
 accordion:['Harmonica FM','Calliope','Organ Jazz','Orgue à Anches','Musette','Bandonéon','Concertina'],
 didj:['Didjeridu Drone','Didjeridu Growl','Conque','Corne de Brume','Drone Tibétain'],
 ambre:['Clochette Cristal','Carillon','Cloche de Verre','Célesta Synthé','Cloche Synth','Nappe Verre','Music Box FM','Glockenspiel FM'],
 pluck:['Pluck Doux','Pluck Brillant','Harpe Synth','Arp Pulse','Arp Saw','Stab Court','Koto','Guitar FM','Clavi FM','Marimba Synth'],
 bass:['Sub Pur','Saw Fat','Pulse Punch','Funk Slap','Rubber Bass','Wobble Lent','Growl','Dub Sub','FM Bass','Acid Bass','Low Moog','Bass Saturée','Square Bass','Bass 1','Bass Slap','Bass Synth FM','Bass Fretless','Bass Wood','Bass Sub FM'],
 synth:['Saw Lead','Sync Lead','Fat Unison','Mono Whistle','Resonant Lead','Pluck Lead','Triangle Lead','Vibrato Lead','Hard Lead','Fuzz Lead','Brass Lead','Flute Lead','Synth Pop','Trance Pluck','Screamer'],
 laser:['Laser Zap','Alien','Sirène','Chaos Repli','Riser','Zap FM'],
 bulles:['Blub Sous-marin','Cloche de Verre','Clochette Cristal','Alien','Vent Bruité'],
 glitch:['Gate Seq','Chaos Repli','Voix Robot','Zap Perc','Hi-hat Synthé','Clap Synthé','Zap FM','Arp Pulse']};
Object.keys(POOLS).forEach(k=>PRES[k]&&addPool(k,[...new Set(POOLS[k])]));

