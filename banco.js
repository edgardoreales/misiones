/* Banco de preguntas y perfil compartidos entre la terraza y los capítulos. */
window.BK=(()=>{
/* Temas: clave corta (viaja en el aviso), nombre visible y materia. */
const C={resist:['Resistant or susceptible','b'],mutac:['Mutations','b'],selec:['Natural selection','b'],relac:['Relationships in graphs','b'],muestra:['Samples','b'],verbos:['Command terms','b'],estomago:['Stomach cells','b'],digest:['Digestion steps','b'],auxin:['Auxin and light','b'],unidades:['Units: mm and µm','b'],osmosis:['Osmosis','b'],
 predict:['Predict','m'],lineal:['Linear rules','m'],verify:['Verify','m'],justify:['Justify','m'],nolineal:['Linear or not','m'],atras:['Working backwards','m'],cuadrat:['Rows and columns','m'],
 foto:['Photosynthesis','b',3],limite:['Limiting factors','b',3],borde:['Patterns from real objects','m',4],escribir:['Writing the rule','m',4],diseno:['Designing an experiment','b',5],cambio:['Percentage change','b',5],adn:['DNA to protein','b',6],herencia:['Inheritance','b',6],fuente:['Evaluating a source','g',7],plan:['Evaluating a plan','g',7],proceso:['Showing your working','m',8],pasos:['Multi-step problems','m',8]};
/* Banco: [tema, nivel 1-3, pregunta, opciones (la primera es la correcta) o número, explicación]. */
const B=[
['resist',1,'A bacterium dies when the antibiotic is added. It is…',['susceptible','resistant','immune'],'Susceptible: el antibiótico sí le hace daño.'],
['resist',2,'On an agar plate, the clear zone around antibiotic disc X is very large. The bacteria are…',['susceptible to X','resistant to X','feeding on X'],'Zona clara grande: el antibiótico mató a las bacterias alrededor del disco. Son susceptibles.'],
['resist',3,'Plate 1 has a 24 mm clear zone. Plate 2 has no clear zone. Which plate shows resistant bacteria, and why?',['Plate 2: the bacteria grow right up to the disc','Plate 1: the big zone shows strong bacteria','Plate 2: the antibiotic killed everything'],'Sin zona clara, las bacterias crecen pegadas al disco: el antibiótico no les hace nada.'],
['mutac',1,'A mutation is…',['a random change in DNA','a change the bacterium chooses to make','a type of antibiotic'],'Es un cambio al azar en el DNA. Nadie lo escoge.'],
['mutac',2,'Which chain is in the right order?',['DNA changes, so the protein changes shape, so the antibiotic cannot bind','The antibiotic cannot bind, so the DNA changes, so the protein changes','The protein changes, so the antibiotic changes, so the DNA changes'],'Siempre en ese orden: DNA, proteína, antibiótico.'],
['mutac',3,'A student writes: “The bacteria mutated because they wanted to survive the antibiotic.” What is wrong?',['Mutations are random; the antibiotic only leaves alive the ones that already had the mutation','Nothing, the sentence is correct','Bacteria do not have DNA'],'La bacteria no quiere nada. La mutación ya estaba; el antibiótico solo deja vivas a las que la tenían.'],
['selec',1,'After years of antibiotic use, most bacteria in a hospital are resistant. This process is called…',['natural selection','osmosis','digestion'],'Natural selection: sobreviven y se reproducen las que aguantan.'],
['selec',2,'Why does heavy antibiotic use increase the percentage of resistant bacteria?',['It kills the susceptible ones, so the resistant ones survive and reproduce','It teaches bacteria how to resist','It makes every antibiotic weaker'],'Mueren las susceptibles y queda espacio para las resistentes.'],
['selec',3,'A patient stops her antibiotic after 2 days because she feels better. Why is that risky?',['The most resistant bacteria may still be alive and can multiply','The antibiotic stays in the body forever','Susceptible bacteria turn into viruses'],'Las últimas en morir son las más resistentes. Si paras antes, quedan ellas y se multiplican.'],
['relac',1,'Which sentence states a relationship?',['As temperature increases, the rate of reaction increases','Temperature is measured in °C','The reaction was repeated three times'],'Una relación nombra las dos variables y dice cómo cambian juntas.'],
['relac',2,'A graph shows that when study time goes up, test scores go up. Which is the best “state the relationship” answer?',['As study time increases, test scores increase','Study time is important for students','Students studied between 1 and 5 hours'],'“As … increases, … increases”: las dos variables y hacia dónde va cada una.'],
['relac',3,'Ice cream sales and sunburn cases both go up in July. Can we say ice cream causes sunburn?',['No: they rise together, but that alone does not prove one causes the other','Yes: they go up together','Yes, if the graph is a straight line'],'Que suban juntas no prueba que una cause la otra. Aquí las dos dependen del sol.'],
['muestra',1,'The group you actually measured is the…',['sample','population','variable'],'Sample es a quienes mediste. Population es de quienes quieres hablar.'],
['muestra',2,'Which sample best represents teenagers in Colombia?',['2,000 teenagers from many cities and ages','20 friends from one class','500 teenagers from one private school'],'Grande y variada, parecida al grupo completo.'],
['muestra',3,'A survey inside a gym finds that 90% of people exercise every day. Why is this weak evidence that 90% of the city exercises daily?',['People in a gym are not like the whole city, so the sample is not representative','Because 90% is too high to be true','Because surveys are never reliable'],'Preguntaste justo donde va la gente que hace ejercicio. Esa muestra no se parece a la ciudad.'],
['verbos',1,'“State” asks you to…',['give a short, direct answer without explaining','give both sides and a conclusion','explain every step in detail'],'State: la respuesta directa, sin el porqué.'],
['verbos',1,'Which command term needs both sides and a conclusion with a reason?',['Discuss','Describe','State'],'Discuss: un lado, el otro y tu decisión con un because.'],
['verbos',2,'“Explain…” [3 marks]. What does the examiner expect?',['A chain of three linked ideas, using because or so','Three definitions','One precise word'],'Explain pide causas conectadas. Tres puntos, tres ideas.'],
['verbos',3,'“Suggest why…” [2 marks]. Which plan earns both marks?',['Give a possible reason and say why it matters','Copy the question and add a definition','List every fact you remember'],'Suggest: una razón posible y por qué importa. Dos puntos, dos partes.'],
['estomago',1,'Which stomach cells make the acid?',['Parietal cells','Chief cells','Goblet cells'],'Parietal cells hacen el ácido. Chief cells, la pepsina.'],
['estomago',2,'What protects the stomach lining from its own acid?',['A layer of mucus','A layer of pepsin','A layer of muscle'],'Mucus: la capa que evita que el ácido dañe la pared.'],
['estomago',3,'A drug blocks the chief cells. What is affected first?',['Protein digestion, because less pepsin is made','Protection of the lining, because less mucus is made','Acid production'],'Chief cells hacen pepsina, la enzima que digiere proteína.'],
['digest',1,'Taking food into the mouth is…',['ingestion','egestion','absorption'],'Ingestion: entra. Egestion: sale lo que no se digirió.'],
['digest',2,'Nutrients pass through the villi into the blood. This is…',['absorption','digestion','ingestion'],'Absorption: lo ya digerido pasa a la sangre.'],
['digest',3,'Which order is correct?',['ingestion, digestion, absorption, egestion','digestion, ingestion, egestion, absorption','ingestion, absorption, digestion, egestion'],'Entra, se rompe, pasa a la sangre y sale lo que sobró.'],
['auxin',1,'Growing towards the light is called…',['phototropism','photosynthesis','osmosis'],'Phototropism: photo es luz, tropism es crecer en respuesta a algo. El tallo crece hacia la luz.'],
['auxin',2,'Light comes from the left. Which side of the shoot grows more?',['The right side, which is in the shade','The left side, which gets the light','Both sides grow the same'],'El auxin se acumula en el lado con sombra y ese lado crece más.'],
['auxin',3,'Which explanation of the bend is complete and in order?',['Auxin builds up on the shaded side, those cells elongate more, so the shoot bends towards the light','Light pulls the shoot, so the auxin disappears','Auxin builds up on the sunny side and those cells shrink'],'Tres pasos: auxin en la sombra, esas células se alargan, el tallo se dobla hacia la luz.'],
['unidades',1,'How many µm are there in 1 mm?',1000,'1 mm = 1000 µm.'],
['unidades',2,'A cell is 0.05 mm long. How many µm is that?',50,'De mm a µm se multiplica por 1000: 0.05 × 1000 = 50.'],
['unidades',3,'A cell is 80 µm wide. How many of these cells fit side by side in 2 mm?',25,'2 mm son 2000 µm. 2000 ÷ 80 = 25.'],
['osmosis',1,'Osmosis is the movement of…',['water','salt','protein'],'Solo el agua cruza la membrana en la osmosis.'],
['osmosis',2,'A cell is placed in very salty water. What happens?',['Water leaves the cell and it shrinks','Water enters the cell and it swells','Salt leaves the cell'],'Afuera hay más soluto, así que el agua sale hacia allá.'],
['osmosis',3,'A potato strip gains mass in solution A. What does that tell you?',['Solution A is more dilute than the potato cells, so water moved in','Solution A is more concentrated than the potato cells','The membrane let the sugar in'],'Ganó masa porque entró agua: la solución tenía más agua que las células.'],
['predict',1,'A pattern goes 4, 7, 10, 13. What comes next?',16,'Sube 3 cada vez: 13 + 3.'],
['predict',2,'A pattern goes 2, 6, 12, 20. What comes next?',30,'Las diferencias son 4, 6, 8. Sigue 10: 20 + 10.'],
['predict',3,'A pattern goes 1, 4, 9, 16. What is the 7th term?',49,'Son n × n. El séptimo es 7 × 7.'],
['lineal',1,'A pattern has 5, 8, 11, 14 lights. Which rule gives Figure n?',['3n + 2','n + 3','5n'],'Sube de a 3, así que 3n. La figura 1 tiene 5: falta + 2.'],
['lineal',2,'A pattern has 7, 12, 17, 22 lights. Which rule gives Figure n?',['5n + 2','7n','5n + 7'],'Sube de a 5: 5n. Para la figura 1, 5 + 2 = 7.'],
['lineal',3,'A pattern has 20, 17, 14, 11 lights. Which rule gives Figure n?',['23 − 3n','20 − 3n','3n + 17'],'Baja de a 3: −3n. Con n = 1 tiene que dar 20, así que 23 − 3.'],
['verify',1,'To verify a rule you…',['test it with a figure you did not use and compare with the real figure','explain why it works using the shape','write it with the letter n'],'Verify es probar y comparar.'],
['verify',2,'The rule is L = 4n + 1. Figure 5 really has 21 lights. Is the rule verified for Figure 5?',['Yes: 4 × 5 + 1 = 21, and it matches the figure','No: it should give 25','We cannot know without Figure 6'],'La regla da 21 y la figura tiene 21.'],
['verify',3,'The rule T = 3n + 2 works for Figures 1 and 2. Figure 3 really has 12 lights. What do you conclude?',['The rule fails for Figure 3, so it is not the general rule','The rule is fine: two figures are enough','Figure 3 must be drawn wrong'],'3 × 3 + 2 = 11, y la figura tiene 12. Un caso que falla tumba la regla.'],
['justify',1,'To justify a rule you…',['explain why it works using how the figure is built','test it with one more number','predict the next figure'],'Justify responde por qué funciona, con la estructura.'],
['justify',2,'Which answer justifies the rule 2n + 1?',['Figure n has n pairs of lights, which is 2n, plus 1 light that is always there','For n = 3, 2 × 3 + 1 = 7, which is correct','The pattern goes 3, 5, 7'],'«n pairs plus 1» habla de cómo está hecha la figura. Probar n = 3 solo verifica, y «3, 5, 7» solo describe.'],
['justify',3,'Each figure is a square of n by n tiles plus 2 extra tiles. Which justification earns full marks for T = n² + 2?',['The square has n rows of n tiles, which is n², and 2 extra tiles are always added','n² + 2 gives 3, 6, 11, which matches the figures','The numbers grow faster each time'],'Partes de la figura, cuánto vale cada una con n, y la regla al final.'],
['nolineal',1,'A pattern goes 3, 6, 9, 12. Is it linear?',['Yes: the difference is always 3','No: it grows too fast','Only for even figures'],'Diferencia constante: lineal.'],
['nolineal',2,'A pattern goes 2, 5, 10, 17. Is it linear?',['No: the differences are 3, 5, 7','Yes: it always goes up','Yes: it starts at 2'],'La diferencia cambia, así que no es lineal.'],
['nolineal',3,'Which pattern is not linear?',['1, 3, 6, 10','10, 8, 6, 4','5, 5.5, 6, 6.5'],'1, 3, 6, 10 sube 2, 3, 4. Las otras dos cambian siempre lo mismo, aunque una baje.'],
['atras',1,'L = 2n + 1. Which figure has 21 lights?',10,'2n + 1 = 21, entonces 2n = 20 y n = 10.'],
['atras',2,'L = 3n + 4. Which figure has 64 lights?',20,'3n = 60, entonces n = 20.'],
['atras',3,'L = 5n − 3. Can a figure have exactly 100 lights?',['No: 5n would be 103, and n would not be a whole number','Yes: Figure 20','Yes: Figure 21'],'5n = 103 no da un número entero. Ninguna figura tiene 100.'],
['cuadrat',1,'A figure has n rows with n lights in each row. How many lights in total?',['n × n','2n','n + n'],'Filas por luces en cada fila.'],
['cuadrat',2,'Figure n has n rows with n + 2 lights in each row. How many lights are in Figure 10?',120,'10 filas de 12: 10 × 12.'],
['cuadrat',3,'A pattern has 3, 8, 15, 24 lights. Figure n is a rectangle with n rows. How many lights are in each row?',['n + 2','n + 1','2n'],'1 × 3, 2 × 4, 3 × 5, 4 × 6: cada fila tiene n + 2.'],
['foto',1,'Which two substances does a plant need for photosynthesis?',['Carbon dioxide and water','Oxygen and glucose','Oxygen and water'],'Entran carbon dioxide y water. Salen glucose y oxygen.'],
['foto',2,'Where in the cell does photosynthesis happen?',['Chloroplasts','Mitochondria','The nucleus'],'En los chloroplasts está la chlorophyll, que absorbe la luz.'],
['foto',3,'A plant is kept in the dark for 48 hours and its leaves are tested for starch. What result do you expect, and why?',['No starch: it used its store and could not make more','Lots of starch: it was resting','Lots of starch: the dark protects the chlorophyll'],'Sin luz no fabrica glucose nueva, y la reserva de starch se gasta.'],
['limite',1,'Which of these can limit the rate of photosynthesis?',['Light intensity','The colour of the pot','The name of the species'],'Light intensity, carbon dioxide y temperature son los tres clásicos.'],
['limite',2,'Light keeps increasing but the rate of photosynthesis stays flat. What does this mean?',['Something else, like carbon dioxide, is now the limiting factor','The plant has died','Light is the limiting factor'],'Si más luz ya no ayuda, lo que falta es otra cosa.'],
['limite',3,'At high light, adding carbon dioxide raises the rate from 20 to 32 units. What was limiting the rate before?',['Carbon dioxide','Light intensity','Oxygen'],'Subió al agregar carbon dioxide, así que eso era lo que faltaba.'],
['borde',1,'One table seats 6 people. Each extra table joined adds 4 seats. How many seats do 2 joined tables have?',10,'6 + 4 = 10.'],
['borde',2,'Joined tables seat 6, 10, 14 people. Which rule gives the seats for n tables?',['4n + 2','6n','4n + 6'],'Sube de a 4 y siempre hay 2 en las puntas.'],
['borde',3,'A square pool has a border of 1-metre tiles. Pools of side 1, 2, 3 need 8, 12, 16 tiles. How many tiles does a pool of side 10 need?',44,'La regla es 4n + 4: 4 × 10 + 4 = 44.'],
['escribir',1,'Which of these is a general rule?',['S = 4n + 2','It goes up by 4','Figure 5 has 22'],'Una regla general usa n y sirve para cualquier figura.'],
['escribir',2,'A pattern has 1 + 3, 4 + 3, 9 + 3 dots. Which rule gives Figure n?',['n² + 3','3n + 1','n + 3'],'1, 4, 9 son n². Siempre se suman 3.'],
['escribir',3,'A pattern has 2, 8, 18, 32 dots. Which rule gives Figure n?',['2n²','6n − 4','n² + 1'],'Divide entre 2: 1, 4, 9, 16. Son n², así que 2n².'],
['diseno',1,'The variable you change on purpose is the…',['independent variable','dependent variable','control variable'],'Independent: la que tú cambias. Dependent: la que mides.'],
['diseno',2,'You test how temperature affects plant growth. What is the dependent variable?',['The growth of the plants','The temperature','The type of soil'],'Es lo que mides al final.'],
['diseno',3,'Why repeat each measurement three times and calculate the mean?',['To spot anomalies and make the results more reliable','To make the experiment take longer','To change the independent variable'],'Repetir deja ver un dato raro y el promedio es más confiable.'],
['cambio',1,'A potato strip goes from 2.0 g to 2.5 g. What is the change in mass, in grams?',0.5,'2.5 − 2.0 = 0.5 g.'],
['cambio',2,'A strip goes from 2.0 g to 2.5 g. What is the percentage change?',25,'0.5 ÷ 2.0 × 100 = 25%.'],
['cambio',3,'A strip goes from 5.0 g to 4.0 g. Write the percentage change, with its sign.',-20,'(4.0 − 5.0) ÷ 5.0 × 100 = −20%. El signo dice que perdió masa.'],
['adn',1,'In DNA, adenine (A) pairs with…',['thymine (T)','guanine (G)','cytosine (C)'],'A con T, C con G.'],
['adn',2,'One strand of DNA reads A T G C. What is the matching strand?',['T A C G','A T G C','G C A T'],'Cada base con su pareja: A-T, T-A, G-C, C-G.'],
['adn',3,'A mutation changes one base in a gene, but the protein stays the same. How is that possible?',['Different codes of three bases can give the same amino acid','The protein repaired the DNA','Bases do not carry information'],'Varios codones dan el mismo aminoácido, así que a veces el cambio no se nota.'],
['herencia',1,'B is dominant and b is recessive. Which genotype shows the recessive trait?',['bb','Bb','BB'],'El recesivo solo se ve cuando están los dos: bb.'],
['herencia',2,'Two parents are Bb. What percentage of their children is expected to be bb?',25,'1 de 4 casillas: 25%.'],
['herencia',3,'One parent is Bb and the other is bb. What percentage of their children is expected to show the dominant trait?',50,'2 de 4 casillas son Bb: 50%.'],
['fuente',1,'In a source, the “purpose” is…',['why it was made','who made it and when','how long it is'],'Purpose es para qué se hizo. Origin es quién, cuándo y dónde.'],
['fuente',2,'A bottled-water company publishes a report saying tap water is unsafe. What is the main limitation?',['The company earns money if people believe it','The report is about water','The report has numbers'],'El que escribe gana algo: eso puede sesgar lo que dice.'],
['fuente',3,'Which sentence evaluates a source instead of describing it?',['Because it is based on only 30 interviews in one area, it may not represent the city','It was published in 2018 and has four pages','It has a blue cover and a clear title'],'Evaluar es decir qué tanto sirve y por qué. El color no importa.'],
['plan',1,'“Evaluate the plan” asks you to…',['weigh strengths and limitations and give a judgement','describe what the plan says','write a different plan'],'Evaluate: fortalezas, limitaciones y tu juicio.'],
['plan',2,'Which is a strength of a plan, with a reason?',['It sets a daily limit, so progress can be measured','It is a very good plan','It was printed in colour'],'Una fortaleza sin razón no da puntos completos.'],
['plan',3,'A plan raises the price of water for everyone equally. Which limitation is best explained?',['Poor families spend a bigger share of their income, so it affects them more','It is unfair','People do not like paying'],'Dice a quién afecta y por qué. Eso es explicar.'],
['proceso',1,'A question is worth 3 marks and you write only the correct answer. What can happen?',['You may lose marks for not showing your working','You always get full marks','You get extra marks for being fast'],'El procedimiento también da puntos.'],
['proceso',2,'You cannot finish a 4-mark problem. What is the best move?',['Write the steps you do know and keep the working visible','Leave it blank and hope','Write only a guess'],'En blanco siempre es cero. Un paso bien escrito puede dar puntos.'],
['proceso',3,'Find the mistake. Line 1: 3n + 4 = 19. Line 2: 3n = 23. Line 3: n = 7.67.',['Line 2: you subtract 4, so 3n = 15','Line 1: it should be 4n + 3','There is no mistake'],'Para quitar el + 4 se resta: 3n = 15 y n = 5.'],
['pasos',1,'A taxi costs 5 dollars plus 2 dollars per km. What does a 10 km ride cost, in dollars?',25,'2 × 10 + 5 = 25.'],
['pasos',2,'A taxi costs 5 dollars plus 2 dollars per km. You paid 33 dollars. How many km was the ride?',14,'33 − 5 = 28, y 28 ÷ 2 = 14.'],
['pasos',3,'A 240 km trip has 3 equal parts at 80 km/h, 40 km/h and 80 km/h. How many hours does it take?',4,'Cada parte mide 80 km: 1 h + 2 h + 1 h = 4 h.']
];

const KEY='juli-base-v1';
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const fresh=()=>({c:{},xp:0,days:[],rounds:0,seed:{},r:null,mute:0,h:[]});
const load=()=>{try{const p=JSON.parse(localStorage.getItem(KEY));if(p&&p.c&&Array.isArray(p.days)){p.h??=[];return p}}catch{}return fresh()};
const store=p=>{try{localStorage.setItem(KEY,JSON.stringify(p))}catch{}};
const cc=(p,k)=>p.c[k]??={lv:1,run:0,ok:0,no:0,last:'',due:0,seen:[]};
/* Anota un acierto o un fallo. Dos aciertos seguidos suben el nivel; un fallo lo baja y deja el tema pendiente. Devuelve true si subió. */
const note=(p,k,ok,i)=>{const e=cc(p,k);e.last=today();if(i!==undefined)e.seen.push(i);if(ok){e.ok++;e.run++;e.due=0;if(e.run>=2&&e.lv<3){e.lv++;e.run=0;return true}}else{e.no++;e.run=0;e.due=1;e.lv=Math.max(1,e.lv-1)}return false};
const day=(p,d)=>{if(d&&!p.days.includes(d)){p.days.push(d);p.days.sort();p.days=p.days.slice(-60)}};
/* Un tema entra a las rondas cuando ya lo vio en su capítulo. */
const open=p=>Object.keys(C).filter(k=>!C[k][2]||p.h.includes(String(C[k][2])));
const pick=(p,k)=>{const e=cc(p,k);let pool=B.map((q,i)=>[q,i]).filter(([q])=>q[0]===k),un=pool.filter(([,i])=>!e.seen.includes(i));if(!un.length){e.seen=[];un=pool}
  un.sort((a,b)=>Math.abs(a[0][1]-e.lv)-Math.abs(b[0][1]-e.lv)||Math.random()-.5);return un[0][1]};
return {C,B,KEY,today,load,store,cc,note,day,open,pick};
})();
