// Descripciones breves de NOAA / NWS. Las condiciones originales se conservan para el cálculo.
globalThis.RideWeather=(()=>{
 const languages=['es','en','fr','pt','de']
 const words={
 clear:'Despejado|Clear|Ciel dégagé|Céu limpo|Klar',
 sunny:'Soleado|Sunny|Ensoleillé|Ensolarado|Sonnig',
 mostlySunny:'Mayormente soleado|Mostly sunny|Généralement ensoleillé|Predominantemente ensolarado|Überwiegend sonnig',
 mostlyClear:'Mayormente despejado|Mostly clear|Plutôt dégagé|Céu quase limpo|Überwiegend klar',
 part:'Parcialmente nublado|Partly cloudy|Partiellement nuageux|Parcialmente nublado|Teilweise bewölkt',
 partSun:'Parcialmente soleado|Partly sunny|Éclaircies|Parcialmente ensolarado|Teils sonnig',
 cloud:'Nublado|Cloudy|Nuageux|Nublado|Bewölkt',
 overcast:'Cubierto|Overcast|Ciel couvert|Céu encoberto|Bedeckt',
 mostlyCloudy:'Mayormente nublado|Mostly cloudy|Très nuageux|Predominantemente nublado|Überwiegend bewölkt',
 fog:'Niebla|Fog|Brouillard|Nevoeiro|Nebel',
 freezingFog:'Niebla helada|Freezing fog|Brouillard givrant|Nevoeiro congelante|Gefrierender Nebel',
 mist:'Neblina|Mist|Brume|Névoa|Dunst',
 haze:'Calima|Haze|Brume sèche|Névoa seca|Dunst',
 drizzle:'Llovizna|Drizzle|Bruine|Garoa|Nieselregen',
 freezingDrizzle:'Llovizna helada|Freezing drizzle|Bruine verglaçante|Garoa congelante|Gefrierender Nieselregen',
 freezingRain:'Lluvia helada|Freezing rain|Pluie verglaçante|Chuva congelante|Gefrierender Regen',
 rain:'Lluvia|Rain|Pluie|Chuva|Regen',
 shower:'Chubascos|Showers|Averses|Pancadas de chuva|Regenschauer',
 storms:'Tormentas eléctricas|Thunderstorms|Orages|Trovoadas|Gewitter',
 thunder:'Tormentas fuertes|Severe thunderstorms|Orages violents|Tempestades fortes|Schwere Gewitter',
 tropical:'Tormenta tropical|Tropical storm|Tempête tropicale|Tempestade tropical|Tropensturm',
 hurricane:'Huracán|Hurricane|Ouragan|Furacão|Hurrikan',
 tornado:'Tornado|Tornado|Tornade|Tornado|Tornado',
 floods:'Inundaciones|Flooding|Inondations|Inundações|Überschwemmungen',
 snow:'Nieve|Snow|Neige|Neve|Schnee',
 flurry:'Ráfagas de nieve|Flurries|Averses de neige|Rajadas de neve|Schneeschauer',
 blizzard:'Ventisca|Blizzard|Tempête de neige|Nevasca|Schneesturm',
 sleet:'Aguanieve|Sleet|Grésil|Aguaneve|Schneeregen',
 mix:'Precipitación invernal mixta|Wintry mix|Précipitations mixtes|Precipitação mista|Winterlicher Niederschlagsmix',
 ice:'Hielo|Ice|Verglas|Gelo|Glatteis',
 hail:'Granizo|Hail|Grêle|Granizo|Hagel',
 frost:'Escarcha|Frost|Gelée|Geada|Frost',
 dust:'Polvo en suspensión|Blowing dust|Poussière en suspension|Poeira no ar|Staub',
 smoke:'Humo|Smoke|Fumée|Fumaça|Rauch',
 windy:'Viento fuerte|Windy|Venteux|Vento forte|Windig',
 breeze:'Brisa|Breezy|Brise|Brisa|Leichter Wind',
 hot:'Calor|Hot|Chaleur|Calor|Heiß',
 cold:'Frío|Cold|Froid|Frio|Kalt',
 low:'Baja probabilidad|Slight chance|Faible probabilité|Baixa probabilidade|Geringe Wahrscheinlichkeit',
 chance:'Posibilidad|Chance|Risque|Possibilidade|Möglich',
 likely:'Probable|Likely|Probable|Provável|Wahrscheinlich',
 patchy:'Por zonas|Patchy|Par endroits|Em algumas áreas|Stellenweise',
 widespread:'Generalizado|Widespread|Généralisé|Generalizado|Verbreitet',
 isolated:'Aislado|Isolated|Localisé|Isolado|Vereinzelt',
 scattered:'Disperso|Scattered|Épars|Disperso|Örtlich',
 light:'Intensidad leve|Light|Faible intensité|Intensidade baixa|Leicht',
 heavy:'Intensidad fuerte|Heavy|Forte intensité|Intensidade alta|Stark',
 dense:'Visibilidad reducida|Dense|Visibilité réduite|Visibilidade reduzida|Dicht',
 then:'después|then|puis|depois|danach',
 or:'o|or|ou|ou|oder',
 and:'y|and|et|e|und',
 none:'Consulta el pronóstico de NWS|See the NWS forecast|Consultez les prévisions du NWS|Consulte a previsão do NWS|Siehe NWS-Prognose',
 wind:'Viento|Wind|Vent|Vento|Wind',
 calm:'En calma|Calm|Vent calme|Calmaria|Windstill',
 gusts:'Ráfagas|Gusts|Rafales|Rajadas|Böen',
 updated:'Actualizado|Updated|Mise à jour|Atualizado|Aktualisiert',
 }
 function t(key,lang){return words[key].split('|')[Math.max(0,languages.indexOf(lang))]}
 const conditions                  =[
 [/tornado/,'tornado'],[/hurricane/,'hurricane'],[/tropical storm/,'tropical'],[/flood/,'floods'],
 [/severe (?:thunder|t-?storm)|strong thunder/,'thunder'],[/thunder|t-?storm/,'storms'],
 [/freezing fog/,'freezingFog'],[/freezing drizzle/,'freezingDrizzle'],[/freezing rain/,'freezingRain'],
 [/hail/,'hail'],[/wintry mix|winter mix/,'mix'],[/blizzard/,'blizzard'],[/sleet|ice pellets/,'sleet'],
 [/flurr/,'flurry'],[/snow/,'snow'],[/ice|icy/,'ice'],[/drizzle/,'drizzle'],[/shower/,'shower'],[/rain/,'rain'],
 [/fog/,'fog'],[/mist/,'mist'],[/haze|hazy/,'haze'],[/smoke/,'smoke'],[/dust|sand/,'dust'],[/frost/,'frost'],
 [/mostly sunny/,'mostlySunny'],[/mostly clear/,'mostlyClear'],[/partly sunny/,'partSun'],[/mostly cloudy/,'mostlyCloudy'],
 [/partly cloud|few cloud|scattered cloud/,'part'],[/overcast/,'overcast'],[/cloud/,'cloud'],[/sunny/,'sunny'],
 [/clear|fair/,'clear'],[/windy|gusty/,'windy'],[/breezy/,'breeze'],[/hot/,'hot'],[/cold/,'cold']
 ]
 const modifiers                  =[[/slight chance/,'low'],[/chance|possible/,'chance'],[/likely/,'likely'],[/patchy|areas of/,'patchy'],[/widespread/,'widespread'],[/isolated/,'isolated'],[/scattered(?! cloud)/,'scattered'],[/light/,'light'],[/heavy/,'heavy'],[/dense/,'dense']]
 function summary(text       ,lang       ){
 const raw=String(text||'').trim()
 if(lang==='en'&&raw)return raw
 return raw.toLowerCase().split(/\s+(then|and|or|&)\s+/).map((s,i)=>{
 if(i%2)return t(s==='&'?'and':s,lang)
 const key=conditions.find(([re])=>re.test(s))?.[1]
 if(!key)return t('none',lang)
 const extras=modifiers.filter(([re])=>re.test(s)).map(([,k])=>t(k,lang).toLocaleLowerCase(lang))
 return t(key,lang)+(extras.length?' ('+extras.join(', ')+')':'')
 }).join(' ')
 }
 function wind(text,lang){
 if(/calm/i.test(text))return t('calm',lang)
 const groups=String(text||'').split(/gusts?/i)
 const pieces=groups.map((s,i)=>{
 const numbers=s.match(/\d+(?:\.\d+)?/g)
 if(!numbers)return ''
 const unit=s.match(/mph|km\/h|m\/s|kt/i)?.[0]||''
 return t(i?'gusts':'wind',lang)+' '+numbers.slice(0,2).join('–')+' '+unit
 })
 return pieces.filter(Boolean).join(' · ')
 }
 function stamp(date,lang){
 if(!date||!Number.isFinite(Date.parse(date)))return ''
 const time=new Intl.DateTimeFormat(lang,{timeZone:'America/Chicago',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}).format(new Date(date))
 return t('updated',lang)+' '+time+' CT'
 }
 return {summary,wind,stamp}
})()
