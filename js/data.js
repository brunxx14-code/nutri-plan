/* Fuentes científicas en las que se basan los cálculos, los alimentos y los
   informes de la app. Se muestran como enlaces pequeños junto a cada
   explicación ("📚 Mifflin 1990") para que cualquiera pueda comprobarlas. */
const SOURCES = {
  mifflin: { label: "Mifflin 1990", title: "Mifflin MD, St Jeor ST et al. A new predictive equation for resting energy expenditure in healthy individuals. Am J Clin Nutr, 1990.", url: "https://doi.org/10.1093/ajcn/51.2.241" },
  frankenfield: { label: "Frankenfield 2005", title: "Frankenfield D et al. Comparison of predictive equations for resting metabolic rate in healthy nonobese and obese adults: a systematic review. J Am Diet Assoc, 2005.", url: "https://doi.org/10.1016/j.jada.2005.02.005" },
  fao: { label: "FAO/OMS 2004", title: "FAO/OMS/UNU. Human energy requirements. Informe de la consulta conjunta de expertos, 2004.", url: "https://www.fao.org/4/y5686e/y5686e00.htm" },
  compendium: { label: "Compendio de actividades 2024", title: "Herrmann SD et al. 2024 Adult Compendium of Physical Activities. J Sport Health Sci, 2024.", url: "https://doi.org/10.1016/j.jshs.2023.10.010" },
  jager: { label: "ISSN 2017", title: "Jäger R et al. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr, 2017.", url: "https://doi.org/10.1186/s12970-017-0177-8" },
  morton: { label: "Morton 2018", title: "Morton RW et al. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength. Br J Sports Med, 2018.", url: "https://doi.org/10.1136/bjsports-2017-097608" },
  helms: { label: "Helms 2014", title: "Helms ER, Aragon AA, Fitschen PJ. Evidence-based recommendations for natural bodybuilding contest preparation: nutrition and supplementation. J Int Soc Sports Nutr, 2014.", url: "https://doi.org/10.1186/1550-2783-11-20" },
  garthe: { label: "Garthe 2011", title: "Garthe I et al. Effect of two different weight-loss rates on body composition and strength and power-related performance in elite athletes. Int J Sport Nutr Exerc Metab, 2011.", url: "https://doi.org/10.1123/ijsnem.21.2.97" },
  leidy: { label: "Leidy 2015", title: "Leidy HJ et al. The role of protein in weight loss and maintenance. Am J Clin Nutr, 2015.", url: "https://doi.org/10.3945/ajcn.114.084038" },
  iraki: { label: "Iraki 2019", title: "Iraki J et al. Nutrition recommendations for bodybuilders in the off-season: a narrative review. Sports, 2019.", url: "https://doi.org/10.3390/sports7070154" },
  slater: { label: "Slater 2019", title: "Slater GJ et al. Is an energy surplus required to maximize skeletal muscle hypertrophy associated with resistance training? Front Nutr, 2019.", url: "https://doi.org/10.3389/fnut.2019.00131" },
  schoenfeld_aragon: { label: "Schoenfeld & Aragon 2018", title: "Schoenfeld BJ, Aragon AA. How much protein can the body use in a single meal for muscle-building? J Int Soc Sports Nutr, 2018.", url: "https://doi.org/10.1186/s12970-018-0215-1" },
  hall: { label: "Hall 2011", title: "Hall KD et al. Quantification of the effect of energy imbalance on bodyweight. Lancet, 2011.", url: "https://doi.org/10.1016/S0140-6736(11)60812-X" },
  efsa_fat: { label: "EFSA grasas 2010", title: "EFSA. Scientific Opinion on Dietary Reference Values for fats. EFSA Journal, 2010.", url: "https://doi.org/10.2903/j.efsa.2010.1461" },
  efsa_carbs: { label: "EFSA carbohidratos y fibra 2010", title: "EFSA. Scientific Opinion on Dietary Reference Values for carbohydrates and dietary fibre. EFSA Journal, 2010.", url: "https://doi.org/10.2903/j.efsa.2010.1462" },
  efsa_calcium: { label: "EFSA calcio 2015", title: "EFSA. Scientific Opinion on Dietary Reference Values for calcium. EFSA Journal, 2015.", url: "https://doi.org/10.2903/j.efsa.2015.4101" },
  acsm: { label: "ACSM 2016", title: "Thomas DT, Erdman KA, Burke LM. Nutrition and Athletic Performance. Posicionamiento conjunto ACSM / Academy of Nutrition and Dietetics / Dietitians of Canada. Med Sci Sports Exerc, 2016.", url: "https://doi.org/10.1249/MSS.0000000000000852" },
  who: { label: "OMS dieta sana", title: "Organización Mundial de la Salud. Alimentación sana (nota descriptiva).", url: "https://www.who.int/es/news-room/fact-sheets/detail/healthy-diet" },
  who_sugars: { label: "OMS azúcares 2015", title: "OMS. Guideline: sugars intake for adults and children, 2015.", url: "https://www.who.int/publications/i/item/9789241549028" },
  reynolds: { label: "Reynolds 2019", title: "Reynolds A et al. Carbohydrate quality and human health: a series of systematic reviews and meta-analyses. Lancet, 2019.", url: "https://doi.org/10.1016/S0140-6736(18)31809-9" },
  predimed: { label: "PREDIMED 2018", title: "Estruch R et al. Primary prevention of cardiovascular disease with a Mediterranean diet supplemented with extra-virgin olive oil or nuts. N Engl J Med, 2018.", url: "https://doi.org/10.1056/NEJMoa1800389" },
  kerksick: { label: "ISSN timing 2017", title: "Kerksick CM et al. International Society of Sports Nutrition position stand: nutrient timing. J Int Soc Sports Nutr, 2017.", url: "https://doi.org/10.1186/s12970-017-0189-4" },
  schoenfeld_timing: { label: "Schoenfeld 2013", title: "Schoenfeld BJ, Aragon AA, Krieger JW. The effect of protein timing on muscle strength and hypertrophy: a meta-analysis. J Int Soc Sports Nutr, 2013.", url: "https://doi.org/10.1186/1550-2783-10-53" },
  robinson: { label: "Robinson 2014", title: "Robinson E et al. A systematic review and meta-analysis examining the effect of eating rate on energy intake and hunger. Am J Clin Nutr, 2014.", url: "https://doi.org/10.3945/ajcn.113.081745" },
  spiegel: { label: "Spiegel 2004", title: "Spiegel K et al. Sleep curtailment in healthy young men is associated with decreased leptin levels, elevated ghrelin levels, and increased hunger and appetite. Ann Intern Med, 2004.", url: "https://doi.org/10.7326/0003-4819-141-11-200412070-00008" },
  nedeltcheva: { label: "Nedeltcheva 2010", title: "Nedeltcheva AV et al. Insufficient sleep undermines dietary efforts to reduce adiposity. Ann Intern Med, 2010.", url: "https://doi.org/10.7326/0003-4819-153-7-201010050-00006" },
  westenhoefer: { label: "Westenhoefer 1999", title: "Westenhoefer J, Stunkard AJ, Pudel V. Validation of the flexible and rigid control dimensions of dietary restraint. Int J Eat Disord, 1999.", url: "https://pubmed.ncbi.nlm.nih.gov/10349584/" },
  ducrot: { label: "Ducrot 2017", title: "Ducrot P et al. Meal planning is associated with food variety, diet quality and body weight status in a large sample of French adults. Int J Behav Nutr Phys Act, 2017.", url: "https://doi.org/10.1186/s12966-017-0461-7" },
  dansinger: { label: "Dansinger 2005", title: "Dansinger ML et al. Comparison of the Atkins, Ornish, Weight Watchers, and Zone diets for weight loss and heart disease risk reduction. JAMA, 2005.", url: "https://doi.org/10.1001/jama.293.1.43" },
  lally: { label: "Lally 2010", title: "Lally P et al. How are habits formed: modelling habit formation in the real world. Eur J Soc Psychol, 2010.", url: "https://doi.org/10.1002/ejsp.674" },
  eu_allergens: { label: "Reglamento UE 1169/2011", title: "Reglamento (UE) 1169/2011 sobre la información alimentaria facilitada al consumidor, anexo II: sustancias que causan alergias o intolerancias.", url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32011R1169" },
  eu_gluten: { label: "Reglamento UE 828/2014", title: "Reglamento de Ejecución (UE) 828/2014 sobre la información a los consumidores de la ausencia o presencia reducida de gluten en los alimentos.", url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32014R0828" },
  efsa_lactose: { label: "EFSA lactosa 2010", title: "EFSA. Scientific Opinion on lactose thresholds in lactose intolerance and galactosaemia. EFSA Journal, 2010.", url: "https://doi.org/10.2903/j.efsa.2010.1777" },
  mariotti: { label: "Mariotti 2019", title: "Mariotti F, Gardner CD. Dietary protein and amino acids in vegetarian diets: a review. Nutrients, 2019.", url: "https://doi.org/10.3390/nu11112661" },
  hevia: { label: "Hevia-Larraín 2021", title: "Hevia-Larraín V et al. High-protein plant-based diet versus a protein-matched omnivorous diet to support resistance training adaptations. Sports Med, 2021.", url: "https://doi.org/10.1007/s40279-021-01434-9" },
  usda: { label: "USDA FoodData Central", title: "Departamento de Agricultura de EE. UU. FoodData Central: composición de alimentos.", url: "https://fdc.nal.usda.gov/" },
};

/* Deportes con su equivalente metabólico (MET), usado para calcular una media
   de calorías quemadas: kcal/min = MET × 3.5 × peso(kg) / 200. */
/* Categorías del buscador de deportes, en el orden en que se muestran. */
const SPORT_CATEGORIES = {
  resistencia: "Correr, caminar y bici",
  gimnasio: "Gimnasio y fitness",
  equipo: "Deportes de equipo",
  raqueta: "Raqueta",
  combate: "Combate y artes marciales",
  agua: "Agua",
  montana: "Montaña y nieve",
  baile: "Baile",
  cuerpo: "Cuerpo y mente",
  otros: "Otros",
};

/* MET de cada deporte sacados del Compendio de Actividades Físicas para
   adultos (Herrmann 2024 / Ainsworth 2011). Al lado de cada uno va la
   actividad del Compendio que usamos; cuando hay varias intensidades
   elegimos la "general" o la de un practicante aficionado.
   aka = otras formas de buscarlo. Las claves antiguas (running, tenis,
   yoga, hiit...) se mantienen para que los perfiles guardados sigan valiendo. */
const SPORTS = {
  // Correr, caminar y bici
  running:     { label: "Correr / running", met: 9.8, cat: "resistencia", emoji: "🏃", aka: "correr footing jogging carrera" }, // running, 6 mph (10 min/mile)
  trail:       { label: "Trail / correr por montaña", met: 9.0, cat: "resistencia", emoji: "⛰️", aka: "trail running cross" }, // running, cross country
  caminar:     { label: "Caminar a paso ligero", met: 3.8, cat: "resistencia", emoji: "🚶", aka: "andar paseo marcha nordic" }, // walking, 3.0 mph
  ciclismo:    { label: "Ciclismo", met: 7.5, cat: "resistencia", emoji: "🚴", aka: "bici bicicleta carretera" }, // bicycling, general
  mtb:         { label: "Bici de montaña (MTB)", met: 8.5, cat: "resistencia", emoji: "🚵", aka: "mountain bike btt" }, // bicycling, mountain, general
  spinning:    { label: "Spinning / ciclo indoor", met: 8.5, cat: "resistencia", emoji: "🚲", aka: "bici estatica cycling" }, // bicycling, stationary, 101-160 W, vigorous
  eliptica:    { label: "Elíptica", met: 5.0, cat: "resistencia", emoji: "🏃", aka: "eliptica" }, // elliptical trainer, moderate effort
  remo_maquina:{ label: "Remo en máquina", met: 7.0, cat: "resistencia", emoji: "🚣", aka: "remoergometro rowing" }, // rowing, stationary, 100 W, moderate
  comba:       { label: "Saltar a la comba", met: 11.8, cat: "resistencia", emoji: "🪢", aka: "cuerda comba jump rope" }, // rope jumping, moderate
  patinaje:    { label: "Patinaje en línea", met: 7.5, cat: "resistencia", emoji: "🛼", aka: "patines rollers" }, // roller blading (in-line skating), general
  atletismo:   { label: "Atletismo (pista)", met: 10.0, cat: "resistencia", emoji: "🏃", aka: "velocidad saltos lanzamientos" }, // track and field (e.g., high jump, sprints)

  // Gimnasio y fitness
  pesas:       { label: "Musculación / pesas", met: 5.0, cat: "gimnasio", emoji: "🏋️", aka: "gym gimnasio fuerza hipertrofia" }, // resistance training, multiple exercises, 8-15 reps
  crossfit:    { label: "Crossfit", met: 8.0, cat: "gimnasio", emoji: "🏋️", aka: "cross training wod" }, // circuit training, vigorous effort
  hiit:        { label: "HIIT / circuitos", met: 8.0, cat: "gimnasio", emoji: "🔥", aka: "intervalos tabata funcional crossfit" }, // circuit training, vigorous effort
  calistenia:  { label: "Calistenia", met: 3.8, cat: "gimnasio", emoji: "🤸", aka: "street workout dominadas flexiones peso corporal" }, // calisthenics, moderate effort
  halterofilia:{ label: "Halterofilia / powerlifting", met: 6.0, cat: "gimnasio", emoji: "🏋️", aka: "powerlifting olimpico fuerza" }, // weight lifting, powerlifting or bodybuilding, vigorous
  aerobic:     { label: "Aeróbic / step / zumba", met: 7.3, cat: "gimnasio", emoji: "💃", aka: "zumba step clases dirigidas body" }, // aerobic, general
  bodypump:    { label: "Body pump / clases con pesas", met: 5.0, cat: "gimnasio", emoji: "🏋️", aka: "clases dirigidas pump" }, // resistance training, multiple exercises

  // Deportes de equipo
  futbol:      { label: "Fútbol / fútbol sala", met: 7.0, cat: "equipo", emoji: "⚽", aka: "futbol sala futsal soccer" }, // soccer, casual, general
  baloncesto:  { label: "Baloncesto", met: 6.5, cat: "equipo", emoji: "🏀", aka: "basket basquet" }, // basketball, general
  voleibol:    { label: "Voleibol", met: 4.0, cat: "equipo", emoji: "🏐", aka: "volley voley balonvolea" }, // volleyball, competitive, in gymnasium
  voley_playa: { label: "Vóley playa", met: 8.0, cat: "equipo", emoji: "🏐", aka: "volley voley playa beach" }, // volleyball, beach, in sand
  balonmano:   { label: "Balonmano", met: 12.0, cat: "equipo", emoji: "🤾", aka: "handball" }, // handball, general
  rugby:       { label: "Rugby", met: 8.3, cat: "equipo", emoji: "🏉", aka: "rugby" }, // rugby, union, team, competitive
  hockey:      { label: "Hockey (hierba / patines)", met: 7.8, cat: "equipo", emoji: "🏑", aka: "hockey hierba patines sala" }, // field hockey
  hockey_hielo:{ label: "Hockey sobre hielo", met: 8.0, cat: "equipo", emoji: "🏒", aka: "hockey hielo" }, // ice hockey, general
  waterpolo:   { label: "Waterpolo", met: 10.0, cat: "equipo", emoji: "🤽", aka: "water polo" }, // water polo
  beisbol:     { label: "Béisbol / sóftbol", met: 5.0, cat: "equipo", emoji: "⚾", aka: "beisbol softbol baseball" }, // softball or baseball, fast or slow pitch, general
  futbol_americano: { label: "Fútbol americano", met: 8.0, cat: "equipo", emoji: "🏈", aka: "football americano flag" }, // football, touch, flag, general
  ultimate:    { label: "Ultimate frisbee", met: 8.0, cat: "equipo", emoji: "🥏", aka: "frisbee disco" }, // frisbee, ultimate

  // Raqueta
  tenis:       { label: "Tenis", met: 7.3, cat: "raqueta", emoji: "🎾", aka: "tennis" }, // tennis, general
  padel:       { label: "Pádel", met: 6.0, cat: "raqueta", emoji: "🎾", aka: "padel paddle" }, // tennis, doubles (el pádel se juega siempre por parejas)
  badminton:   { label: "Bádminton", met: 5.5, cat: "raqueta", emoji: "🏸", aka: "badminton" }, // badminton, social singles and doubles, general
  squash:      { label: "Squash", met: 7.3, cat: "raqueta", emoji: "🎾", aka: "squash" }, // squash, general
  ping_pong:   { label: "Ping pong / tenis de mesa", met: 4.0, cat: "raqueta", emoji: "🏓", aka: "ping pong tenis de mesa" }, // table tennis, ping pong
  frontenis:   { label: "Frontón / frontenis", met: 7.0, cat: "raqueta", emoji: "🎾", aka: "fronton pelota vasca racquetball" }, // racquetball, general

  // Combate y artes marciales
  boxeo:       { label: "Boxeo", met: 7.8, cat: "combate", emoji: "🥊", aka: "boxing saco" }, // boxing, sparring
  kickboxing:  { label: "Kickboxing / muay thai", met: 10.3, cat: "combate", emoji: "🥊", aka: "muay thai k1 kick artes marciales" }, // martial arts, moderate pace (kick boxing, Muay Thai)
  karate:      { label: "Karate / taekwondo", met: 10.3, cat: "combate", emoji: "🥋", aka: "karate taekwondo kung fu artes marciales" }, // martial arts, moderate pace (karate, tae kwan do)
  judo:        { label: "Judo / jiu-jitsu", met: 10.3, cat: "combate", emoji: "🥋", aka: "judo jiu jitsu bjj grappling artes marciales" }, // martial arts, moderate pace (judo, jujitsu)
  mma:         { label: "MMA / artes marciales mixtas", met: 10.3, cat: "combate", emoji: "🥊", aka: "mma artes marciales mixtas" }, // martial arts, moderate pace
  lucha:       { label: "Lucha", met: 6.0, cat: "combate", emoji: "🤼", aka: "lucha libre grecorromana wrestling" }, // wrestling (one match = 5 minutes)
  esgrima:     { label: "Esgrima", met: 6.0, cat: "combate", emoji: "🤺", aka: "esgrima fencing" }, // fencing
  defensa:     { label: "Defensa personal / krav maga", met: 5.3, cat: "combate", emoji: "🥋", aka: "krav maga defensa personal artes marciales" }, // martial arts, slower pace, novice

  // Agua
  natacion:    { label: "Natación", met: 8.0, cat: "agua", emoji: "🏊", aka: "nadar piscina largos" }, // swimming laps, freestyle, fast, light-moderate effort
  aguas_abiertas: { label: "Natación en aguas abiertas", met: 6.0, cat: "agua", emoji: "🌊", aka: "mar lago" }, // swimming, lake, ocean, river
  aquagym:     { label: "Aquagym", met: 5.3, cat: "agua", emoji: "💦", aka: "aquafitness aerobic agua" }, // water aerobics, water calisthenics
  surf:        { label: "Surf / bodyboard", met: 3.0, cat: "agua", emoji: "🏄", aka: "surf bodyboard" }, // surfing, body or board, general
  paddle_surf: { label: "Paddle surf (SUP)", met: 6.0, cat: "agua", emoji: "🏄", aka: "sup paddleboard tabla" }, // paddle boarding, standing
  remo:        { label: "Remo / piragüismo / kayak", met: 5.8, cat: "agua", emoji: "🚣", aka: "piragua canoa kayak remo" }, // canoeing, rowing, kayaking, 4.0-5.9 mph, moderate
  vela:        { label: "Vela / windsurf / kitesurf", met: 3.0, cat: "agua", emoji: "⛵", aka: "windsurf kitesurf kite navegar" }, // sailing, windsurfing, general
  buceo:       { label: "Buceo / snorkel", met: 7.0, cat: "agua", emoji: "🤿", aka: "submarinismo snorkel" }, // skindiving, scuba diving, general

  // Montaña y nieve
  senderismo:  { label: "Senderismo", met: 6.0, cat: "montana", emoji: "🥾", aka: "montaña trekking excursion" }, // hiking, cross country
  escalada:    { label: "Escalada / búlder", met: 5.8, cat: "montana", emoji: "🧗", aka: "boulder bulder rocodromo climbing" }, // climbing, rock, ascending or traversing, low-moderate
  alpinismo:   { label: "Alpinismo / montañismo", met: 8.0, cat: "montana", emoji: "🏔️", aka: "montañismo ferrata" }, // climbing hills with 21-42 lb load
  esqui:       { label: "Esquí alpino", met: 5.3, cat: "montana", emoji: "⛷️", aka: "esqui pista ski" }, // skiing, downhill, light to moderate effort, general
  snowboard:   { label: "Snowboard", met: 5.3, cat: "montana", emoji: "🏂", aka: "snow tabla" }, // snowboarding, light effort, general
  esqui_fondo: { label: "Esquí de fondo / travesía", met: 9.0, cat: "montana", emoji: "⛷️", aka: "esqui nordico skimo travesia" }, // skiing, cross country, moderate effort
  raquetas:    { label: "Raquetas de nieve", met: 5.3, cat: "montana", emoji: "❄️", aka: "snowshoe" }, // snow shoeing, moderate effort
  patinaje_hielo: { label: "Patinaje sobre hielo", met: 7.0, cat: "montana", emoji: "⛸️", aka: "hielo skating" }, // ice skating, general

  // Baile
  baile_latino:{ label: "Salsa / bachata / baile latino", met: 4.5, cat: "baile", emoji: "💃", aka: "salsa bachata merengue kizomba latino" }, // ethnic or cultural dancing (salsa, merengue...)
  flamenco:    { label: "Flamenco / sevillanas", met: 4.5, cat: "baile", emoji: "💃", aka: "flamenco sevillanas" }, // ethnic or cultural dancing (flamenco)
  baile_urbano:{ label: "Hip hop / baile urbano", met: 7.8, cat: "baile", emoji: "🕺", aka: "hip hop urbano breakdance reggaeton" }, // general dancing, fast
  ballet:      { label: "Ballet / danza contemporánea", met: 5.0, cat: "baile", emoji: "🩰", aka: "ballet danza moderna jazz" }, // ballet, modern, or jazz, general
  baile_salon: { label: "Baile de salón", met: 5.5, cat: "baile", emoji: "💃", aka: "salon vals tango swing" }, // ballroom, fast

  // Cuerpo y mente
  yoga:        { label: "Yoga", met: 2.5, cat: "cuerpo", emoji: "🧘", aka: "yoga hatha" }, // yoga, Hatha
  power_yoga:  { label: "Yoga dinámico / power yoga", met: 4.0, cat: "cuerpo", emoji: "🧘", aka: "vinyasa ashtanga power" }, // yoga, Power
  pilates:     { label: "Pilates", met: 3.0, cat: "cuerpo", emoji: "🤸", aka: "pilates reformer" }, // pilates, general
  estiramientos:{ label: "Estiramientos / movilidad", met: 2.3, cat: "cuerpo", emoji: "🙆", aka: "stretching movilidad" }, // stretching, mild
  tai_chi:     { label: "Tai chi / chi kung", met: 3.0, cat: "cuerpo", emoji: "☯️", aka: "taichi qigong" }, // tai chi, qi gong, general
  barre:       { label: "Barre", met: 3.8, cat: "cuerpo", emoji: "🩰", aka: "barre" }, // calisthenics, moderate effort (equivalente)

  // Otros
  golf:        { label: "Golf", met: 4.8, cat: "otros", emoji: "⛳", aka: "golf" }, // golf, general
  equitacion:  { label: "Equitación", met: 5.5, cat: "otros", emoji: "🏇", aka: "caballo hipica montar" }, // horseback riding, general
  skate:       { label: "Skate", met: 5.0, cat: "otros", emoji: "🛹", aka: "skateboard monopatin longboard" }, // skateboarding, general, moderate effort
  parkour:     { label: "Parkour", met: 8.0, cat: "otros", emoji: "🤸", aka: "freerunning" }, // calisthenics, vigorous effort (equivalente)
  gimnasia:    { label: "Gimnasia artística / trampolín", met: 3.8, cat: "otros", emoji: "🤸", aka: "gimnasia ritmica artistica trampolin" }, // gymnastics, general
  triatlon:    { label: "Triatlón", met: 8.5, cat: "otros", emoji: "🏅", aka: "triatlon duatlon ironman" }, // media de correr, nadar y bici a ritmo moderado
  petanca:     { label: "Petanca / bolos", met: 3.0, cat: "otros", emoji: "🎳", aka: "petanca bolos bowling" }, // bowling
  otro:        { label: "Otro deporte", met: 5.0, cat: "otros", emoji: "🏅", aka: "otro" },
};

/* "Otro deporte": el usuario escribe el nombre y elige la intensidad. Los MET
   son los de los niveles del Compendio: ligera < 3, moderada 3–5,9,
   intensa ≥ 6 (usamos un valor típico de cada tramo). */
const OTHER_SPORT_INTENSITY = {
  suave: { label: "Suave", met: 3.5 },
  moderada: { label: "Moderada", met: 5.0 },
  intensa: { label: "Intensa", met: 8.0 },
};

function sportMet(s) {
  if (s.type === "otro" && OTHER_SPORT_INTENSITY[s.intensity]) return OTHER_SPORT_INTENSITY[s.intensity].met;
  return (SPORTS[s.type] && SPORTS[s.type].met) || 5;
}

function sportLabel(s) {
  if (s.type === "otro" && s.name) return s.name;
  return (SPORTS[s.type] && SPORTS[s.type].label) || "deporte";
}

function sportEmoji(s) {
  return (SPORTS[s.type] && SPORTS[s.type].emoji) || "🏅";
}

/* Informes breves sobre nutrición. Un subconjunto rota cada semana (ver
   getWeeklyArticles en app.js) para que siempre haya contenido nuevo. */
const ARTICLES = [
  {
    id: "proteina_clave", refs: ["jager", "schoenfeld_aragon", "leidy"], category: "Nutrición básica", readMins: 3,
    title: "Por qué la proteína importa en cada comida",
    teaser: "No es solo cosa de culturistas: repartirla a lo largo del día mejora la saciedad y protege tu masa muscular.",
    body: [
      "La proteína cumple un papel distinto al de los carbohidratos o las grasas: aporta los aminoácidos que el cuerpo usa para reparar tejido, producir enzimas y mantener el músculo. Cuando se come poca, especialmente en déficit calórico, el organismo tiende a usar también tejido muscular como fuente de energía.",
      "Repartirla en varias comidas, en lugar de concentrarla toda en la cena, ayuda a que cada ración sea más saciante y facilita que el cuerpo la aproveche mejor a lo largo del día.",
      "No hace falta obsesionarse con el gramaje exacto en cada plato: basta con que la mayoría de tus comidas principales incluyan una fuente clara de proteína — carne, pescado, huevo, lácteos o legumbres.",
    ],
  },
  {
    id: "fibra_olvidada", refs: ["reynolds", "efsa_carbs"], category: "Digestión", readMins: 3,
    title: "Fibra: la gran olvidada de la dieta",
    teaser: "La mayoría de las dietas occidentales se quedan por debajo de la fibra recomendada, y eso tiene consecuencias más allá del tránsito intestinal.",
    body: [
      "La fibra no se digiere como tal, pero alimenta a las bacterias intestinales, regula el tránsito y ralentiza la absorción de azúcar en sangre, lo que ayuda a mantener la energía más estable durante el día.",
      "Las verduras, legumbres, fruta entera y cereales integrales son las principales fuentes. Sustituir el arroz blanco por integral, o añadir una ración extra de verdura en la comida principal, ya marca una diferencia notable a lo largo de la semana.",
      "Una señal práctica: si tu plato tiene color y textura variada, y no solo una masa uniforme de carbohidrato refinado, es muy probable que también tenga buena cantidad de fibra.",
    ],
  },
  {
    id: "hidratacion", refs: ["acsm"], category: "Rendimiento", readMins: 2,
    title: "Hidratación y rendimiento, dentro y fuera del gimnasio",
    teaser: "Perder solo un 2% de tu peso corporal en agua ya puede notarse en tu energía y tu concentración.",
    body: [
      "El agua interviene en casi todos los procesos metabólicos: transporta nutrientes, regula la temperatura corporal y lubrica las articulaciones durante el ejercicio. Una deshidratación leve ya se asocia con más fatiga percibida y peor rendimiento físico y mental.",
      "No existe una cifra válida para todo el mundo (depende del peso, el clima y cuánto entrenas), pero una guía simple es beber de forma regular durante el día y no esperar a tener sed, que ya es una señal tardía.",
      "Si entrenas con intensidad, presta atención especial los días de más calor o sudoración: ahí es donde más fácil es acumular un déficit de líquidos sin notarlo.",
    ],
  },
  {
    id: "no_alimentos_prohibidos", refs: ["westenhoefer"], category: "Mentalidad", readMins: 3,
    title: "El mito de los alimentos \"prohibidos\"",
    teaser: "Etiquetar comidas como buenas o malas suele generar más ansiedad con la comida, no menos.",
    body: [
      "Ningún alimento aislado determina si tu dieta es saludable o no: lo que importa es el patrón general a lo largo de semanas y meses. Comer un dulce un día no arruina un objetivo, igual que una ensalada tampoco lo garantiza por sí sola.",
      "Prohibirte alimentos por completo suele generar el efecto contrario al deseado: más deseo por ellos y, a menudo, un atracón posterior cuando la fuerza de voluntad se agota.",
      "Un enfoque más sostenible es pensar en proporciones: que la mayoría de tus comidas se construyan alrededor de proteína, verdura y carbohidratos de calidad, dejando espacio flexible para el resto sin cargo de conciencia.",
    ],
  },
  {
    id: "meal_prep", refs: ["ducrot"], category: "Hábitos", readMins: 2,
    title: "Por qué planificar tus comidas reduce el estrés",
    teaser: "La mayoría de las decisiones de comida poco saludables ocurren cuando no hay un plan y el hambre ya apremia.",
    body: [
      "Cuando llegas con hambre real y sin nada decidido, el cerebro prioriza la opción más rápida y calórica disponible: es una respuesta biológica, no una falta de voluntad.",
      "Tener la compra hecha y una idea clara de qué vas a comer cada día elimina ese punto de fricción: ya no decides con hambre, decides con calma, normalmente unos días antes.",
      "No hace falta cocinar los siete días de golpe: con tener claro el plan y los ingredientes a mano, la ejecución del día a día se vuelve mucho más simple.",
    ],
  },
  {
    id: "azucares_añadidos", refs: ["who_sugars"], category: "Nutrición básica", readMins: 3,
    title: "Azúcares añadidos: cómo detectarlos",
    teaser: "No siempre está en la lista como \"azúcar\": a menudo se esconde bajo otros nombres en la etiqueta.",
    body: [
      "El azúcar añadido aparece en el etiquetado bajo muchos nombres (jarabe de glucosa, dextrosa, concentrado de zumo, maltodextrina...) que no siempre son fáciles de reconocer a simple vista.",
      "Una forma práctica de detectarlo es mirar la lista de ingredientes, no solo la tabla nutricional: si varios de los primeros ingredientes son formas de azúcar, por mucho que el producto se anuncie como saludable, el contenido real dice otra cosa.",
      "La fruta entera no entra en esta categoría: el azúcar que contiene va acompañado de fibra y agua, lo que cambia cómo se absorbe en comparación con un azúcar añadido aislado.",
    ],
  },
  {
    id: "grasas_saludables", refs: ["predimed", "efsa_fat"], category: "Nutrición básica", readMins: 2,
    title: "El papel de las grasas saludables",
    teaser: "Durante años se demonizó a las grasas en bloque, pero no todas cumplen la misma función.",
    body: [
      "Las grasas son esenciales para producir hormonas, absorber vitaminas liposolubles (A, D, E, K) y mantener la saciedad entre comidas. Eliminarlas por completo de la dieta suele ser contraproducente.",
      "La clave está en el tipo: el aceite de oliva, el aguacate, los frutos secos y el pescado azul aportan grasas insaturadas asociadas a mejor salud cardiovascular, mientras que los ultraprocesados suelen concentrar grasas de peor calidad.",
      "No se trata de contar gramos de grasa de forma obsesiva, sino de priorizar estas fuentes frente a los fritos y procesados cuando puedas elegir.",
    ],
  },
  {
    id: "comer_despacio", refs: ["robinson"], category: "Hábitos", readMins: 2,
    title: "Comer despacio y la sensación de saciedad",
    teaser: "El cerebro tarda varios minutos en recibir la señal de que ya has comido suficiente.",
    body: [
      "La saciedad no es inmediata: las señales hormonales que indican que ya has comido suficiente tardan un rato en llegar al cerebro. Los estudios que comparan comer rápido con comer despacio ven que, comiendo despacio, se come algo menos sin quedarse con más hambre.",
      "Masticar más despacio, dejar los cubiertos entre bocado y bocado, o comer sin pantallas de por medio, son formas sencillas de darle tiempo a esa señal para llegar.",
      "Es un ajuste pequeño, pero con el tiempo puede marcar una diferencia real en cuánta cantidad necesitas para sentirte satisfecho.",
    ],
  },
  {
    id: "sueño_apetito", refs: ["spiegel", "nedeltcheva"], category: "Rendimiento", readMins: 3,
    title: "Sueño y apetito",
    teaser: "Dormir mal no solo te cansa: también altera las hormonas que regulan el hambre.",
    body: [
      "La falta de sueño reduce los niveles de leptina (la hormona que indica saciedad) y aumenta la grelina (la que estimula el apetito). El resultado práctico: más hambre, especialmente por alimentos densos en calorías.",
      "Y cuando estás a dieta, dormir poco hace que pierdas más músculo y menos grasa: en un estudio, las mismas personas con la misma dieta perdieron un 55 % menos de grasa durmiendo 5,5 horas que durmiendo 8,5.",
      "Cuidar la alimentación sin cuidar el sueño es remar a medias: dormir de forma consistente es, en la práctica, parte de la estrategia nutricional, no un tema aparte.",
    ],
  },
  {
    id: "micronutrientes", refs: ["who"], category: "Nutrición básica", readMins: 3,
    title: "No solo de macros vive el cuerpo",
    teaser: "Puedes cumplir tus macros a la perfección y aun así tener carencias de vitaminas y minerales.",
    body: [
      "Las calorías y los macronutrientes determinan tu energía y composición corporal, pero el cuerpo también necesita decenas de vitaminas y minerales en cantidades mucho menores: hierro, calcio, magnesio, vitamina D, entre otros.",
      "Una dieta basada en pocos alimentos repetidos, aunque cumpla las calorías objetivo, tiende a dejar huecos en micronutrientes concretos.",
      "La forma más simple de cubrirlos sin complicarte es variar las fuentes: distintos tipos de verdura, de proteína y de fruta a lo largo de la semana, en lugar de repetir siempre el mismo plato.",
    ],
  },
  {
    id: "timing_entrenamiento", refs: ["kerksick", "schoenfeld_timing"], category: "Rendimiento", readMins: 3,
    title: "¿Importa cuándo comes respecto al entrenamiento?",
    teaser: "El timing ayuda a rendir mejor en el momento, pero pesa menos que el total del día.",
    body: [
      "Comer carbohidratos y algo de proteína en las horas previas al entrenamiento ayuda a tener energía disponible y a rendir mejor en la sesión, sobre todo si es larga o intensa.",
      "Después de entrenar, una comida con proteína en las horas siguientes favorece la recuperación muscular, aunque la llamada \"ventana anabólica\" es más amplia de lo que se pensaba hace años: no hace falta comer en los primeros 30 minutos exactos.",
      "Lo que de verdad determina tus resultados a medio plazo es el total de kcal y proteína del día completo; el timing es una optimización fina, no la base de la estrategia.",
    ],
  },
  {
    id: "consistencia", refs: ["dansinger", "lally"], category: "Mentalidad", readMins: 2,
    title: "La consistencia pesa más que la perfección",
    teaser: "Un plan que cumples el 80% de las semanas gana casi siempre a uno perfecto que abandonas al mes.",
    body: [
      "Los resultados nutricionales se acumulan en semanas y meses, no en comidas sueltas. Una comida fuera de plan tiene un impacto mínimo; lo que de verdad cambia las cosas es lo que haces de forma repetida.",
      "Buscar la perfección total suele ser frágil: basta un imprevisto para sentir que \"se ha roto todo\" y abandonar. Un plan flexible, que admite desviaciones puntuales sin descarrilar, se sostiene mucho más tiempo.",
      "La pregunta útil no es \"¿lo hice perfecto hoy?\" sino \"¿puedo mantener esto la mayoría de las semanas?\". Esa es la diferencia entre una dieta que dura una semana y un hábito que dura años.",
    ],
  },
];

/* Roles nutricionales: explican en una frase por qué un alimento está en el plan. */
const FOOD_ROLES = {
  proteina_magra:  { label: "Proteína magra",      why: "Mucha proteína con poca grasa: ayuda a saciarte y a mantener el músculo.", refs: ["leidy"] },
  proteina_grasa:  { label: "Proteína + grasa",    why: "Proteína de calidad junto con grasas que aportan energía y sabor.", refs: ["jager"] },
  carbohidrato:    { label: "Carbohidrato complejo", why: "Energía de liberación lenta para rendir durante el día o al entrenar.", refs: ["acsm", "reynolds"] },
  legumbre:        { label: "Legumbre",            why: "Proteína vegetal, fibra e hidratos de carbono, todo en uno.", refs: ["who", "reynolds"] },
  verdura:         { label: "Verdura",             why: "Vitaminas, minerales y fibra con muy pocas calorías.", refs: ["who"] },
  fruta:           { label: "Fruta",               why: "Vitaminas y azúcares naturales que dan energía rápida.", refs: ["who"] },
  grasa_saludable: { label: "Grasa saludable",     why: "Grasas insaturadas necesarias para las hormonas y la saciedad.", refs: ["predimed", "efsa_fat"] },
  lacteo:          { label: "Lácteo",              why: "Calcio y proteína de buena calidad.", refs: ["efsa_calcium", "jager"] },
  condimento:      { label: "Condimento",          why: "Aporta sabor con un impacto calórico casi nulo.", refs: [] },
};

/* Catálogo de alimentos con precios de referencia estilo Mercadona.
   unit: 'g' | 'ml' | 'ud'. price = precio por 100g / 100ml / 1 unidad.
   Macros (kcal/prot/carbs/fat) referidas a la misma cantidad de referencia y
   SIEMPRE en crudo / tal como se compra, porque las recetas pesan los
   ingredientes en crudo (valores de USDA FoodData Central y etiquetas).
   cat = clave de FOOD_ROLES, usada para explicar el alimento en la app. */
const FOODS = {
  // Carnicería
  pollo_pechuga:   { name: "Pechuga de pollo",        section: "Carnicería", unit: "g",  price: 0.60, kcal: 120, prot: 22.5, carbs: 0,   fat: 2.6, cat: "proteina_magra" },
  pollo_muslo:     { name: "Contramuslo de pollo",     section: "Carnicería", unit: "g",  price: 0.45, kcal: 179, prot: 19,  carbs: 0,    fat: 11,  cat: "proteina_grasa" },
  pavo_filete:     { name: "Filete de pavo",           section: "Carnicería", unit: "g",  price: 0.72, kcal: 104, prot: 24,  carbs: 0,    fat: 1,   cat: "proteina_magra" },
  ternera_picada:  { name: "Carne picada de ternera",  section: "Carnicería", unit: "g",  price: 0.85, kcal: 198, prot: 18,  carbs: 0,    fat: 14,  cat: "proteina_grasa" },
  lomo_cerdo:      { name: "Lomo de cerdo",            section: "Carnicería", unit: "g",  price: 0.65, kcal: 143, prot: 21,  carbs: 0,    fat: 6,   cat: "proteina_magra" },

  // Pescadería
  salmon:          { name: "Salmón fresco",            section: "Pescadería", unit: "g",  price: 1.40, kcal: 208, prot: 20,  carbs: 0,    fat: 13,  cat: "proteina_grasa" },
  merluza:         { name: "Merluza",                  section: "Pescadería", unit: "g",  price: 1.10, kcal: 86,  prot: 17,  carbs: 0,    fat: 1.3, cat: "proteina_magra" },
  gambas:          { name: "Gambas peladas",           section: "Pescadería", unit: "g",  price: 1.60, kcal: 85,  prot: 18,  carbs: 0.5,  fat: 1,   cat: "proteina_magra" },
  atun_lata:       { name: "Atún en conserva (lata)",  section: "Pescadería", unit: "ud", price: 1.00, kcal: 110, prot: 24,  carbs: 0,    fat: 1,   cat: "proteina_magra" },

  // Lácteos y huevos
  huevos:          { name: "Huevo",                    section: "Lácteos y huevos", unit: "ud", price: 0.23, kcal: 70,  prot: 6,   carbs: 0.6,  fat: 5,   cat: "proteina_grasa" },
  leche_semi:      { name: "Leche semidesnatada",       section: "Lácteos y huevos", unit: "ml", price: 0.09, kcal: 46,  prot: 3.2, carbs: 4.7,  fat: 1.6, cat: "lacteo" },
  yogur_griego:    { name: "Yogur griego natural",      section: "Lácteos y huevos", unit: "ud", price: 0.62, kcal: 121, prot: 8,   carbs: 5,    fat: 8,   cat: "lacteo" },
  yogur_natural:   { name: "Yogur natural",             section: "Lácteos y huevos", unit: "ud", price: 0.30, kcal: 61,  prot: 4,   carbs: 6,    fat: 2.5, cat: "lacteo" },
  queso_fresco:    { name: "Queso fresco batido 0%",    section: "Lácteos y huevos", unit: "g",  price: 0.35, kcal: 45,  prot: 8,   carbs: 4,    fat: 0,   cat: "lacteo" },
  claras_huevo:    { name: "Claras de huevo (brick)",   section: "Lácteos y huevos", unit: "g",  price: 0.30, kcal: 52,  prot: 11,  carbs: 0.7,  fat: 0.2, cat: "proteina_magra" },
  yogur_soja:      { name: "Yogur de soja natural",     section: "Lácteos y huevos", unit: "ud", price: 0.35, kcal: 63,  prot: 5,   carbs: 2.6,  fat: 2.9, cat: "proteina_magra" },
  queso_curado:    { name: "Queso curado",              section: "Lácteos y huevos", unit: "g",  price: 1.60, kcal: 400, prot: 25,  carbs: 0,    fat: 33,  cat: "lacteo" },

  // Despensa
  arroz:           { name: "Arroz blanco",              section: "Despensa", unit: "g", price: 0.18, kcal: 349, prot: 7,  carbs: 77, fat: 0.6, cat: "carbohidrato" },
  pasta:           { name: "Pasta (macarrones)",        section: "Despensa", unit: "g", price: 0.17, kcal: 350, prot: 12, carbs: 71, fat: 1.5, cat: "carbohidrato" },
  avena:           { name: "Copos de avena",            section: "Despensa", unit: "g", price: 0.22, kcal: 372, prot: 13, carbs: 61, fat: 7,   cat: "carbohidrato" },
  quinoa:          { name: "Quinoa",                    section: "Despensa", unit: "g", price: 0.60, kcal: 368, prot: 14, carbs: 64, fat: 6,   cat: "carbohidrato" },
  lentejas:        { name: "Lentejas secas",            section: "Despensa", unit: "g", price: 0.20, kcal: 353, prot: 24, carbs: 60, fat: 1,   cat: "legumbre" },
  garbanzos:       { name: "Garbanzos cocidos (bote)",  section: "Despensa", unit: "g", price: 0.25, kcal: 121, prot: 7,  carbs: 18, fat: 2,   cat: "legumbre" },
  pan_integral:    { name: "Pan integral",              section: "Despensa", unit: "g", price: 0.30, kcal: 250, prot: 9,  carbs: 45, fat: 3.5, cat: "carbohidrato" },
  aceite_oliva:    { name: "Aceite de oliva virgen extra", section: "Despensa", unit: "ml", price: 0.90, kcal: 884, prot: 0, carbs: 0, fat: 100, cat: "grasa_saludable" },
  almendras:       { name: "Almendras crudas",          section: "Despensa", unit: "g", price: 1.20, kcal: 579, prot: 21, carbs: 22, fat: 50,  cat: "grasa_saludable" },
  crema_cacahuete: { name: "Crema de cacahuete",        section: "Despensa", unit: "g", price: 0.90, kcal: 588, prot: 25, carbs: 20, fat: 50,  cat: "grasa_saludable" },
  tofu:            { name: "Tofu firme",                section: "Despensa", unit: "g", price: 0.45, kcal: 144, prot: 17, carbs: 2.8, fat: 8.7, cat: "proteina_magra" },
  soja_texturizada:{ name: "Soja texturizada",          section: "Despensa", unit: "g", price: 0.80, kcal: 330, prot: 50, carbs: 18, fat: 1.5, cat: "legumbre" },
  tempeh:          { name: "Tempeh",                    section: "Despensa", unit: "g", price: 1.25, kcal: 192, prot: 20, carbs: 7.6, fat: 10.8, cat: "proteina_magra" },
  seitan:          { name: "Seitán",                    section: "Despensa", unit: "g", price: 0.88, kcal: 140, prot: 24, carbs: 5, fat: 2, cat: "proteina_magra" },
  edamame:         { name: "Edamame congelado",         section: "Despensa", unit: "g", price: 0.50, kcal: 121, prot: 11.9, carbs: 8.9, fat: 5.2, cat: "legumbre" },
  bebida_soja:     { name: "Bebida de soja sin azúcar", section: "Lácteos y huevos", unit: "ml", price: 0.11, kcal: 33, prot: 2.9, carbs: 1.7, fat: 1.6, cat: "proteina_magra" },
  harina_garbanzo: { name: "Harina de garbanzo",        section: "Despensa", unit: "g", price: 0.40, kcal: 387, prot: 22, carbs: 58, fat: 6.7, cat: "legumbre" },
  miel:            { name: "Miel",                      section: "Despensa", unit: "g", price: 0.80, kcal: 304, prot: 0.3, carbs: 82, fat: 0,   cat: "condimento" },

  // Frutería
  platano:         { name: "Plátano",                   section: "Frutería", unit: "g",  price: 0.20, kcal: 89,  prot: 1.1, carbs: 23,  fat: 0.3, cat: "fruta" },
  manzana:         { name: "Manzana",                   section: "Frutería", unit: "g",  price: 0.22, kcal: 52,  prot: 0.3, carbs: 14,  fat: 0.2, cat: "fruta" },
  aguacate:        { name: "Aguacate",                  section: "Frutería", unit: "ud", price: 1.10, kcal: 240, prot: 3,   carbs: 12,  fat: 22,  cat: "grasa_saludable" },
  tomate:          { name: "Tomate",                    section: "Frutería", unit: "g",  price: 0.19, kcal: 18,  prot: 0.9, carbs: 3.9, fat: 0.2, cat: "verdura" },
  brocoli:         { name: "Brócoli",                   section: "Frutería", unit: "g",  price: 0.25, kcal: 34,  prot: 2.8, carbs: 7,   fat: 0.4, cat: "verdura" },
  espinacas:       { name: "Espinacas frescas",         section: "Frutería", unit: "g",  price: 0.35, kcal: 23,  prot: 2.9, carbs: 3.6, fat: 0.4, cat: "verdura" },
  pimiento:        { name: "Pimiento rojo",             section: "Frutería", unit: "g",  price: 0.30, kcal: 31,  prot: 1,   carbs: 6,   fat: 0.3, cat: "verdura" },
  cebolla:         { name: "Cebolla",                   section: "Frutería", unit: "g",  price: 0.12, kcal: 40,  prot: 1.1, carbs: 9.3, fat: 0.1, cat: "verdura" },
  calabacin:       { name: "Calabacín",                 section: "Frutería", unit: "g",  price: 0.18, kcal: 17,  prot: 1.2, carbs: 3.1, fat: 0.3, cat: "verdura" },
  zanahoria:       { name: "Zanahoria",                 section: "Frutería", unit: "g",  price: 0.13, kcal: 41,  prot: 0.9, carbs: 10,  fat: 0.2, cat: "verdura" },
  patata:          { name: "Patata",                    section: "Frutería", unit: "g",  price: 0.11, kcal: 77,  prot: 2,   carbs: 17,  fat: 0.1, cat: "carbohidrato" },
  boniato:         { name: "Boniato",                   section: "Frutería", unit: "g",  price: 0.25, kcal: 86,  prot: 1.6, carbs: 20,  fat: 0.1, cat: "carbohidrato" },
  limon:           { name: "Limón",                     section: "Frutería", unit: "ud", price: 0.25, kcal: 17,  prot: 0.3, carbs: 5.4, fat: 0.2, cat: "fruta" },
  ajo:             { name: "Ajo",                       section: "Frutería", unit: "ud", price: 0.20, kcal: 4,   prot: 0.2, carbs: 1,   fat: 0,   cat: "condimento" },
  lechuga:         { name: "Lechuga",                   section: "Frutería", unit: "ud", price: 0.90, kcal: 15,  prot: 1.4, carbs: 2.9, fat: 0.2, cat: "verdura" },
};

/* Recetas. Cantidades = 1 ración. ingredients: [foodId, cantidad en la unidad del alimento].
   mealType: 'desayuno' | 'principal' (comida/cena) | 'merienda'.
   tags: vegetariano, vegano, sin_gluten, alto_proteina, economico */
const RECIPES = [
  {
    id: "avena_platano", name: "Avena con plátano y almendras", mealType: "desayuno",
    tags: ["vegetariano"],
    ingredients: [["avena", 50], ["leche_semi", 200], ["platano", 100], ["almendras", 15], ["miel", 10]],
    steps: [
      "Calienta la leche en un cazo o microondas sin que llegue a hervir.",
      "Añade los copos de avena y cocina 3-4 minutos removiendo hasta que espese.",
      "Sirve en un bol y corona con el plátano en rodajas, las almendras y la miel."
    ]
  },
  {
    id: "tortilla_claras", name: "Tortilla de huevo con espinacas y pan integral", mealType: "desayuno",
    tags: ["vegetariano", "alto_proteina"],
    ingredients: [["huevos", 3], ["espinacas", 80], ["pan_integral", 60], ["aceite_oliva", 5]],
    steps: [
      "Saltea las espinacas en una sartén con el aceite de oliva hasta que reduzcan.",
      "Bate los huevos y vuelca sobre las espinacas; cuaja a fuego medio por ambos lados.",
      "Sirve junto con el pan integral tostado."
    ]
  },
  {
    id: "yogur_manzana", name: "Yogur griego con manzana y almendras", mealType: "desayuno",
    tags: ["vegetariano", "sin_gluten"],
    ingredients: [["yogur_griego", 2], ["manzana", 150], ["almendras", 20]],
    steps: [
      "Corta la manzana en dados pequeños.",
      "Mezcla el yogur griego con la manzana y corona con las almendras."
    ]
  },
  {
    id: "tostada_aguacate", name: "Tostada de aguacate y huevo", mealType: "desayuno",
    tags: ["vegetariano"],
    ingredients: [["pan_integral", 60], ["aguacate", 1], ["huevos", 2], ["limon", 1]],
    steps: [
      "Tuesta el pan integral.",
      "Machaca el aguacate con unas gotas de limón y extiéndelo sobre el pan.",
      "Cocina los huevos a la plancha o escalfados y colócalos encima."
    ]
  },
  {
    id: "batido_avena", name: "Batido de avena y crema de cacahuete", mealType: "desayuno",
    tags: ["vegetariano"],
    ingredients: [["avena", 40], ["leche_semi", 250], ["crema_cacahuete", 15], ["platano", 100]],
    steps: [
      "Pon todos los ingredientes en una batidora.",
      "Bate hasta conseguir una textura cremosa y sirve frío."
    ]
  },

  {
    id: "pollo_arroz_brocoli", name: "Pechuga de pollo con arroz y brócoli", mealType: "principal",
    tags: ["alto_proteina", "sin_gluten"],
    ingredients: [["pollo_pechuga", 150], ["arroz", 70], ["brocoli", 150], ["aceite_oliva", 10]],
    steps: [
      "Cuece el arroz según el tiempo indicado en el envase.",
      "Cocina la pechuga de pollo a la plancha con una pizca de sal.",
      "Cuece o saltea el brócoli al vapor 5-6 minutos.",
      "Emplata todo junto y riega con el aceite de oliva."
    ]
  },
  {
    id: "salmon_boniato", name: "Salmón al horno con boniato y espinacas", mealType: "principal",
    tags: ["alto_proteina", "sin_gluten"],
    ingredients: [["salmon", 150], ["boniato", 200], ["espinacas", 100], ["aceite_oliva", 10]],
    steps: [
      "Corta el boniato en rodajas, riega con aceite y hornea a 200°C durante 25 minutos.",
      "Añade el salmón a la bandeja los últimos 12-15 minutos de horno.",
      "Saltea las espinacas 2-3 minutos y sirve todo junto."
    ]
  },
  {
    id: "pasta_atun", name: "Pasta con atún y tomate", mealType: "principal",
    tags: ["economico"],
    ingredients: [["pasta", 80], ["atun_lata", 1], ["tomate", 150], ["cebolla", 50], ["aceite_oliva", 10]],
    steps: [
      "Cuece la pasta según el envase.",
      "Sofríe la cebolla picada con el aceite, añade el tomate troceado y cocina 8-10 minutos.",
      "Incorpora el atún escurrido y la pasta cocida, mezcla bien y sirve."
    ]
  },
  {
    id: "lentejas_estofadas", name: "Lentejas estofadas con verduras", mealType: "principal",
    tags: ["vegano", "vegetariano", "economico", "sin_gluten"],
    ingredients: [["lentejas", 80], ["zanahoria", 80], ["cebolla", 60], ["pimiento", 60], ["patata", 100], ["aceite_oliva", 10]],
    steps: [
      "Sofríe la cebolla y el pimiento troceados con el aceite.",
      "Añade la zanahoria, la patata y las lentejas junto con agua que las cubra.",
      "Cocina a fuego medio 30-35 minutos hasta que las lentejas estén tiernas."
    ]
  },
  {
    id: "garbanzos_espinacas", name: "Garbanzos salteados con espinacas", mealType: "principal",
    tags: ["vegano", "vegetariano", "economico", "sin_gluten"],
    ingredients: [["garbanzos", 200], ["espinacas", 100], ["cebolla", 50], ["ajo", 1], ["aceite_oliva", 10]],
    steps: [
      "Sofríe el ajo y la cebolla picados con el aceite de oliva.",
      "Añade los garbanzos escurridos y saltea 5 minutos.",
      "Incorpora las espinacas y cocina hasta que reduzcan."
    ]
  },
  {
    id: "ternera_calabacin", name: "Ternera picada con calabacín y arroz", mealType: "principal",
    tags: ["alto_proteina", "sin_gluten"],
    ingredients: [["ternera_picada", 130], ["calabacin", 150], ["arroz", 70], ["cebolla", 50], ["aceite_oliva", 5]],
    steps: [
      "Cuece el arroz según el envase.",
      "Sofríe la cebolla, añade la carne picada y cocina hasta que se dore.",
      "Incorpora el calabacín en dados y saltea 8-10 minutos. Sirve con el arroz."
    ]
  },
  {
    id: "merluza_patata", name: "Merluza con patata cocida y ensalada", mealType: "principal",
    tags: ["alto_proteina", "sin_gluten"],
    ingredients: [["merluza", 180], ["patata", 200], ["lechuga", 1], ["tomate", 80], ["aceite_oliva", 10]],
    steps: [
      "Cuece la patata en agua con sal 20-25 minutos.",
      "Cocina la merluza a la plancha o al vapor.",
      "Prepara una ensalada con la lechuga y el tomate, aliña con aceite y sirve todo junto."
    ]
  },
  {
    id: "tofu_quinoa", name: "Tofu salteado con quinoa y verduras", mealType: "principal",
    tags: ["vegano", "vegetariano", "sin_gluten"],
    ingredients: [["tofu", 150], ["quinoa", 70], ["pimiento", 80], ["calabacin", 80], ["zanahoria", 50], ["aceite_oliva", 10]],
    steps: [
      "Cuece la quinoa según el envase (normalmente 12-15 minutos).",
      "Corta el tofu en dados y dóralo en una sartén con un poco de aceite.",
      "Añade las verduras troceadas y saltea 8-10 minutos. Mezcla con la quinoa."
    ]
  },
  {
    id: "gambas_ajillo", name: "Gambas al ajillo con arroz", mealType: "principal",
    tags: ["alto_proteina", "sin_gluten"],
    ingredients: [["gambas", 150], ["ajo", 2], ["arroz", 70], ["aceite_oliva", 10], ["limon", 1]],
    steps: [
      "Cuece el arroz según el envase.",
      "Calienta el aceite con el ajo laminado y saltea las gambas 2-3 minutos.",
      "Sirve las gambas sobre el arroz con un chorrito de limón."
    ]
  },
  {
    id: "pavo_boniato", name: "Pavo a la plancha con boniato y brócoli", mealType: "principal",
    tags: ["alto_proteina", "sin_gluten", "economico"],
    ingredients: [["pavo_filete", 150], ["boniato", 180], ["brocoli", 120], ["aceite_oliva", 10]],
    steps: [
      "Hornea o cuece el boniato en rodajas hasta que esté tierno (20-25 minutos).",
      "Cocina el filete de pavo a la plancha.",
      "Cuece el brócoli al vapor y sirve todo junto con un chorrito de aceite."
    ]
  },
  {
    id: "ensalada_garbanzos", name: "Ensalada de garbanzos, aguacate y queso fresco", mealType: "principal",
    tags: ["vegetariano", "sin_gluten"],
    ingredients: [["garbanzos", 150], ["aguacate", 1], ["queso_fresco", 100], ["tomate", 100], ["lechuga", 1]],
    steps: [
      "Mezcla los garbanzos escurridos con la lechuga y el tomate troceados.",
      "Añade el aguacate en dados y el queso fresco.",
      "Aliña al gusto con aceite, sal y limón."
    ]
  },

  {
    id: "yogur_miel_almendras", name: "Yogur natural con miel y almendras", mealType: "merienda",
    tags: ["vegetariano", "sin_gluten"],
    ingredients: [["yogur_natural", 1], ["miel", 10], ["almendras", 10]],
    steps: ["Mezcla el yogur con la miel y corona con las almendras."]
  },
  {
    id: "manzana_cacahuete", name: "Manzana con crema de cacahuete", mealType: "merienda",
    tags: ["vegano", "vegetariano", "economico", "sin_gluten"],
    ingredients: [["manzana", 150], ["crema_cacahuete", 20]],
    steps: ["Corta la manzana en gajos y acompaña con la crema de cacahuete para untar."]
  },
  {
    id: "queso_almendras", name: "Queso curado con almendras", mealType: "merienda",
    tags: ["vegetariano", "sin_gluten"],
    ingredients: [["queso_curado", 40], ["almendras", 15]],
    steps: ["Sirve el queso en dados junto con las almendras."]
  },
  {
    id: "batido_platano", name: "Batido de plátano y leche", mealType: "merienda",
    tags: ["vegetariano", "sin_gluten"],
    ingredients: [["platano", 120], ["leche_semi", 200], ["miel", 10]],
    steps: ["Bate el plátano con la leche y la miel hasta que quede cremoso."]
  },
  // Recetas añadidas: más variedad, sobre todo para dietas veganas
  {
    id: "porridge_cacahuete", name: "Porridge de avena con crema de cacahuete y plátano", mealType: "desayuno",
    tags: ["vegano", "vegetariano", "economico"],
    ingredients: [["avena", 60], ["platano", 100], ["crema_cacahuete", 15]],
    steps: [
      "Cuece la avena con 250 ml de agua y una pizca de sal durante 4-5 minutos, removiendo.",
      "Cuando espese, retira del fuego y mezcla la mitad del plátano chafado.",
      "Sirve con el resto del plátano en rodajas y la crema de cacahuete por encima."
    ]
  },
  {
    id: "revuelto_tomate", name: "Huevos revueltos con tomate y pan integral", mealType: "desayuno",
    tags: ["vegetariano", "alto_proteina", "economico"],
    ingredients: [["huevos", 3], ["tomate", 100], ["pan_integral", 60], ["aceite_oliva", 5]],
    steps: [
      "Trocea el tomate y cocínalo en la sartén con el aceite 3 minutos.",
      "Añade los huevos batidos y remueve a fuego suave hasta que cuajen, unos 2 minutos.",
      "Sirve con el pan integral tostado."
    ]
  },
  {
    id: "tofu_revuelto", name: "Tostada de tofu revuelto con espinacas", mealType: "desayuno",
    tags: ["vegano", "vegetariano", "alto_proteina"],
    ingredients: [["tofu", 150], ["espinacas", 60], ["pan_integral", 60], ["aceite_oliva", 5]],
    steps: [
      "Desmenuza el tofu con un tenedor.",
      "Saltéalo con el aceite y las espinacas 4-5 minutos, con sal y pimienta.",
      "Sírvelo sobre el pan integral tostado."
    ]
  },
  {
    id: "muslos_horno", name: "Contramuslos al horno con patata y pimiento", mealType: "principal",
    tags: ["sin_gluten", "economico"],
    ingredients: [["pollo_muslo", 180], ["patata", 250], ["pimiento", 100], ["cebolla", 50], ["aceite_oliva", 10]],
    steps: [
      "Precalienta el horno a 200°C.",
      "Corta la patata, el pimiento y la cebolla, mézclalos con el aceite y sal en una bandeja.",
      "Coloca los contramuslos encima y hornea 35-40 minutos, hasta que estén dorados."
    ]
  },
  {
    id: "lomo_quinoa", name: "Lomo a la plancha con quinoa y ensalada", mealType: "principal",
    tags: ["sin_gluten", "alto_proteina"],
    ingredients: [["lomo_cerdo", 150], ["quinoa", 70], ["lechuga", 0.25], ["tomate", 100], ["aceite_oliva", 10]],
    steps: [
      "Cuece la quinoa en el doble de agua 12-15 minutos.",
      "Haz el lomo a la plancha 3 minutos por cada lado.",
      "Sirve con la lechuga y el tomate aliñados con el aceite."
    ]
  },
  {
    id: "wok_pollo", name: "Wok de pollo con verduras y arroz", mealType: "principal",
    tags: ["sin_gluten", "alto_proteina", "economico"],
    ingredients: [["pollo_pechuga", 150], ["arroz", 70], ["pimiento", 80], ["calabacin", 80], ["zanahoria", 60], ["aceite_oliva", 10]],
    steps: [
      "Cuece el arroz según el envase.",
      "Corta el pollo y las verduras en tiras finas.",
      "Saltea el pollo con el aceite a fuego fuerte 4 minutos, añade las verduras y sigue 5 minutos más.",
      "Sirve el salteado sobre el arroz."
    ]
  },
  {
    id: "ensalada_lentejas", name: "Ensalada templada de lentejas con verduras", mealType: "principal",
    tags: ["vegano", "vegetariano", "sin_gluten", "economico"],
    ingredients: [["lentejas", 80], ["pimiento", 60], ["tomate", 100], ["cebolla", 30], ["aceite_oliva", 10], ["limon", 0.5]],
    steps: [
      "Cuece las lentejas 20-25 minutos, o usa lentejas de bote bien escurridas.",
      "Pica el pimiento, el tomate y la cebolla en dados pequeños.",
      "Mezcla todo con el aceite, el zumo de limón y sal, y sirve templado."
    ]
  },
  {
    id: "tofu_boniato", name: "Tofu crujiente con boniato y brócoli", mealType: "principal",
    tags: ["vegano", "vegetariano", "sin_gluten"],
    ingredients: [["tofu", 180], ["boniato", 200], ["brocoli", 150], ["aceite_oliva", 10]],
    steps: [
      "Hornea el boniato en dados a 200°C durante 25 minutos.",
      "Cuece el brócoli al vapor 5-6 minutos.",
      "Dora el tofu en dados con el aceite 6-8 minutos, hasta que esté crujiente, y sirve todo junto."
    ]
  },
  {
    id: "merluza_papillote", name: "Merluza en papillote con verduras", mealType: "principal",
    tags: ["sin_gluten", "alto_proteina"],
    ingredients: [["merluza", 180], ["patata", 150], ["calabacin", 100], ["zanahoria", 80], ["cebolla", 40], ["aceite_oliva", 10]],
    steps: [
      "Precalienta el horno a 200°C.",
      "Corta la patata y las verduras en láminas finas y ponlas sobre papel de horno con la merluza encima.",
      "Riega con el aceite, sala, cierra el paquete y hornea 18-20 minutos."
    ]
  },
  {
    id: "pasta_bolonesa", name: "Pasta boloñesa casera", mealType: "principal",
    tags: ["alto_proteina"],
    ingredients: [["pasta", 80], ["ternera_picada", 120], ["tomate", 150], ["cebolla", 50], ["zanahoria", 40], ["aceite_oliva", 8]],
    steps: [
      "Sofríe la cebolla y la zanahoria picadas con el aceite 5 minutos.",
      "Añade la carne y dórala; incorpora el tomate triturado y cocina 15 minutos.",
      "Mientras, cuece la pasta según el envase y mézclala con la salsa."
    ]
  },
  {
    id: "tostada_cacahuete", name: "Tostada integral con crema de cacahuete y plátano", mealType: "merienda",
    tags: ["vegano", "vegetariano", "economico"],
    ingredients: [["pan_integral", 50], ["crema_cacahuete", 15], ["platano", 80]],
    steps: ["Tuesta el pan, úntalo con la crema de cacahuete y cúbrelo con el plátano en rodajas."]
  },
  {
    id: "queso_fresco_tomate", name: "Queso fresco batido con tomate y aceite", mealType: "merienda",
    tags: ["vegetariano", "sin_gluten", "alto_proteina"],
    ingredients: [["queso_fresco", 200], ["tomate", 120], ["aceite_oliva", 8]],
    steps: ["Sirve el queso fresco con el tomate en dados, un chorrito de aceite y una pizca de sal."]
  },
  {
    id: "queso_batido_avena", name: "Queso batido con avena y plátano", mealType: "desayuno",
    tags: ["vegetariano", "alto_proteina", "economico"],
    ingredients: [["queso_fresco", 250], ["avena", 40], ["platano", 80]],
    steps: [
      "Pon el queso fresco batido en un bol.",
      "Añade los copos de avena y deja reposar 2-3 minutos para que se ablanden.",
      "Corona con el plátano en rodajas."
    ]
  },
  {
    id: "tortitas_claras", name: "Tortitas de claras y avena", mealType: "desayuno",
    tags: ["vegetariano", "alto_proteina", "economico"],
    ingredients: [["claras_huevo", 200], ["avena", 50], ["platano", 60]],
    steps: [
      "Tritura las claras con la avena y la mitad del plátano hasta tener una masa lisa.",
      "Vierte pequeñas porciones en una sartén antiadherente caliente y cuaja 1-2 minutos por cada lado.",
      "Sirve con el resto del plátano en rodajas."
    ]
  },
  {
    id: "yogur_soja_avena", name: "Bol de yogur de soja con avena y cacahuete", mealType: "desayuno",
    tags: ["vegano", "vegetariano", "economico"],
    ingredients: [["yogur_soja", 2], ["avena", 40], ["platano", 80], ["crema_cacahuete", 10]],
    steps: [
      "Mezcla los yogures de soja con la avena.",
      "Añade el plátano en rodajas y la crema de cacahuete por encima."
    ]
  },
  {
    id: "tortilla_claras_patata", name: "Tortilla de claras con patata y calabacín", mealType: "principal",
    tags: ["vegetariano", "sin_gluten", "alto_proteina", "economico"],
    ingredients: [["claras_huevo", 250], ["huevos", 1], ["patata", 200], ["calabacin", 100], ["aceite_oliva", 8]],
    steps: [
      "Corta la patata y el calabacín en láminas finas y hazlos a fuego medio con el aceite, tapados, 12-15 minutos.",
      "Bate las claras con el huevo y una pizca de sal y mézclalas con la verdura.",
      "Cuaja la tortilla en la sartén 3-4 minutos por cada lado."
    ]
  },
  {
    id: "soja_bolonesa", name: "Pasta con boloñesa de soja texturizada", mealType: "principal",
    tags: ["vegano", "vegetariano", "alto_proteina", "economico"],
    ingredients: [["soja_texturizada", 50], ["pasta", 70], ["tomate", 200], ["cebolla", 50], ["aceite_oliva", 5]],
    steps: [
      "Hidrata la soja texturizada 10 minutos en agua caliente y escúrrela bien.",
      "Sofríe la cebolla picada con el aceite, añade la soja y después el tomate triturado; cocina 10 minutos.",
      "Cuece la pasta, escúrrela y mézclala con la salsa."
    ]
  },
  {
    id: "queso_batido_almendras", name: "Queso batido con almendras y miel", mealType: "merienda",
    tags: ["vegetariano", "sin_gluten", "alto_proteina", "economico"],
    ingredients: [["queso_fresco", 200], ["almendras", 10], ["miel", 5]],
    steps: ["Sirve el queso batido con las almendras troceadas y un hilo de miel."]
  },
  {
    id: "tostada_atun", name: "Tostada integral de atún y tomate", mealType: "merienda",
    tags: ["alto_proteina", "economico"],
    ingredients: [["atun_lata", 1], ["pan_integral", 40], ["tomate", 60]],
    steps: ["Tuesta el pan, ralla o corta el tomate por encima y añade el atún escurrido."]
  },
  {
    id: "yogur_soja_almendras", name: "Yogur de soja con almendras", mealType: "merienda",
    tags: ["vegano", "vegetariano", "sin_gluten"],
    ingredients: [["yogur_soja", 2], ["almendras", 10]],
    steps: ["Sirve los yogures de soja con las almendras troceadas por encima."]
  },
  // Recetas sin gluten y con pocos alérgenos, para que haya plan aunque
  // marques varias alergias a la vez (sobre todo en el desayuno).
  {
    id: "tortilla_garbanzo", name: "Tortilla de harina de garbanzo con espinacas", mealType: "desayuno",
    tags: ["vegano", "vegetariano", "sin_gluten", "economico"],
    ingredients: [["harina_garbanzo", 60], ["espinacas", 80], ["tomate", 80], ["aceite_oliva", 5]],
    steps: [
      "Mezcla la harina de garbanzo con 100 ml de agua y una pizca de sal hasta tener una masa sin grumos.",
      "Saltea las espinacas con el aceite, vierte la masa por encima y cuaja 3-4 minutos por cada lado.",
      "Sirve con el tomate en rodajas."
    ]
  },
  {
    id: "revuelto_tofu", name: "Revuelto de tofu con espinacas y patata", mealType: "desayuno",
    tags: ["vegano", "vegetariano", "sin_gluten", "alto_proteina"],
    ingredients: [["tofu", 150], ["espinacas", 60], ["patata", 150], ["aceite_oliva", 5]],
    steps: [
      "Corta la patata en dados pequeños y hazla en la sartén con el aceite, tapada, 10-12 minutos.",
      "Desmenuza el tofu con un tenedor y añádelo con las espinacas y una pizca de sal y cúrcuma.",
      "Remueve 3-4 minutos hasta que el tofu se caliente y las espinacas reduzcan."
    ]
  },
  {
    id: "huevos_boniato", name: "Huevos revueltos con boniato y aguacate", mealType: "desayuno",
    tags: ["vegetariano", "sin_gluten"],
    ingredients: [["huevos", 2], ["boniato", 150], ["aguacate", 0.5]],
    steps: [
      "Cuece el boniato en dados 5 minutos en el microondas tapado, o 10 minutos en agua hirviendo.",
      "Haz los huevos revueltos en una sartén antiadherente a fuego suave.",
      "Sirve con el boniato y el aguacate en láminas."
    ]
  },
  {
    id: "quinoa_fruta", name: "Quinoa con manzana, plátano y canela", mealType: "desayuno",
    tags: ["vegano", "vegetariano", "sin_gluten", "economico"],
    ingredients: [["quinoa", 50], ["manzana", 100], ["platano", 80]],
    steps: [
      "Lava la quinoa y cuécela 12-15 minutos en el doble de agua (puedes dejarla hecha la noche anterior).",
      "Añade la manzana en dados, el plátano en rodajas y canela al gusto."
    ]
  },
  {
    id: "hummus_zanahoria", name: "Hummus casero con palitos de zanahoria", mealType: "merienda",
    tags: ["vegano", "vegetariano", "sin_gluten", "economico"],
    ingredients: [["garbanzos", 150], ["aceite_oliva", 8], ["limon", 0.5], ["ajo", 0.5], ["zanahoria", 120]],
    steps: [
      "Tritura los garbanzos escurridos con el aceite, el zumo de limón, el ajo, sal y un chorrito de agua hasta que quede cremoso.",
      "Corta la zanahoria en bastones y úsalos para mojar."
    ]
  },
  {
    id: "huevos_duros_tomate", name: "Huevos duros con tomate y aceite", mealType: "merienda",
    tags: ["vegetariano", "sin_gluten", "alto_proteina", "economico"],
    ingredients: [["huevos", 2], ["tomate", 150], ["aceite_oliva", 3]],
    steps: [
      "Cuece los huevos 10 minutos, enfríalos en agua y pélalos.",
      "Sirve con el tomate en rodajas, un hilo de aceite y sal."
    ]  },
  // Recetas veganas con mucha proteína: con las de antes, un plan vegano para
  // perder grasa no llegaba a la proteína del día (ISSN 2017).
  {
    id: "tostada_tofu", name: "Tostadas con revuelto de tofu y tomate", mealType: "desayuno",
    tags: ["vegano", "vegetariano", "alto_proteina", "economico"],
    ingredients: [["tofu", 150], ["pan_integral", 60], ["tomate", 80], ["aceite_oliva", 3]],
    steps: [
      "Desmenuza el tofu y saltéalo 3-4 minutos con el aceite, sal y una pizca de cúrcuma.",
      "Tuesta el pan, pon el tomate en rodajas y el revuelto por encima."
    ]
  },
  {
    id: "avena_bebida_soja", name: "Avena con bebida de soja, plátano y cacahuete", mealType: "desayuno",
    tags: ["vegano", "vegetariano", "economico"],
    ingredients: [["avena", 50], ["bebida_soja", 300], ["platano", 80], ["crema_cacahuete", 10]],
    steps: [
      "Cuece la avena en la bebida de soja 3-4 minutos, removiendo, hasta que espese.",
      "Sirve con el plátano en rodajas y la crema de cacahuete por encima."
    ]
  },
  {
    id: "tempeh_brocoli", name: "Tempeh salteado con brócoli y arroz", mealType: "principal",
    tags: ["vegano", "vegetariano", "sin_gluten", "alto_proteina"],
    ingredients: [["tempeh", 120], ["arroz", 60], ["brocoli", 150], ["ajo", 1], ["aceite_oliva", 5]],
    steps: [
      "Cuece el arroz 15-18 minutos en agua con sal.",
      "Corta el tempeh en dados y dóralo con el aceite y el ajo picado 5 minutos.",
      "Añade el brócoli en ramilletes con un chorrito de agua, tapa y cocina 5 minutos más. Sirve con el arroz."
    ]
  },
  {
    id: "seitan_patata", name: "Seitán a la plancha con pimiento y patata", mealType: "principal",
    tags: ["vegano", "vegetariano", "alto_proteina"],
    ingredients: [["seitan", 150], ["pimiento", 100], ["patata", 200], ["aceite_oliva", 8]],
    steps: [
      "Cuece la patata en dados 12 minutos (o 6 minutos en el microondas tapada).",
      "Haz el pimiento en tiras a la plancha con la mitad del aceite.",
      "Marca el seitán en filetes 2-3 minutos por lado con el resto del aceite y sirve todo junto."
    ]
  },
  {
    id: "curry_garbanzo_tofu", name: "Curry de garbanzos y tofu con espinacas", mealType: "principal",
    tags: ["vegano", "vegetariano", "sin_gluten", "alto_proteina", "economico"],
    ingredients: [["garbanzos", 150], ["tofu", 120], ["espinacas", 80], ["tomate", 150], ["cebolla", 50], ["aceite_oliva", 5]],
    steps: [
      "Sofríe la cebolla picada con el aceite y una cucharadita de curry en polvo.",
      "Añade el tomate triturado y el tofu en dados; cocina 8 minutos.",
      "Incorpora los garbanzos escurridos y las espinacas y deja 3 minutos más."
    ]
  },
  {
    id: "soja_arroz_pimiento", name: "Arroz con soja texturizada y pimiento", mealType: "principal",
    tags: ["vegano", "vegetariano", "sin_gluten", "alto_proteina", "economico"],
    ingredients: [["soja_texturizada", 50], ["arroz", 60], ["pimiento", 100], ["tomate", 150], ["cebolla", 50], ["aceite_oliva", 5]],
    steps: [
      "Hidrata la soja texturizada 10 minutos en agua caliente y escúrrela.",
      "Sofríe la cebolla y el pimiento con el aceite, añade la soja y el tomate y cocina 10 minutos.",
      "Sirve con el arroz cocido."
    ]
  },
  {
    id: "edamame_quinoa", name: "Bol de quinoa con edamame y zanahoria", mealType: "principal",
    tags: ["vegano", "vegetariano", "sin_gluten"],
    ingredients: [["quinoa", 60], ["edamame", 150], ["zanahoria", 80], ["aguacate", 0.33], ["limon", 0.5]],
    steps: [
      "Cuece la quinoa 12-15 minutos y el edamame 4 minutos en agua hirviendo.",
      "Ralla la zanahoria y corta el aguacate en dados.",
      "Junta todo en un bol y aliña con zumo de limón y sal."
    ]
  },
  {
    id: "edamame_sal", name: "Edamame con sal y limón", mealType: "merienda",
    tags: ["vegano", "vegetariano", "sin_gluten", "alto_proteina", "economico"],
    ingredients: [["edamame", 150], ["limon", 0.25]],
    steps: ["Cuece el edamame 4 minutos en agua hirviendo, escúrrelo y aliña con sal y unas gotas de limón."]
  },
  {
    id: "batido_soja_platano", name: "Batido de bebida de soja y plátano", mealType: "merienda",
    tags: ["vegano", "vegetariano", "sin_gluten", "economico"],
    ingredients: [["bebida_soja", 300], ["platano", 100]],
    steps: ["Tritura el plátano con la bebida de soja bien fría hasta que quede cremoso."]  },
  {
    id: "lentejas_seitan", name: "Lentejas estofadas con seitán", mealType: "principal",
    tags: ["vegano", "vegetariano", "alto_proteina", "economico"],
    ingredients: [["lentejas", 70], ["seitan", 80], ["zanahoria", 80], ["tomate", 100], ["cebolla", 50], ["aceite_oliva", 5]],
    steps: [
      "Sofríe la cebolla y la zanahoria picadas con el aceite, añade el tomate y el seitán en dados.",
      "Incorpora las lentejas lavadas y agua hasta cubrir el doble; cuece 30-35 minutos a fuego suave (o usa lentejas de bote y 10 minutos)."
    ]
  },
  {
    id: "bocadillo_seitan", name: "Bocadillo integral de seitán y pimiento", mealType: "merienda",
    tags: ["vegano", "vegetariano", "alto_proteina"],
    ingredients: [["pan_integral", 60], ["seitan", 80], ["pimiento", 60], ["aceite_oliva", 3]],
    steps: ["Marca el seitán en tiras con el pimiento y el aceite 3-4 minutos y rellena el pan."]
  }
];

/* Alérgenos e intolerancias. Seguimos la lista de alérgenos de declaración
   obligatoria en la UE (Reglamento 1169/2011, anexo II). Son una exclusión
   estricta: a diferencia de los alimentos que no te gustan, el plan NUNCA los
   relaja aunque queden pocas recetas. La avena cuenta como gluten salvo que
   el envase diga "sin gluten" (Reglamento 828/2014). Para la intolerancia a
   la lactosa quitamos leche, yogures y quesos frescos, pero no el queso
   curado: casi no tiene lactosa y la EFSA (2010) ve tolerables hasta 12 g
   de lactosa en una toma. */
const ALLERGENS = {
  gluten:       { label: "Gluten (celiaquía)", short: "gluten", emoji: "🌾", refs: ["eu_allergens", "eu_gluten"] },
  leche:        { label: "Alergia a la leche", short: "leche", emoji: "🥛", refs: ["eu_allergens"] },
  lactosa:      { label: "Intolerancia a la lactosa", short: "lactosa", emoji: "🧀", refs: ["efsa_lactose"] },
  huevo:        { label: "Huevo", short: "huevo", emoji: "🥚", refs: ["eu_allergens"] },
  pescado:      { label: "Pescado", short: "pescado", emoji: "🐟", refs: ["eu_allergens"] },
  marisco:      { label: "Marisco", short: "marisco", emoji: "🦐", refs: ["eu_allergens"] },
  frutos_secos: { label: "Frutos secos", short: "frutos secos", emoji: "🌰", refs: ["eu_allergens"] },
  cacahuete:    { label: "Cacahuete", short: "cacahuete", emoji: "🥜", refs: ["eu_allergens"] },
  soja:         { label: "Soja", short: "soja", emoji: "🫘", refs: ["eu_allergens"] },
};

/* Qué alérgenos lleva cada alimento del catálogo (los que no salen aquí no
   llevan ninguno de la lista). */
const FOOD_ALLERGENS = {
  pasta: ["gluten"], avena: ["gluten"], pan_integral: ["gluten"],
  leche_semi: ["leche", "lactosa"], yogur_griego: ["leche", "lactosa"], yogur_natural: ["leche", "lactosa"],
  queso_fresco: ["leche", "lactosa"], queso_curado: ["leche"],
  huevos: ["huevo"], claras_huevo: ["huevo"],
  salmon: ["pescado"], merluza: ["pescado"], atun_lata: ["pescado"], gambas: ["marisco"],
  almendras: ["frutos_secos"], crema_cacahuete: ["cacahuete"],
  tofu: ["soja"], soja_texturizada: ["soja"], yogur_soja: ["soja"],
  tempeh: ["soja"], edamame: ["soja"], bebida_soja: ["soja"], seitan: ["gluten"],
};

/* Dietas además de vegetariana y vegana. "Sin cerdo" y "halal" quitan el
   cerdo; en halal además recordamos comprar la carne con sello halal, porque
   eso depende de cómo se ha sacrificado el animal y no del alimento. */
const PORK_FOODS = ["lomo_cerdo"];

/* Cadenas de supermercado con un índice de precio aproximado respecto a
   Mercadona (1.00), a partir de las comparativas anuales de precios de cesta
   en España. Los precios de FOODS son de Mercadona; el índice los escala para
   dar una estimación en otras cadenas. `match` se busca en la marca o el
   nombre del súper que devuelve OpenStreetMap. */
const SUPERMARKETS = [
  { key: "alcampo", name: "Alcampo", match: /alcampo|auchan/i, index: 0.94, color: "#e2001a" },
  { key: "lidl", name: "Lidl", match: /lidl/i, index: 0.97, color: "#0050aa" },
  { key: "aldi", name: "Aldi", match: /aldi/i, index: 0.97, color: "#00205b" },
  { key: "mercadona", name: "Mercadona", match: /mercadona/i, index: 1.0, color: "#00843d" },
  { key: "ahorramas", name: "Ahorramas", match: /ahorram/i, index: 1.01, color: "#e30613" },
  { key: "dia", name: "Dia", match: /\bdia\b|dia%|la plaza/i, index: 1.02, color: "#e3001b" },
  { key: "family", name: "Family Cash", match: /family ?cash/i, index: 0.96, color: "#e4002b" },
  { key: "carrefour", name: "Carrefour", match: /carrefour/i, index: 1.03, color: "#004e9f" },
  { key: "consum", name: "Consum", match: /consum/i, index: 1.05, color: "#f39200" },
  { key: "gadis", name: "Gadis", match: /gadis/i, index: 1.05, color: "#e2231a" },
  { key: "coviran", name: "Covirán", match: /covir/i, index: 1.06, color: "#d7141a" },
  { key: "eroski", name: "Eroski", match: /eroski/i, index: 1.08, color: "#e30613" },
  { key: "caprabo", name: "Caprabo", match: /caprabo/i, index: 1.08, color: "#e2001a" },
  { key: "bonpreu", name: "Bonpreu", match: /bonpreu|esclat/i, index: 1.08, color: "#e4032e" },
  { key: "bm", name: "BM", match: /^bm\b|bm supermercados/i, index: 1.1, color: "#00965e" },
  { key: "spar", name: "Spar", match: /spar/i, index: 1.1, color: "#e1251b" },
  { key: "hipercor", name: "Hipercor", match: /hipercor|supercor|corte ingl/i, index: 1.18, color: "#00843d" },
];
const DEFAULT_SUPERMARKET_INDEX = 1.05; // súper de barrio o cadena desconocida

/* Emoji para cada alimento en la lista de la compra. */
const FOOD_EMOJI = {
  pollo_pechuga: "🍗", pollo_muslo: "🍗", pavo_filete: "🦃", ternera_picada: "🥩", lomo_cerdo: "🥓",
  salmon: "🐟", merluza: "🐟", gambas: "🦐", atun_lata: "🥫",
  huevos: "🥚", leche_semi: "🥛", yogur_griego: "🥣", yogur_natural: "🥣", queso_fresco: "🧀", queso_curado: "🧀", claras_huevo: "🥚", yogur_soja: "🥣",
  arroz: "🍚", pasta: "🍝", avena: "🌾", quinoa: "🌾", lentejas: "🫘", garbanzos: "🫘", pan_integral: "🍞",
  aceite_oliva: "🫒", almendras: "🌰", crema_cacahuete: "🥜", tofu: "⬜", soja_texturizada: "🫘", harina_garbanzo: "🫘", tempeh: "🟫", seitan: "🥩", edamame: "🫛", bebida_soja: "🥛", miel: "🍯",
  platano: "🍌", manzana: "🍎", aguacate: "🥑", tomate: "🍅", brocoli: "🥦", espinacas: "🥬", pimiento: "🫑",
  cebolla: "🧅", limon: "🍋", ajo: "🧄", lechuga: "🥬", calabacin: "🥒", zanahoria: "🥕", patata: "🥔", boniato: "🍠",
};
const SECTION_STYLE = {
  "Carnicería": { emoji: "🥩", color: "rose" },
  "Pescadería": { emoji: "🐟", color: "purple" },
  "Lácteos y huevos": { emoji: "🥛", color: "amber" },
  "Despensa": { emoji: "🥫", color: "coral" },
  "Frutería": { emoji: "🍎", color: "green" },
};
