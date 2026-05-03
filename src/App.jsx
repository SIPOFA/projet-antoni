import { useState } from "react";

const C = {
  ink:"#1C1A17",body:"#2E2B26",warm:"#F8F5F0",card:"#FFFFFF",
  line:"#E5DFD7",muted:"#7A7068",olive:"#4A5C2A",oliveBg:"#EDF2E6",
  terra:"#A85F38",terraBg:"#FAF0E6",purple:"#5A4D8A",purpleBg:"#EEEDFA",
  teal:"#1E6B58",tealBg:"#E4F0EC",gold:"#C9992A",goldBg:"#FBF5E0",
  red:"#B53B3B",redBg:"#FAEAEA",blue:"#2A5FA8",blueBg:"#EAF0FA",
  green:"#2A7A3A",greenBg:"#E8F5EA",
};
const fs={serif:"Georgia,'Times New Roman',serif",sans:"'Helvetica Neue',Arial,sans-serif"};
const fmt=n=>new Intl.NumberFormat("fr-FR").format(n);

const PAGES=[
  {id:"projet",    label:"Le projet"},
  {id:"marche",    label:"Le marché"},
  {id:"gdf",       label:"Gîtes de France"},
  {id:"modele",    label:"Modèle éco."},
  {id:"renovation",label:"Rénovation"},
  {id:"couts",     label:"Les coûts"},
  {id:"equipe",    label:"L'équipe"},
  {id:"planning",  label:"Planning"},
  {id:"immediat",  label:"Court terme"},
  {id:"mission",   label:"Mission"},
];

const STag=({n,label})=><div style={{fontSize:10,fontWeight:700,letterSpacing:3,textTransform:"uppercase",color:C.olive,marginBottom:10}}>{String(n).padStart(2,"0")} — {label}</div>;
const H1=({children})=><h2 style={{fontFamily:fs.serif,fontSize:25,fontWeight:400,color:C.ink,lineHeight:1.25,marginBottom:14}}>{children}</h2>;
const P=({children,s})=><p style={{fontSize:14,color:C.body,lineHeight:1.75,marginBottom:10,...s}}>{children}</p>;
const Sub=({children,s})=><p style={{fontSize:13,color:C.muted,lineHeight:1.65,marginBottom:8,...s}}>{children}</p>;
const GH=({children,mt})=><div style={{fontSize:12,fontWeight:700,color:C.ink,marginTop:mt||22,marginBottom:8,textTransform:"uppercase",letterSpacing:0.5}}>{children}</div>;
const HR=()=><div style={{height:1,background:C.line,margin:"16px 0"}}/>;
const Badge=({label,c=C.olive,bg=C.oliveBg})=><span style={{fontSize:10,fontWeight:700,letterSpacing:0.5,padding:"2px 8px",borderRadius:4,background:bg,color:c,display:"inline-block"}}>{label}</span>;

function Acc({title,sub,sub2,children,open:init=false,accent}){
  const [o,setO]=useState(init);
  return(
    <div style={{background:C.warm,borderRadius:12,marginBottom:8,overflow:"hidden",border:`1px solid ${accent||C.line}`}}>
      <div onClick={()=>setO(!o)} style={{padding:"13px 15px",display:"flex",justifyContent:"space-between",alignItems:"center",cursor:"pointer"}}>
        <div>
          <div style={{fontSize:14,fontWeight:600,color:C.ink}}>{title}</div>
          {sub&&<div style={{fontSize:12,color:C.muted,marginTop:2}}>{sub}</div>}
          {sub2&&<div style={{fontSize:11,color:C.olive,marginTop:1,fontWeight:500}}>{sub2}</div>}
        </div>
        <span style={{fontSize:11,color:"#bbb",transform:o?"rotate(90deg)":"none",transition:"transform 0.2s",marginLeft:12}}>▶</span>
      </div>
      {o&&<div style={{padding:"0 15px 15px",borderTop:`1px solid ${C.line}`}}>{children}</div>}
    </div>
  );
}

function TiretList({items,color=C.olive}){
  return items.map((t,i)=>(
    <div key={i} style={{display:"flex",gap:10,padding:"6px 0",borderBottom:`1px solid ${C.line}`,fontSize:14,color:C.body,alignItems:"flex-start"}}>
      <span style={{color,fontWeight:700,flexShrink:0,marginTop:1}}>—</span><span>{t}</span>
    </div>
  ));
}

function LotRow({l,v,note,hl,color}){
  return(
    <div style={{padding:hl?"9px 10px":"8px 0",borderBottom:`1px solid ${C.line}`,background:hl?"rgba(0,0,0,0.03)":"transparent",borderRadius:hl?6:0,margin:hl?"2px -2px":0}}>
      <div style={{display:"flex",justifyContent:"space-between",gap:12}}>
        <span style={{fontSize:13,color:C.body,flex:1}}>{l}</span>
        <span style={{fontSize:13,fontWeight:600,color:color||C.ink,whiteSpace:"nowrap"}}>{v}</span>
      </div>
      {note&&<div style={{fontSize:11,color:C.muted,marginTop:2}}>{note}</div>}
    </div>
  );
}

// ─── PAGE 1 ─────────────────────────────────────────────────────────
function PageProjet(){
  return(
    <div>
      <STag n={1} label="Le projet"/>
      <H1>Une villa aux standards 5 étoiles, au cœur de la Corse</H1>
      <div style={{background:C.ink,borderRadius:14,padding:"18px 16px",marginBottom:16}}>
        <p style={{fontFamily:fs.serif,fontSize:15,fontStyle:"italic",color:"rgba(255,255,255,0.88)",lineHeight:1.7,margin:0}}>
          "Transformer votre maison familiale d'Eccica-Suarella en un lieu d'exception — une villa de prestige qui accueille des voyageurs exigeants, et qui reste, au fond, votre maison."
        </p>
      </div>
      <Acc title="Votre logement" sub="~100 m² — votre chez-vous repensé" open>
        <div style={{marginTop:12}}>
          <TiretList items={["Suite parentale avec dressing et salle de bain complète (douche + baignoire)","Cuisine ouverte avec îlot — fonctionnelle et conviviale","Salon avec cheminée — pour l'hiver comme pour les soirées","Bureau indépendant","Buanderie intégrée (lave-linge + sèche-linge)","Accès PMR intégral","Pergola bioclimatique 13 × 3,5 m ouvrant sur vos extérieurs","Entrée indépendante — séparation complète avec le gîte","Insonorisation renforcée entre les deux espaces"]}/>
        </div>
      </Acc>
      <Acc title="La villa de prestige" sub="~315 m² — 4 chambres, spa, identité corse">
        <div style={{marginTop:12}}>
          <TiretList color={C.teal} items={["4 chambres avec salle d'eau PMR privée — Bonifacio, Cap Corse, Piana, Sartène","Espace bien-être complet : jacuzzi, sauna, salle de soins","Salon séjour avec cheminée design et identité corse","Salle de jeux (babyfoot, flipper, lounge)","Cuisine fonctionnelle PMR pour les locataires","Piscine existante avec abri haut — location en toute saison","Terrasse et solarium avec brasero","Accès PMR intégral — gîte entier et espaces extérieurs"]}/>
          <div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:12}}>
            <Badge label="PMR intégral"/>
            <Badge label="Spa & bien-être" c={C.teal} bg={C.tealBg}/>
            <Badge label="Identité corse" c={C.terra} bg={C.terraBg}/>
            <Badge label="Toute saison" c={C.purple} bg={C.purpleBg}/>
            <Badge label="Énergie solaire" c={C.green} bg={C.greenBg}/>
          </div>
        </div>
      </Acc>
      <div style={{background:C.goldBg,border:`1px solid #E8D88A`,borderRadius:10,padding:"12px 14px",marginTop:8}}>
        <div style={{fontSize:11,fontWeight:700,color:C.gold,textTransform:"uppercase",letterSpacing:1,marginBottom:4}}>Objectif</div>
        <P s={{margin:0}}>Printemps 2027 — la villa accueille ses premiers clients, avec une identité forte, une certification Gîtes de France, et une conciergerie opérationnelle.</P>
      </div>
    </div>
  );
}

// ─── PAGE 2 ─────────────────────────────────────────────────────────
function PageMarche(){
  const [seg,setSeg]=useState(2);
  const segs=[
    {label:"Standard",ch:"2-3 ch.",h:"700–2 500 €",b:"400–1 000 €",spa:false},
    {label:"Milieu",ch:"3-4 ch.",h:"2 500–5 000 €",b:"1 000–2 500 €",spa:false},
    {label:"Haut de gamme",ch:"4-5 ch. + spa",h:"5 000–10 000 €",b:"2 000–4 000 €",spa:true},
    {label:"Ultra-luxe",ch:"5+ ch.",h:"10 000–30 000 €",b:"3 000–10 000 €",spa:true},
  ];
  return(
    <div>
      <STag n={2} label="Le marché"/>
      <H1>La villa de luxe en Corse en 2026</H1>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:16}}>
        {[["20 000+","Logements actifs en Corse"],["+28%","Réservations villas luxe 2026"],["3 M","Visiteurs/an, 75% Français"],["50%","Taux occupation moyen annuel"]].map(([v,l],i)=>(
          <div key={i} style={{background:C.warm,borderRadius:10,padding:"12px",textAlign:"center"}}>
            <div style={{fontFamily:fs.serif,fontSize:22,fontWeight:600,color:C.ink}}>{v}</div>
            <div style={{fontSize:11,color:C.muted,marginTop:3,lineHeight:1.4}}>{l}</div>
          </div>
        ))}
      </div>
      <GH mt={4}>Prix par segment</GH>
      <div style={{display:"flex",gap:5,marginBottom:10,flexWrap:"wrap"}}>
        {segs.map((s,i)=><button key={i} onClick={()=>setSeg(i)} style={{padding:"5px 10px",borderRadius:8,border:`1px solid ${seg===i?C.ink:C.line}`,background:seg===i?C.ink:C.card,color:seg===i?"#fff":C.muted,fontSize:11,cursor:"pointer"}}>{s.label}</button>)}
      </div>
      <div style={{background:C.warm,borderRadius:12,padding:12,marginBottom:12}}>
        <div style={{fontSize:14,fontWeight:600,color:C.ink,marginBottom:8}}>{segs[seg].label} — {segs[seg].ch}</div>
        {[["Haute saison",segs[seg].h],["Basse saison",segs[seg].b]].map(([l,v],i)=>(
          <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:i===0?`1px solid ${C.line}`:"none"}}>
            <span style={{fontSize:13,color:C.muted}}>{l}</span>
            <span style={{fontSize:14,fontWeight:600,color:C.ink}}>{v}</span>
          </div>
        ))}
        <div style={{fontSize:12,color:C.muted,marginTop:6}}>Spa inclus : <span style={{color:segs[seg].spa?C.teal:"#ccc",fontWeight:600}}>{segs[seg].spa?"✓ Différenciant fort":"Rare"}</span></div>
      </div>
      <div style={{background:C.oliveBg,borderRadius:10,padding:"11px 13px",marginBottom:12}}>
        <div style={{fontSize:13,fontWeight:600,color:C.olive,marginBottom:3}}>Positionnement Antoni : 5 000 – 6 500 €/sem. haute saison</div>
        <Sub s={{margin:0}}>Zone Ajaccio, 4 chambres, piscine + abri, spa complet, PMR, identité corse. 40-80% au-dessus des comparables directs.</Sub>
      </div>
      <GH>Les différenciants</GH>
      {[{t:"Spa intégré",d:"Quasi inexistant sur zone Ajaccio. +20-40% de premium, allongement de saison.",c:C.teal,bg:C.tealBg},{t:"PMR intégral",d:"Marché inexploré. Seniors, familles, CE — clientèle invisible mais solvable.",c:C.purple,bg:C.purpleBg},{t:"Location toute l'année",d:"80% des gîtes corses ferment d'oct. à avr. Chauffage sol + abri piscine + spa = 12 mois.",c:C.terra,bg:C.terraBg},{t:"Villa écoresponsable",d:"PV + borne VE. 52% des voyageurs préfèrent une location affichant un engagement écologique.",c:C.green,bg:C.greenBg}].map((d,i)=>(
        <div key={i} style={{background:d.bg,borderRadius:10,padding:"10px 13px",marginBottom:6}}>
          <div style={{fontSize:13,fontWeight:600,color:d.c,marginBottom:3}}>{d.t}</div>
          <Sub s={{margin:0}}>{d.d}</Sub>
        </div>
      ))}
    </div>
  );
}

// ─── PAGE 3 ─────────────────────────────────────────────────────────
function PageGDF(){
  return(
    <div>
      <STag n={3} label="Gîtes de France — 3 épis"/>
      <H1>Les obligations du classement visé</H1>
      <P>Le label classe les hébergements de 1 à 5 épis. Objectif : 3 épis — "très bon confort, esprit déco".</P>
      <GH mt={4}>1. Obligations réglementaires</GH>
      {["Conformité sécurité, construction, habitabilité","Déclaration en mairie + numéro d'enregistrement","Environnement sans nuisance permanente","Assurance habitation couvrant l'activité locative","Collecte et reversement de la taxe de séjour"].map((t,i)=>(
        <div key={i} style={{display:"flex",gap:10,padding:"7px 0",borderBottom:`1px solid ${C.line}`,fontSize:13,color:C.body}}><span style={{color:C.teal,flexShrink:0}}>✓</span>{t}</div>
      ))}
      <GH>2. Équipements obligatoires</GH>
      {["Accès indépendant + jardin soigné","Lave-linge + lave-vaisselle (5 pers.+)","Four + réfrigérateur + TV couleur","2 WC à partir de 7 personnes","Service de ménage disponible","Électroménager complet (cafetière, mixer, bouilloire...)"].map((t,i)=>(
        <div key={i} style={{display:"flex",gap:10,padding:"7px 0",borderBottom:`1px solid ${C.line}`,fontSize:13,color:C.body}}><span style={{color:C.teal,flexShrink:0}}>✓</span>{t}</div>
      ))}
      <GH>3. Exigences déco spécifiques 3 épis</GH>
      <div style={{background:C.oliveBg,borderRadius:10,padding:"11px 13px",marginBottom:10}}>
        <div style={{fontSize:13,fontWeight:600,color:C.olive,marginBottom:6}}>L'esprit "déco" est obligatoire — pas optionnel</div>
        {["Identité décorative soignée et marquée","Matériaux de très bonne qualité (parquets, carrelage, peintures)","Mobilier au goût du jour — cohérent, harmonieux, non dépareillé","Accessoirisation soignée (coussins, objets, luminaires)","Vaisselle de qualité hôtelière — harmonie obligatoire","Literie confortable — alèses, couettes en parfait état"].map((t,i)=>(
          <div key={i} style={{display:"flex",gap:10,padding:"6px 0",borderBottom:`1px solid rgba(74,92,42,0.15)`,fontSize:13,color:"#2d3d1a"}}><span style={{color:C.olive,flexShrink:0}}>✓</span>{t}</div>
        ))}
      </div>
      <GH>4. Ce que le projet Antoni dépasse (4-5 épis)</GH>
      {[{t:"Espace bien-être (jacuzzi, sauna, soins)",n:"Critère 5 épis"},{t:"PMR intégral",n:"Au-delà du standard"},{t:"Cheminée",n:"Critère 4 épis"},{t:"4 chambres avec SDB privatives",n:"Critère 4 épis"}].map((r,i)=>(
        <div key={i} style={{display:"flex",gap:10,padding:"7px 0",borderBottom:`1px solid ${C.line}`}}>
          <span style={{color:C.gold,flexShrink:0}}>★</span>
          <div><div style={{fontSize:13,fontWeight:600,color:C.ink}}>{r.t}</div><div style={{fontSize:11,color:C.muted}}>{r.n}</div></div>
        </div>
      ))}
      <GH>5. Processus de labellisation</GH>
      {["Contacter le relais GdF Corse-du-Sud (2A) — obtenir le cahier des charges","Intégrer les exigences dès le CDC","Visite d'inspection avant ouverture","Attribution du classement après conformité","Reclassement tous les 5 ans"].map((t,i)=>(
        <div key={i} style={{display:"flex",gap:10,padding:"6px 0",borderBottom:`1px solid ${C.line}`,fontSize:13,color:C.body}}>
          <span style={{color:C.olive,fontWeight:700,flexShrink:0,minWidth:16}}>{i+1}.</span>{t}
        </div>
      ))}
    </div>
  );
}

// ─── PAGE 4 ─────────────────────────────────────────────────────────
const SEMAINES_SC=[
  {juil:7,juin:5,avr:4,hiver:2},
  {juil:8,juin:7,avr:6,hiver:3},
  {juil:8,juin:8,avr:8,hiver:6},
];
const PRIX_SC={juil:5500,juin:3500,avr:2000,hiver:1200};

function PageModele(){
  const [sc,setSc]=useState(1);
  const sem=SEMAINES_SC[sc];
  const prodLines=[
    {label:"Juillet – Août",sem:sem.juil,dispo:8,prix:PRIX_SC.juil},
    {label:"Juin + Septembre",sem:sem.juin,dispo:8,prix:PRIX_SC.juin},
    {label:"Avril – Octobre",sem:sem.avr,dispo:12,prix:PRIX_SC.avr},
    {label:"Novembre – Mars",sem:sem.hiver,dispo:20,prix:PRIX_SC.hiver,note:"Votre différenciant"},
  ];
  const totalCA=prodLines.reduce((s,r)=>s+r.sem*r.prix,0);
  const charges=[
    {label:"Ménage externalisé",v:"6 000 – 8 400 €"},
    {label:"Conciergerie (fille)",v:"24 000 – 28 000 €"},
    {label:"Linge + consommables + paniers",v:"4 700 – 6 500 €"},
    {label:"Entretien piscine + spa",v:"3 500 – 5 500 €"},
    {label:"Énergie (compensée PV ~40-50%)",v:"2 000 – 3 600 €"},
    {label:"Assurances + taxe de séjour",v:"3 500 – 4 500 €"},
    {label:"Commissions plateformes (~8%)",v:`~${fmt(Math.round(totalCA*0.08))} €`},
    {label:"Comptabilité SCI",v:"1 500 – 2 500 €"},
  ];
  const totalCharges=[50000,64000,72000][sc];
  const net=totalCA-totalCharges;
  return(
    <div>
      <STag n={4} label="Modèle économique"/>
      <H1>Produits & charges</H1>
      <div style={{display:"flex",gap:6,marginBottom:12}}>
        {["Conservateur","Base","Optimiste"].map((l,i)=>(
          <button key={i} onClick={()=>setSc(i)} style={{flex:1,padding:"7px 4px",borderRadius:8,border:`1px solid ${sc===i?C.ink:C.line}`,background:sc===i?C.ink:C.card,color:sc===i?"#fff":C.ink,fontSize:11,cursor:"pointer",fontWeight:sc===i?600:400}}>
            {l}<br/><span style={{fontSize:10,opacity:0.5}}>{["An 1","An 2-3","An 3+"][i]}</span>
          </button>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
        <div style={{borderRadius:12,overflow:"hidden",border:`1px solid ${C.teal}44`}}>
          <div style={{background:C.teal,color:"#fff",padding:"9px 11px",fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:0.5}}>Produits</div>
          {prodLines.map((r,i)=>(
            <div key={i} style={{padding:"8px 10px",background:i%2===0?C.tealBg:"rgba(228,240,236,0.4)",borderBottom:`1px solid ${C.teal}22`}}>
              <div style={{display:"flex",justifyContent:"space-between"}}>
                <span style={{fontSize:11,color:C.teal,fontWeight:600}}>{fmt(r.sem*r.prix)} €</span>
                <span style={{fontSize:10,color:C.muted}}>{r.sem}/{r.dispo} sem.</span>
              </div>
              <div style={{fontSize:11,color:C.body,marginTop:1}}>{r.label}</div>
              {r.note&&<div style={{fontSize:10,color:C.muted}}>{r.note}</div>}
            </div>
          ))}
          <div style={{padding:"9px 10px",background:C.teal,display:"flex",justifyContent:"space-between"}}>
            <span style={{fontSize:10,color:"rgba(255,255,255,0.7)"}}>Total produits</span>
            <span style={{fontFamily:fs.serif,fontSize:15,fontWeight:600,color:"#fff"}}>{fmt(totalCA)} €</span>
          </div>
        </div>
        <div style={{borderRadius:12,overflow:"hidden",border:`1px solid ${C.terra}44`}}>
          <div style={{background:C.terra,color:"#fff",padding:"9px 11px",fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:0.5}}>Charges</div>
          {charges.map((r,i)=>(
            <div key={i} style={{padding:"8px 10px",background:i%2===0?C.terraBg:"rgba(250,240,230,0.4)",borderBottom:`1px solid ${C.terra}22`}}>
              <div style={{fontSize:11,color:C.terra,fontWeight:600}}>{r.v}</div>
              <div style={{fontSize:11,color:C.body,marginTop:1}}>{r.label}</div>
            </div>
          ))}
          <div style={{padding:"9px 10px",background:C.terra,display:"flex",justifyContent:"space-between"}}>
            <span style={{fontSize:10,color:"rgba(255,255,255,0.7)"}}>Total charges</span>
            <span style={{fontFamily:fs.serif,fontSize:15,fontWeight:600,color:"#fff"}}>{fmt(totalCharges)} €</span>
          </div>
        </div>
      </div>
      <div style={{background:C.ink,borderRadius:12,padding:"14px 16px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <div style={{fontSize:10,color:"rgba(255,255,255,0.4)",textTransform:"uppercase",letterSpacing:1,marginBottom:3}}>Résultat net estimé</div>
          <div style={{fontSize:11,color:"rgba(255,255,255,0.35)"}}>{["An 1 — 18 sem.","An 2-3 — 24 sem.","An 3+ — 30 sem."][sc]}</div>
        </div>
        <div style={{fontFamily:fs.serif,fontSize:26,fontWeight:600,color:net>25000?"#a8d4a0":"#fff"}}>{fmt(net)} €</div>
      </div>
      <div style={{background:C.greenBg,border:`1px solid ${C.green}44`,borderRadius:10,padding:"10px 13px",marginTop:8}}>
        <div style={{fontSize:12,fontWeight:600,color:C.green,marginBottom:3}}>Impact photovoltaïque</div>
        <Sub s={{margin:0}}>PV réduit la charge énergie de 40-50%. Économie estimée : 1 500 – 2 500 €/an.</Sub>
      </div>
      <div style={{background:C.warm,borderRadius:10,padding:"11px 13px",marginTop:8}}>
        <div style={{fontSize:12,fontWeight:600,color:C.ink,marginBottom:3}}>ROI patrimonial : ~4-5% / an</div>
        <Sub s={{margin:0}}>Un investissement patrimonial et familial — bien valorisé, activité pour vos filles, revenu complémentaire dans la durée.</Sub>
      </div>
    </div>
  );
}

// ─── PAGE 5 ─────────────────────────────────────────────────────────
function PageRenovation(){
  return(
    <div>
      <STag n={5} label="Étude — rénovation"/>
      <H1>Prix de la rénovation haut de gamme en Corse</H1>
      <div style={{background:C.terraBg,border:`1px solid #E8C8A8`,borderRadius:10,padding:"11px 13px",marginBottom:14}}>
        <div style={{fontSize:12,fontWeight:600,color:C.terra,marginBottom:3}}>Majoration insulaire : +15 à +20%</div>
        <Sub s={{margin:0}}>Fret maritime, raréfaction main-d'œuvre qualifiée. 1 000 €/m² continent = 1 150-1 200 €/m² en Corse.</Sub>
      </div>
      <GH mt={4}>Fourchettes par niveau (Corse)</GH>
      {[["Rafraîchissement","300 – 700 €/m²","Peinture, sols, sanitaires"],["Rénovation standard","700 – 1 200 €/m²","Redistribution, élec, plomberie"],["Haut de gamme","1 200 – 1 800 €/m²","Matériaux premium, PMR"],["Prestige","1 800 – 3 500 €/m²","Pierre, bois noble, domotique"]].map(([l,v,n],i)=>(
        <div key={i} style={{padding:"9px 0",borderBottom:`1px solid ${C.line}`}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}>
            <span style={{fontSize:13,color:C.body}}>{l}</span>
            <span style={{fontSize:13,fontWeight:600,color:C.ink,whiteSpace:"nowrap",marginLeft:12}}>{v}</span>
          </div>
          <span style={{fontSize:11,color:C.muted}}>{n}</span>
        </div>
      ))}
      <div style={{background:C.oliveBg,borderRadius:10,padding:"11px 13px",marginTop:12}}>
        <div style={{fontSize:13,fontWeight:600,color:C.olive,marginBottom:3}}>Niveau retenu Antoni : 1 400 – 1 800 €/m²</div>
        <P s={{margin:0}}>Redistribution complète, 4 SDB PMR, sols grands formats, menuiseries hauteur plafond, chauffage sol zone bien-être.</P>
      </div>
      <HR/>
      <GH>Postes spécifiques haut de gamme</GH>
      {[["Carrelage grand format (60×60 à 120×120)","60 – 120 €/m² posé"],["SDB PMR complète (douche italienne, robinetterie premium)","6 000 – 12 000 €/u"],["Menuiserie bois lariccio sur-mesure (porte hauteur plafond)","1 200 – 2 500 €/u"],["Plancher chauffant hydraulique","80 – 150 €/m²"],["Charpente traditionnelle apparente (lariccio)","350 – 600 €/m²"],["Cuisine PMR haut de gamme","15 000 – 35 000 €"],["Pergola bioclimatique motorisée (13 × 3,5 m)","25 000 – 40 000 €"]].map(([l,v],i)=>(
        <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:`1px solid ${C.line}`,gap:12}}>
          <span style={{fontSize:13,color:C.body,flex:1}}>{l}</span>
          <span style={{fontSize:13,fontWeight:600,color:C.ink,whiteSpace:"nowrap"}}>{v}</span>
        </div>
      ))}
    </div>
  );
}

// ─── PAGE 6 — LES COÛTS ─────────────────────────────────────────────
// Base travaux : villa 315m² + logement 100m² = 415m² × 1500 = ~622 500 €
// Mission technique = 14% × 772k€ (incl. BETs) + OPC + CSPS + DO

const MACRO_LOTS=[
  {
    id:"destruction",label:"Démolition & destruction",
    color:"#7A4A2A",bg:"#F5EDE6",total:"~18 – 30 k€",
    note:"Les deux périmètres sont concernés — redistribution complète sur 415 m²",
    items:[
      {l:"Dépose et évacuation des cloisons existantes (villa + logement)",v:"8 000 – 12 000 €"},
      {l:"Dépose des revêtements de sol et plafonds",v:"3 000 – 5 000 €"},
      {l:"Dépose équipements sanitaires, cuisine existante",v:"2 000 – 4 000 €"},
      {l:"Démolition pergola existante (défaillante, infiltrations)",v:"2 000 – 3 500 €"},
      {l:"Évacuation et traitement des déchets de chantier",v:"3 000 – 5 000 €"},
    ]
  },
  {
    id:"travaux_villa",label:"Travaux — Villa de prestige",
    color:C.teal,bg:C.tealBg,total:"~472 k€",
    note:"1 500 €/m² en Corse, rénovation lourde PMR, redistribution complète",
    items:[
      {l:"Gros œuvre : cloisons, ouvertures, chapes",v:"~95 000 €"},
      {l:"Plomberie + sanitaires (4 SDB PMR neuves)",v:"~70 000 €"},
      {l:"Électricité + domotique",v:"~55 000 €"},
      {l:"Chauffage sol zone principale (existant à étendre)",v:"~25 000 €"},
      {l:"Menuiseries intérieures (portes hauteur plafond)",v:"~45 000 €"},
      {l:"Carrelage grand format (4 SDB + espaces communs)",v:"~65 000 €"},
      {l:"Peinture + enduits",v:"~30 000 €"},
      {l:"Menuiseries extérieures (baies, fenêtres)",v:"~40 000 €"},
      {l:"Plafonds + isolation acoustique",v:"~25 000 €"},
      {l:"Charpente traditionnelle lariccio (si validé)",v:"~22 000 €",note:"À confirmer après étude structurelle"},
    ]
  },
  {
    id:"travaux_logement",label:"Travaux — Logement personnel",
    color:C.purple,bg:C.purpleBg,total:"~150 k€",
    note:"Même niveau de finition que la villa — un seul chantier, deux périmètres",
    items:[
      {l:"Gros œuvre : cloisons, redistribution complète",v:"~30 000 €"},
      {l:"Plomberie + SDB parentale PMR",v:"~22 000 €"},
      {l:"Électricité",v:"~18 000 €"},
      {l:"Menuiseries intérieures",v:"~15 000 €"},
      {l:"Carrelage + revêtements de sol",v:"~20 000 €"},
      {l:"Peinture + enduits",v:"~12 000 €"},
      {l:"Insonorisation cloison mitoyenne villa",v:"~15 000 €",note:"Point critique — à traiter en priorité"},
      {l:"Menuiseries extérieures",v:"~18 000 €"},
    ]
  },
  {
    id:"amenagement_villa",label:"Aménagement — Villa de prestige",
    color:"#8A5A2A",bg:"#FAF3E6",total:"120 – 185 k€",
    note:"Architecture intérieure incluse dans la mission technique — pas de coût additionnel dédié",
    items:[
      {l:"Ameublement prestige (literie hôtelière, mobilier thématisé par chambre)",v:"90 000 – 150 000 €",hl:true},
      {l:"Linge de maison (×3 jeux rotation — chambres, SDB, cuisine)",v:"8 000 – 12 000 €"},
      {l:"Vaisselle hôtelière + batterie de cuisine (obligation GdF 3 épis)",v:"3 000 – 5 000 €"},
      {l:"Décoration et accessoirisation identité corse (obligation GdF 3 épis)",v:"8 000 – 15 000 €"},
      {l:"Architecture intérieure",v:"Incluse dans mission technique",note:"Portée par l'architecte DPLG — pas de ligne dédiée"},
    ]
  },
  {
    id:"amenagement_logement",label:"Aménagement — Logement personnel",
    color:C.purple,bg:C.purpleBg,total:"50 – 75 k€",
    note:"Pergola commune aux deux périmètres — à arbitrer dans le CDC",
    items:[
      {l:"Cuisine neuve PMR haut de gamme (fournie + posée)",v:"20 000 – 35 000 €"},
      {l:"Mobilier logement (suite parentale, salon, bureau)",v:"25 000 – 35 000 €"},
      {l:"Pergola bioclimatique motorisée 13 × 3,5 m",v:"25 000 – 40 000 €"},
    ]
  },
  {
    id:"bienetre",label:"Espace bien-être",
    color:C.teal,bg:C.tealBg,total:"60 – 90 k€",
    note:"Conception spécifique dès le CDC — pas un lot comme les autres",
    items:[
      {l:"Jacuzzi encastré haut de gamme + installation PMR",v:"15 000 – 25 000 €"},
      {l:"Sauna 5-6 personnes professionnel",v:"8 000 – 15 000 €"},
      {l:"Salle de soins (table massage, équipement, ambiance)",v:"5 000 – 10 000 €"},
      {l:"Aménagement zone humide (revêtements, plomberie, ventilation, éclairage d'ambiance)",v:"30 000 – 40 000 €"},
      {l:"Abri piscine haut",v:"15 000 – 30 000 €"},
    ]
  },
  {
    id:"energie",label:"Énergie & durabilité",
    color:C.green,bg:C.greenBg,total:"18 – 38 k€",
    note:"Devis Eco-habitat déjà reçu — démarche ENEDIS à lancer rapidement (délai 2-4 mois)",
    items:[
      {l:"Installation panneaux solaires — autonomie maximale (Eco-habitat)",v:"15 000 – 30 000 €",hl:true},
      {l:"Onduleur + batterie de stockage",v:"Inclus ou en sus selon devis"},
      {l:"Raccordement ENEDIS + démarches Consuel",v:"1 500 – 3 000 €"},
      {l:"Borne de recharge VE (7 kW ou 22 kW) + pose + certification IRVE",v:"2 000 – 5 500 €"},
    ]
  },
  {
    id:"technique",label:"Mission technique — Les deux projets",
    color:C.gold,bg:C.goldBg,total:"~143 k€",
    note:"Base de calcul : rénovation brute totale ~772 k€ (villa 472 k€ + logement 150 k€ + destruction 25 k€ + bien-être 75 k€). Mission portant sur les deux périmètres simultanément.",
    items:[
      {l:"Mission architecturale complète + architecture intérieure (12% × 772 k€)",v:"~93 000 €",hl:true,note:"Plans APS/APD/EXE, permis, visa, suivi, réception + archi intérieur identité corse"},
      {l:"Bureau d'études Techniques — Structure (1% × 772 k€)",v:"~7 700 €",note:"Vérification porteurs, calcul si modification, validation chape bien-être"},
      {l:"Bureau d'études Techniques — Fluides (1% × 772 k€)",v:"~7 700 €",note:"Dimensionnement chauffage, plomberie, ventilation, plancher chauffant"},
      {l:"OPC — Ordonnancement Pilotage Coordination (2% × 772 k€)",v:"~15 400 €",note:"Coordination des entreprises entre elles, planning détaillé chantier, gestion des aléas"},
      {l:"CSPS — Coordination Sécurité Protection Santé",v:"~3 500 €",note:"Obligatoire légalement dès 2 entreprises simultanées"},
      {l:"Assurance Dommages-Ouvrage (DO) — DD IMMO",v:"~15 400 €",note:"~2% du montant travaux — obligatoire pour le maître d'ouvrage avant ouverture chantier"},
    ]
  },
  {
    id:"conciergerie",label:"Projet conciergerie — Setup initial",
    color:C.blue,bg:C.blueBg,total:"~14 – 23 k€",
    note:"Mise en condition opérationnelle du gîte — distinct des travaux et de l'ameublement",
    items:[
      {l:"Linge initial (3 jeux × 4 chambres + communs — qualité hôtelière)",v:"6 000 – 10 000 €"},
      {l:"Équipements ménage pro (aspirateur pro, nettoyeur vapeur, chariot)",v:"1 500 – 2 500 €"},
      {l:"Stock consommables initial (accueil, café, produits, hygiène)",v:"800 – 1 200 €"},
      {l:"Paniers de bienvenue × 10 + packaging identité gîte",v:"800 – 1 200 €"},
      {l:"Livret d'accueil (conception + impression 50 ex. premium)",v:"1 500 – 2 500 €"},
      {l:"Outils de gestion (channel manager — abonnement an 1)",v:"500 – 1 000 €"},
      {l:"Sourcing & contractualisation prestataires (ménage, linge, chef, soins, excursions, VTC)",v:"3 000 – 5 000 €"},
    ]
  },
];

function PageCouts(){
  return(
    <div>
      <STag n={6} label="Les coûts"/>
      <H1>Budget par macro-lots</H1>
      <Sub>Chaque lot est indépendant et peut être arbitré séparément. Honoraires d'accompagnement → voir page Mission.</Sub>
      {MACRO_LOTS.map((lot)=>(
        <Acc key={lot.id} title={lot.label} sub={`Estimation : ${lot.total}`} accent={lot.color+"44"}>
          <div style={{marginTop:12}}>
            {lot.note&&<div style={{background:lot.bg,borderRadius:8,padding:"8px 12px",fontSize:12,color:lot.color,marginBottom:10,fontWeight:500,lineHeight:1.5}}>{lot.note}</div>}
            {lot.items.map((r,i)=><LotRow key={i} {...r} color={lot.color}/>)}
          </div>
        </Acc>
      ))}

      <div style={{background:C.ink,borderRadius:12,padding:"16px",marginTop:6}}>
        <div style={{fontSize:10,color:"rgba(255,255,255,0.4)",textTransform:"uppercase",letterSpacing:2,marginBottom:8}}>Budget total estimé</div>
        <div style={{fontFamily:fs.serif,fontSize:28,fontWeight:600,color:"#fff"}}>~1 085 – 1 160 k€</div>
        <div style={{marginTop:12}}>
          {[
            ["Démolition & destruction","~18 – 30 k€"],
            ["Travaux villa de prestige","~472 k€"],
            ["Travaux logement personnel","~150 k€"],
            ["Aménagement villa","~120 – 185 k€"],
            ["Aménagement logement","~50 – 75 k€"],
            ["Espace bien-être","~60 – 90 k€"],
            ["Énergie & durabilité","~18 – 38 k€"],
            ["Mission technique","~143 k€"],
            ["Conciergerie setup","~14 – 23 k€"],
          ].map(([l,v],i)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:`1px solid rgba(255,255,255,0.06)`,fontSize:12}}>
              <span style={{color:"rgba(255,255,255,0.5)"}}>{l}</span>
              <span style={{color:"rgba(255,255,255,0.75)",fontWeight:500}}>{v}</span>
            </div>
          ))}
        </div>
        <Sub s={{color:"rgba(255,255,255,0.4)",marginTop:10,marginBottom:0}}>Hors marge imprévus recommandée de 10% (~110 k€) et honoraires d'accompagnement → voir page Mission</Sub>
      </div>
    </div>
  );
}

// ─── PAGE 7 ─────────────────────────────────────────────────────────
function PageEquipe(){
  return(
    <div>
      <STag n={7} label="L'équipe"/>
      <H1>L'organisation du projet</H1>
      <div style={{background:C.terra,borderRadius:12,padding:"13px 15px",marginBottom:12,textAlign:"center"}}>
        <div style={{fontFamily:fs.serif,fontSize:16,color:"#fff"}}>Dominique & Didier Antoni</div>
        <div style={{fontSize:11,color:"rgba(255,255,255,0.7)",marginTop:3}}>Maîtres d'ouvrage — DD IMMO</div>
        <div style={{fontSize:12,color:"rgba(255,255,255,0.5)",marginTop:5,fontStyle:"italic"}}>Vous décidez sur tout. Nous recommandons, vous validez.</div>
      </div>
      <div style={{fontSize:12,color:C.muted,textAlign:"center",marginBottom:10}}>↓ Projet complet — deux périmètres sur un seul chantier</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:10}}>
        {[{title:"Villa de prestige",c:C.teal,items:["Architecture intérieure identité corse","Espace bien-être","Sélection matériaux & mobilier","Certification Gîtes de France","Mise en marché"]},{title:"Logement personnel",c:C.purple,items:["Optimisation espaces","Cuisine & ameublement","Insonorisation mitoyenne","Pergola bioclimatique"]}].map((sp,i)=>(
          <div key={i} style={{borderRadius:10,overflow:"hidden"}}>
            <div style={{background:sp.c,color:"#fff",padding:"8px 11px",fontSize:12,fontWeight:600}}>{sp.title}</div>
            {sp.items.map((item,j)=><div key={j} style={{padding:"6px 11px",background:i===0?C.tealBg:C.purpleBg,borderBottom:`1px solid rgba(0,0,0,0.05)`,fontSize:12,color:C.body}}>{item}</div>)}
          </div>
        ))}
      </div>
      <div style={{fontSize:12,color:C.muted,textAlign:"center",marginBottom:8}}>↓ Deux missions parallèles — portant chacune sur les deux périmètres</div>
      {[
        {title:"Mission accompagnement",c:C.teal,bg:C.tealBg,tc:"#174a3e",
         items:["CDC, arbitrages, budget, planning","Mise en concurrence des prestataires","Garantie d'intégrité du CDC","Coordination hors-MOE (bien-être, mobilier, déco, énergie)","Mise en marché — identité, GdF, photos, annonces","Structuration de la conciergerie"]},
        {title:"Mission technique",c:C.gold,bg:C.goldBg,tc:"#5A3A00",
         items:["Architecte DPLG : APS, APD, EXE, permis, visa, réception","Architecture intérieure identité corse","BET Structure (1%)","BET Fluides (1%)","OPC : ordonnancement, pilotage, coordination chantier","CSPS : coordination sécurité (obligation légale)"]},
      ].map((m,i)=>(
        <div key={i} style={{marginBottom:8}}>
          <div style={{background:m.c,color:i===1?C.ink:"#fff",borderRadius:"10px 10px 0 0",padding:"10px 13px",fontSize:13,fontWeight:600}}>{m.title}</div>
          {m.items.map((item,j)=><div key={j} style={{background:m.bg,padding:"7px 13px",borderBottom:`1px solid rgba(0,0,0,0.04)`,fontSize:12,color:m.tc}}>{item}</div>)}
        </div>
      ))}
      <div style={{background:C.redBg,border:`1px solid ${C.red}33`,borderRadius:10,padding:"10px 13px",marginTop:4}}>
        <div style={{fontSize:12,fontWeight:600,color:C.red,marginBottom:3}}>À noter</div>
        <Sub s={{margin:0}}>La mission technique porte sur les deux périmètres simultanément (villa + logement). Les honoraires sont calculés sur la base de rénovation brute totale (~772 k€), pas sur la villa seule.</Sub>
      </div>
    </div>
  );
}

// ─── PAGE 8 ─────────────────────────────────────────────────────────
const MONTHS=["Avr 26","Mai","Juin","Juil","Aoû","Sep","Oct","Nov","Déc","Jan 27","Fév","Mar","Avr","Mai","Juin"];
const GANTT=[
  {section:"Accompagnement",c:C.teal,rows:[
    {l:"Pré-CDC",s:0,e:1},{l:"CDC définitif",s:1,e:3},{l:"Mise en concurrence",s:2,e:5},
    {l:"Coordination",s:4,e:12},{l:"Intégrité CDC",s:6,e:12},
    {l:"Mise en marché",s:9,e:13},{l:"1ère réservation",s:13,e:15},
  ]},
  {section:"Technique",c:C.gold,rows:[
    {l:"APS + APD + archi int.",s:1,e:4},{l:"BET Structure + Fluides",s:2,e:4},
    {l:"Permis + autorisations",s:3,e:5},{l:"OPC + planification",s:4,e:12},
    {l:"DO + CSPS",s:4,e:6},{l:"Travaux + visa",s:6,e:12},{l:"Réception",s:11,e:13},
  ]},
  {section:"Énergie",c:C.green,rows:[
    {l:"Démarches PV (ENEDIS)",s:2,e:5},{l:"Installation PV + borne",s:5,e:8},
  ]},
  {section:"Jalons",c:C.terra,rows:[
    {l:"⚠ Commandes longues",s:4,e:5,m:true},{l:"Pause mariage",s:5,e:6,p:true},
    {l:"▶ Démarrage",s:6,e:7,m:true},{l:"★ Ouverture",s:13,e:14,gold:true},
  ]},
];

function PagePlanning(){
  const N=15;
  return(
    <div>
      <STag n={8} label="Planning"/>
      <H1>Rétroplanning — avr. 2026 à juin 2027</H1>
      <div style={{background:C.redBg,border:`1px solid ${C.red}44`,borderRadius:10,padding:"11px 13px",marginBottom:14}}>
        <div style={{fontSize:12,fontWeight:600,color:C.red,marginBottom:3}}>⚠ Calendrier très serré pour un projet de cette envergure</div>
        <Sub s={{margin:0}}>15 mois pour transformer 415 m² en villa de prestige certifiée. Ce timing n'est tenu que si les décisions sont prises rapidement, les commandes longues passées avant fin août, et la mission architecturale démarrée en mai.</Sub>
      </div>
      <div style={{overflowX:"auto"}}>
        <div style={{minWidth:540}}>
          <div style={{display:"flex",marginBottom:4,marginLeft:95}}>
            {MONTHS.map((m,i)=><div key={i} style={{width:`${100/N}%`,flexShrink:0,fontSize:9,color:C.muted,textAlign:"center",borderLeft:`1px solid ${C.line}`,paddingTop:2}}>{m}</div>)}
          </div>
          {GANTT.map((sec,si)=>(
            <div key={si}>
              <div style={{display:"flex",alignItems:"center",marginTop:si>0?10:4,marginBottom:4}}>
                <div style={{width:95,fontSize:10,fontWeight:700,color:sec.c,letterSpacing:0.5}}>{sec.section}</div>
                <div style={{flex:1,height:1,background:sec.c,opacity:0.2}}/>
              </div>
              {sec.rows.map((row,ri)=>(
                <div key={ri} style={{display:"flex",alignItems:"center",marginBottom:3}}>
                  <div style={{width:95,fontSize:11,color:C.body,paddingRight:6,lineHeight:1.3}}>{row.l}</div>
                  <div style={{flex:1,display:"grid",gridTemplateColumns:`repeat(${N},1fr)`,height:15}}>
                    {Array.from({length:N},(_,i)=>{
                      const inR=i>=row.s&&i<row.e;
                      return <div key={i} style={{borderLeft:`1px solid ${i===0?"transparent":C.line+"33"}`,background:inR?(row.gold?C.gold:row.p?"#d0cbc4":sec.c):"transparent",borderRadius:i===row.s?"4px 0 0 4px":i===row.e-1?"0 4px 4px 0":0}}/>;
                    })}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div style={{display:"flex",gap:10,marginTop:10,flexWrap:"wrap"}}>
        {[[C.teal,"Accompagnement"],[C.gold,"Technique"],[C.green,"Énergie"],[C.terra,"Jalons"],[C.gold,"Ouverture"]].map(([c,l],i)=>(
          <span key={i} style={{display:"flex",alignItems:"center",gap:5,fontSize:11,color:C.muted}}>
            <span style={{width:12,height:7,borderRadius:2,background:c,display:"inline-block"}}/>{l}
          </span>
        ))}
      </div>
      <div style={{background:C.redBg,border:`1px solid ${C.red}44`,borderRadius:10,padding:"10px 13px",marginTop:12}}>
        <div style={{fontSize:12,fontWeight:600,color:C.red,marginBottom:3}}>Commandes longues — avant fin août 2026</div>
        <Sub s={{margin:0}}>Menuiseries lariccio sur-mesure, équipements spa, pergola bioclimatique, démarches PV/ENEDIS. Délais 8-16 semaines. Passées après septembre = ouverture repoussée.</Sub>
      </div>
    </div>
  );
}

// ─── PAGE 9 ─────────────────────────────────────────────────────────
function PageImmédiat(){
  return(
    <div>
      <STag n={9} label="Court terme"/>
      <H1>Les étapes immédiates</H1>
      {[
        {u:true,a:"Établir l'avant-projet",d:"Valider le pré-CDC, trancher les arbitrages (chambres, charpente, portes, cuisine) et formaliser le programme définitif. C'est la condition pour lancer la mission architecturale."},
        {u:true,a:"Lancer la mission architecturale",d:"Mandater un architecte DPLG pour l'APS, l'APD, le dépôt des autorisations. La mission porte sur les deux périmètres — villa et logement."},
        {u:true,a:"Souscrire l'assurance dommages-ouvrage",d:"Obligatoire pour DD IMMO avant l'ouverture du chantier. Anticiper les délais de souscription."},
        {u:false,a:"Valider le devis photovoltaïque (Eco-habitat)",d:"Lancer la demande de raccordement ENEDIS dès que possible — délais d'instruction 2-4 mois."},
        {u:false,a:"Demander le dossier Gîtes de France (relais 2A)",d:"Intégrer les exigences dans le CDC — certaines influencent directement les choix de rénovation et de mobilier."},
        {u:false,a:"Conception de l'espace bien-être",d:"Intégrer dès le CDC la conception complète du spa : volumétrie, ambiance, plomberie, zones humides. Lot à part entière, pas un équipement à choisir en fin de chantier."},
      ].map((item,i)=>(
        <div key={i} style={{background:item.u?C.card:C.warm,border:`1px solid ${item.u?C.line:"transparent"}`,borderLeft:`3px solid ${item.u?C.ink:C.muted}`,borderRadius:"0 12px 12px 0",padding:"12px 13px",marginBottom:8}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
            {item.u&&<Badge label="Prioritaire" c={C.terra} bg={C.terraBg}/>}
            <strong style={{fontSize:14,color:C.ink}}>{item.a}</strong>
          </div>
          <Sub s={{margin:0}}>{item.d}</Sub>
        </div>
      ))}
    </div>
  );
}

// ─── PAGE 10 ─────────────────────────────────────────────────────────
const TJM=500;
const MISSIONS=[
  {id:"cdc",label:"A. Cahier des charges du projet complet",jours:8,
   tasks:["Structuration des deux projets (villa + logement + énergie)","Arbitrages et programme définitif","Vérification contraintes réelles (PMR, GdF, PLU, urbanisme)","Budget par macro-lot avec marge de sécurité","Planning séquencé avec jalons décisionnels","Lancement démarches administratives"],
   note:"Rien ne démarre tant que ce document n'est pas validé par vous."},
  {id:"conciergerie",label:"B. Réalisation du projet conciergerie",jours:6,
   tasks:["Définition du modèle (familial vs externalisé)","Structuration du process (check-in, check-out, rotation)","Sourcing et contractualisation des prestataires","Livret d'accueil — conception et rédaction","Formation et mise en place opérationnelle","Pilotage de la première saison"],
   note:"Inclut la coordination du setup matériel (linge, équipements, outils de gestion)."},
  {id:"integrite",label:"C. Garantie d'intégrité du CDC technique",jours:10,
   tasks:["Jalons de contrôle réguliers sur toute la durée du chantier","Vérification de la conformité des exécutions au CDC initial","Alerte et arbitrage si dérive (budget, délai, qualité)","Interface avec la mission technique si nécessaire","Réception finale avec punch list et contrôle CDC"],
   note:"La coordination du chantier relève de la mission technique (OPC). Notre rôle : garantir que le projet de gîte aboutit tel qu'il a été conçu."},
  {id:"amenagement",label:"D. Réalisation du projet aménagement",jours:8,
   tasks:["Sélection et mise en concurrence des prestataires ameublement","Coordination avec l'architecte (architecture intérieure incluse dans sa mission)","Suivi des commandes et des livraisons","Vérification de la conformité aux exigences GdF 3 épis","Réception et mise en place du mobilier et de la décoration","Home staging pré-shooting"],
   note:"L'architecture intérieure est portée par l'architecte DPLG — nous coordonnons l'exécution."},
  {id:"marche",label:"Mise en marché",jours:6,
   tasks:["Positionnement, pricing, calendrier de location","Identité du gîte (nom, storytelling, identité chambres)","Certification Gîtes de France — dossier et suivi","Coordination shooting photo professionnel","Création et optimisation des annonces plateformes","Structuration finale de la conciergerie"],
   note:"Objectif concret : la première réservation payée."},
];

function PageMission(){
  const [sel,setSel]=useState({cdc:true,conciergerie:true,integrite:true,amenagement:true,marche:true});
  const [open,setOpen]=useState(null);
  const toggle=(id)=>setSel(s=>({...s,[id]:!s[id]}));
  const totalJ=MISSIONS.reduce((s,m)=>s+(sel[m.id]?m.jours:0),0);
  const totalE=totalJ*TJM;

  return(
    <div>
      <STag n={10} label="La mission"/>
      <H1>Estimateur d'accompagnement</H1>
      <P>Cochez les missions que vous souhaitez nous confier. Le tarif se calcule en temps réel.</P>

      <div style={{background:C.ink,borderRadius:12,padding:"14px 16px",marginBottom:16,display:"flex",justifyContent:"space-between",alignItems:"center",position:"sticky",top:0,zIndex:10}}>
        <div>
          <div style={{fontSize:10,color:"rgba(255,255,255,0.4)",textTransform:"uppercase",letterSpacing:1,marginBottom:3}}>Honoraires d'accompagnement</div>
          <div style={{fontSize:11,color:"rgba(255,255,255,0.35)"}}>{totalJ} jours × {TJM} €/j</div>
        </div>
        <div style={{fontFamily:fs.serif,fontSize:26,fontWeight:600,color:totalE>0?"#a8d4a0":"rgba(255,255,255,0.3)"}}>{fmt(totalE)} €</div>
      </div>

      {MISSIONS.map((m)=>(
        <div key={m.id} style={{background:sel[m.id]?C.card:C.warm,borderRadius:12,marginBottom:8,border:`1px solid ${sel[m.id]?C.olive+"44":C.line}`,overflow:"hidden",transition:"all 0.2s"}}>
          <div style={{padding:"12px 13px",display:"flex",alignItems:"center",gap:10}}>
            <div onClick={()=>toggle(m.id)} style={{width:22,height:22,borderRadius:6,border:`2px solid ${sel[m.id]?C.olive:C.line}`,background:sel[m.id]?C.olive:"transparent",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0,transition:"all 0.15s"}}>
              {sel[m.id]&&<span style={{color:"#fff",fontSize:12,fontWeight:700}}>✓</span>}
            </div>
            <div style={{flex:1}}>
              <div style={{fontSize:13,fontWeight:600,color:sel[m.id]?C.ink:C.muted,lineHeight:1.3}}>{m.label}</div>
              <div style={{fontSize:11,color:sel[m.id]?C.olive:C.muted}}>{m.jours} jours · {fmt(m.jours*TJM)} €</div>
            </div>
            <div onClick={()=>setOpen(open===m.id?null:m.id)} style={{cursor:"pointer",padding:"4px 6px"}}>
              <span style={{fontSize:11,color:"#bbb",transform:open===m.id?"rotate(90deg)":"none",transition:"transform 0.2s",display:"block"}}>▶</span>
            </div>
          </div>
          {open===m.id&&(
            <div style={{padding:"0 13px 13px",borderTop:`1px solid ${C.line}`}}>
              <div style={{marginTop:10}}>
                {m.tasks.map((t,i)=>(
                  <div key={i} style={{display:"flex",gap:8,padding:"5px 0",borderBottom:`1px solid ${C.line}`,fontSize:12,color:C.body}}>
                    <span style={{color:C.olive,fontWeight:700,flexShrink:0}}>—</span>{t}
                  </div>
                ))}
              </div>
              {m.note&&<div style={{background:C.oliveBg,borderRadius:8,padding:"8px 10px",marginTop:10,fontSize:12,color:C.olive,lineHeight:1.5}}>{m.note}</div>}
            </div>
          )}
        </div>
      ))}

      <div style={{background:C.oliveBg,borderRadius:12,padding:"14px 15px",marginTop:4}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
          <div style={{fontSize:12,fontWeight:700,color:C.olive}}>Total sélectionné</div>
          <div style={{fontFamily:fs.serif,fontSize:20,fontWeight:600,color:C.olive}}>{fmt(totalE)} €</div>
        </div>
        <Sub s={{margin:0,fontSize:12}}>{totalJ} jours × {TJM} €/jour. Honoraires facturés par étape, en début de chaque mission.</Sub>
      </div>

      <HR/>
      <GH>Ce que nous faisons / ce que nous ne faisons pas</GH>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
        <div style={{background:C.warm,borderRadius:12,padding:"13px"}}>
          <div style={{fontSize:11,fontWeight:700,color:C.olive,textTransform:"uppercase",letterSpacing:0.5,marginBottom:8}}>Nous faisons</div>
          {["Structurer le projet","Conseiller à chaque étape","Challenger les prestataires","Garantir l'intégrité du CDC","Construire l'identité commerciale","Emmener à la 1ère réservation"].map((t,i)=>(
            <div key={i} style={{display:"flex",gap:7,padding:"3px 0",fontSize:12,color:C.body}}>
              <span style={{color:C.olive,fontWeight:700,flexShrink:0}}>→</span>{t}
            </div>
          ))}
        </div>
        <div style={{background:C.warm,borderRadius:12,padding:"13px"}}>
          <div style={{fontSize:11,fontWeight:700,color:C.terra,textTransform:"uppercase",letterSpacing:0.5,marginBottom:8}}>Fait par qui</div>
          {[["Les travaux","Entreprises"],["Maîtrise d'œuvre légale","Architecte DPLG"],["Architecture intérieure","Architecte DPLG"],["Garantie décennale","Entreprises + archi"],["Coordination chantier (OPC)","Mission technique"]].map(([t,who],i)=>(
            <div key={i} style={{padding:"4px 0",borderBottom:`1px solid ${C.line}`}}>
              <div style={{fontSize:12,color:C.muted,textDecoration:"line-through",textDecorationColor:"rgba(120,110,100,0.35)"}}>{t}</div>
              <div style={{fontSize:11,color:C.olive,marginTop:1}}>→ {who}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────
const MAP={projet:PageProjet,marche:PageMarche,gdf:PageGDF,modele:PageModele,renovation:PageRenovation,couts:PageCouts,equipe:PageEquipe,planning:PagePlanning,immediat:PageImmédiat,mission:PageMission};

export default function App(){
  const [cur,setCur]=useState("projet");
  const idx=PAGES.findIndex(p=>p.id===cur);
  const Page=MAP[cur];
  return(
    <div style={{background:C.card,color:C.ink,fontFamily:fs.sans,minHeight:"100vh",display:"flex",flexDirection:"column"}}>
      <div style={{background:C.ink,padding:"10px 15px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div>
          <div style={{fontSize:13,fontWeight:600,color:"#fff",fontFamily:fs.serif}}>Projet Antoni · Eccica-Suarella</div>
          <div style={{fontSize:10,color:"rgba(255,255,255,0.35)",marginTop:1}}>Pré-proposition de mission — Mai 2026</div>
        </div>
        <div style={{fontSize:10,color:"rgba(255,255,255,0.3)"}}>{String(idx+1).padStart(2,"0")} / {String(PAGES.length).padStart(2,"0")}</div>
      </div>
      <div style={{background:"#fff",borderBottom:`1px solid ${C.line}`,overflowX:"auto",WebkitOverflowScrolling:"touch",flexShrink:0}}>
        <div style={{display:"flex",minWidth:"max-content"}}>
          {PAGES.map(p=>(
            <button key={p.id} onClick={()=>setCur(p.id)}
              style={{padding:"10px 11px",fontSize:11,fontWeight:cur===p.id?600:400,color:cur===p.id?C.ink:C.muted,
                borderBottom:cur===p.id?`2px solid ${C.olive}`:"2px solid transparent",
                background:"none",border:"none",
                cursor:"pointer",whiteSpace:"nowrap"}}>
              {p.label}
            </button>
          ))}
        </div>
      </div>
      <div style={{flex:1,padding:"22px 16px 80px",maxWidth:680,width:"100%",margin:"0 auto"}}>
        <Page/>
      </div>
      <div style={{position:"sticky",bottom:0,background:"#fff",borderTop:`1px solid ${C.line}`,padding:"8px 12px",display:"flex",gap:6}}>
        <button onClick={()=>idx>0&&setCur(PAGES[idx-1].id)} disabled={idx===0}
          style={{flex:1,padding:"10px",borderRadius:10,border:`1px solid ${C.line}`,background:idx===0?C.warm:C.card,color:idx===0?"#ccc":C.body,fontSize:11,cursor:idx===0?"default":"pointer"}}>
          ← {idx>0?PAGES[idx-1].label:"Début"}
        </button>
        <div style={{display:"flex",alignItems:"center",gap:3,padding:"0 2px"}}>
          {PAGES.map((p,i)=>(
            <div key={p.id} onClick={()=>setCur(p.id)} style={{width:i===idx?14:5,height:5,borderRadius:3,cursor:"pointer",transition:"all 0.2s",background:i===idx?C.olive:i<idx?C.olive+"55":C.line}}/>
          ))}
        </div>
        <button onClick={()=>idx<PAGES.length-1&&setCur(PAGES[idx+1].id)} disabled={idx===PAGES.length-1}
          style={{flex:1,padding:"10px",borderRadius:10,border:`1px solid ${C.line}`,background:idx===PAGES.length-1?C.warm:C.ink,color:idx===PAGES.length-1?"#ccc":"#fff",fontSize:11,cursor:idx===PAGES.length-1?"default":"pointer"}}>
          {idx<PAGES.length-1?PAGES[idx+1].label:"Fin"} →
        </button>
      </div>
    </div>
  );
}
