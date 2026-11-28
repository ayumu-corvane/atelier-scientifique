import React, {useState} from 'react';
import {Atom,Orbit,Rocket,Calculator,Shapes,Cog,Bot,Palette,BookOpen,FlaskConical,Dna,Leaf,CircuitBoard,Ruler,DraftingCompass,Telescope,Brain,Code2,Music2,Feather,Landmark,Waves,ChevronRight,Menu,X,Lightbulb,Compass,PanelLeftClose,PanelLeftOpen,ArrowLeft,Search,BookMarked,Layers,Microscope,Workflow,Globe2,ExternalLink,GraduationCap,MessageCircleQuestion,Plus,Sparkles,Send,MessageSquare,Trash2,Settings2,Save} from 'lucide-react';

const groups=[
{title:'PHYSICAL SCIENCES',items:[['Theoretical Physics',Atom],['Quantum Physics',Waves],['Classical Physics',Orbit],['Particle Physics',Atom],['Nuclear Physics',Atom],['Chemistry',FlaskConical]]},
{title:'SPACE & FLIGHT',items:[['Aerospace Engineering',Rocket],['Astrophysics',Telescope],['Astronomy',Orbit],['Orbital Mechanics',Orbit],['Astronautics',Rocket],['Planetary Science',Compass]]},
{title:'MATHEMATICS',items:[['Mathematics',Calculator],['Geometry',Shapes],['Algebra',Calculator],['Calculus',Waves],['Number Theory',Calculator],['Topology',Shapes]]},
{title:'ENGINEERING & MAKING',items:[['Mechanics',Cog],['Mechatronics',Bot],['Robotics',Bot],['Mechanical Engineering',Cog],['Electrical Engineering',CircuitBoard],['Electronics',CircuitBoard],['Materials Science',FlaskConical],['Architecture',DraftingCompass],['Industrial Design',Ruler]]},
{title:'LIFE & EARTH',items:[['Biology',Dna],['Biotechnology',Dna],['Ecology',Leaf],['Earth Sciences',Landmark],['Oceanography',Waves],['Neuroscience',Brain]]},
{title:'COMPUTING & LOGIC',items:[['Computer Science',Code2],['Artificial Intelligence',Brain],['Programming',Code2],['Information Theory',CircuitBoard]]},
{title:'ARTS & HUMANITIES',items:[['Arts',Palette],['Stories',BookOpen],['Literature',Feather],['Music',Music2],['Philosophy',Brain],['History',Landmark],['Linguistics',Feather],['Visual Design',Palette]]},
{title:'MIND, BEHAVIOUR & SOCIETY',items:[['Psychology',Brain],['Cognitive Science',Brain],['Social Psychology',Brain],['Behavioural Science',Brain],['Neuropsychology',Brain],['Psycholinguistics',Feather],['Sociology',Landmark],['Anthropology',Landmark],['Archaeology',Landmark],['Political Science',Landmark],['International Relations',Landmark],['Public Policy',Landmark],['Law',Landmark],['Economics',Calculator],['Behavioural Economics',Calculator],['Ethics',Brain],['Criminology',Landmark]]},
{title:'FASHION, CHARACTER & DESIGN',items:[['Fashion Design',Palette],['Clothing Design',Palette],['Fashion Illustration',Feather],['Patternmaking',Ruler],['Garment Construction',Cog],['Textile Science',FlaskConical],['Costume Design',Palette],['Costume History',BookOpen],['Character Design',Palette],['Creature Design',Dna],['Concept Art',Palette],['Worldbuilding',BookOpen],['Graphic Design',Palette],['Typography',Feather],['Product Design',DraftingCompass],['Experience Design',Brain],['Interior Design',DraftingCompass],['Animation',Music2]]},
{title:'EARTH, MAPS & ENVIRONMENT',items:[['Geology',FlaskConical],['Physical Geography',Compass],['Human Geography',Landmark],['Cartography',Compass],['Geophysics',Atom],['Geochemistry',FlaskConical],['Mineralogy',Shapes],['Crystallography',Shapes],['Volcanology',FlaskConical],['Seismology',Waves],['Glaciology',Waves],['Paleontology',Dna],['Speleology',Compass],['Oceanography',Waves],['Limnology',Waves],['Meteorology',Waves],['Climatology',Leaf],['Soil Science',Leaf],['Hydrology',Waves],['Remote Sensing',Telescope],['Geodesy',Ruler],['Ichnology',Dna]]},
{title:'SPORT, MOVEMENT & PERFORMANCE',items:[['Sports Science',Waves],['Biomechanics',Cog],['Kinesiology',Brain],['Exercise Physiology',Dna],['Sports Psychology',Brain],['Motor Control',Cog],['Sports Analytics',Calculator],['Game Strategy',Shapes],['Coaching Science',Brain],['Human Performance',Brain]]},
{title:'INVENTION, PROJECTS & ENTERPRISE',items:[['Inventions',Lightbulb],['Personal Projects',Cog],['Research Projects',FlaskConical],['Prototyping',DraftingCompass],['Entrepreneurship',Landmark],['Marketing',Palette],['Brand Strategy',Palette],['Market Research',Calculator],['Product Management',Cog],['Project Management',Ruler],['Innovation Studies',Lightbulb],['Systems Thinking',Orbit],['Design Thinking',Brain],['Operations Research',Calculator],['Decision Science',Brain],['Game Theory',Shapes],['Risk Analysis',Calculator]]},
{title:'RARE & SPECIALIST FIELDS',items:[['Tribology',Cog],['Horology',Cog],['Metrology',Ruler],['Ergonomics',Brain],['Biomimicry',Leaf],['Mycology',Dna],['Bryology',Leaf],['Palynology',FlaskConical],['Entomology',Dna],['Herpetology',Dna],['Ornithology',Dna],['Ethology',Brain],['Chronobiology',Orbit],['Astrobiology',Telescope],['Heliophysics',Atom],['Plasma Physics',Atom],['Fluid Dynamics',Waves],['Acoustics',Waves],['Optics',Atom],['Haptics',Brain],['Semiotics',Feather],['Etymology',Feather],['Phonetics',Music2],['Epigraphy',BookOpen],['Numismatics',Shapes],['Heraldry',Shapes],['Palaeography',BookOpen],['Thanatology',Brain],['Futurology',Orbit],['Memetics',Brain],['Information Science',Code2],['Cybernetics',Bot],['Control Theory',Cog],['Reliability Engineering',Cog],['Nuclear Engineering',Atom],['Forensic Science',FlaskConical],['Conservation Science',Leaf],['Science of Science',Calculator]]}
];

const profiles={
'PHYSICAL SCIENCES':{
intro:'The physical sciences investigate the non-living natural world: matter, energy, forces, fields, and the rules that connect them.',
questions:['What is the system made of, and how is it organised?','Which quantities can be measured, and how are they related?','What changes when conditions or scales change?','Which model best explains the observations, and where does it fail?'],
concepts:['Measurement, units and uncertainty','Models, laws and mathematical relationships','Matter, energy and interactions','Structure, symmetry and conservation','Evidence, reproducibility and experimental design'],
methods:['Controlled experiments and precise measurement','Mathematical modelling and dimensional analysis','Data analysis, graphing and uncertainty estimates','Simulation, prediction and comparison with observations'],
tools:['Scientific calculator and graphing tools','Laboratory glassware and measurement instruments','Sensors, data loggers and simulation software','Notebooks, spreadsheets and plotting tools'],
uses:['Materials and energy technologies','Medicine, electronics and communications','Climate, planetary and fundamental research','Industrial testing and scientific instrumentation'],
ideas:['Build a measurement experiment and quantify its uncertainty.','Model a physical system, then compare the prediction with real observations.','Investigate how changing one variable affects a measurable outcome.'],
resources:[['OpenStax science textbooks','https://openstax.org/'],['MIT OpenCourseWare','https://ocw.mit.edu/'],['PhET interactive simulations','https://phet.colorado.edu/']]
},
'SPACE & FLIGHT':{
intro:'Space and flight disciplines study motion beyond and within atmospheres, spacecraft, planets, stars, and the engineering that makes exploration possible.',
questions:['How do objects move under gravity and other forces?','How do we infer the properties of distant objects?','How can a vehicle survive, navigate and operate in a harsh environment?','What can we observe, and what remains uncertain?'],
concepts:['Gravity, orbits and trajectories','Radiation, spectra and electromagnetic observation','Propulsion, structures and thermal environments','Planetary systems, stars and cosmic evolution','Navigation, control and mission design'],
methods:['Observation and analysis of astronomical data','Trajectory calculation and numerical simulation','Systems engineering and design trade-offs','Remote sensing and interpretation of spectra'],
tools:['Star charts and planetarium software','CAD and engineering simulation','Telescopes, cameras and spectrometers','Orbit visualisers and numerical notebooks'],
uses:['Satellite communications and navigation','Earth observation and weather monitoring','Space science, exploration and planetary defence','Aircraft, launch vehicles and mission operations'],
ideas:['Compare the orbital paths of two bodies using a simple model.','Design a paper mission concept with objectives, constraints and instruments.','Use public astronomy data to investigate a star or planetary system.'],
resources:[['NASA learning resources','https://www.nasa.gov/learning-resources/'],['ESA education','https://www.esa.int/Education'],['NASA Eyes','https://eyes.nasa.gov/']]
},
'MATHEMATICS':{
intro:'Mathematics studies patterns, quantities, structures, spaces and change. It builds precise languages for reasoning, proof and modelling.',
questions:['What is being assumed, and what can be proved from it?','Does a pattern continue, and under which conditions?','Can the problem be represented in another mathematical form?','What changes if the dimensions, constraints or axioms change?'],
concepts:['Logic, sets, definitions and proof','Functions, relations and transformations','Structure, symmetry and invariants','Continuity, limits and change','Counting, probability and optimisation'],
methods:['Constructing proofs and counterexamples','Algebraic manipulation and geometric reasoning','Abstraction, generalisation and pattern finding','Numerical approximation and computational experiments'],
tools:['Graph paper, compass and ruler','Scientific or graphing calculator','Computer algebra and geometry software','Programming notebooks for numerical exploration'],
uses:['Physics, engineering and computer science','Cryptography, finance and statistics','Architecture, logistics and optimisation','Modelling in biology, economics and social science'],
ideas:['Find several proofs of one geometric statement.','Investigate a sequence, conjecture a rule and try to disprove it.','Create a visual model of a mathematical object or transformation.'],
resources:[['Khan Academy mathematics','https://www.khanacademy.org/math'],['MIT OpenCourseWare','https://ocw.mit.edu/'],['NRICH mathematics','https://nrich.maths.org/']]
},
'ENGINEERING & MAKING':{
intro:'Engineering turns scientific understanding and human needs into systems, machines, structures and products that work under real constraints.',
questions:['What problem should the design solve, and for whom?','Which forces, materials and mechanisms govern its behaviour?','How will it fail, and how can it be tested safely?','What trade-offs exist between cost, reliability, complexity and sustainability?'],
concepts:['Requirements, constraints and specifications','Forces, energy, motion and mechanisms','Materials, tolerances and manufacturing','Feedback, control and system integration','Reliability, safety and lifecycle thinking'],
methods:['Sketching, modelling and prototyping','Calculation, simulation and design iteration','Testing, measurement and failure analysis','Technical documentation and peer review'],
tools:['Hand tools and workshop measurement tools','CAD, diagrams and simulation software','Prototyping materials and basic test rigs','Microcontrollers and sensors where appropriate'],
uses:['Machines, vehicles and infrastructure','Medical devices and assistive technology','Automation, robotics and manufacturing','Energy systems and sustainable products'],
ideas:['Design a mechanism that performs a useful everyday task.','Build a small prototype, define success criteria and test it repeatedly.','Compare two materials or mechanisms against the same design requirements.'],
resources:[['MIT OpenCourseWare engineering','https://ocw.mit.edu/'],['Engineering LibreTexts','https://eng.libretexts.org/'],['NASA systems engineering resources','https://www.nasa.gov/reference/']]
},
'LIFE & EARTH':{
intro:'Life and Earth sciences explore living systems, their histories, interactions and environments, from cells and organisms to ecosystems and oceans.',
questions:['What structures and processes make this system function?','How does it interact with its environment?','What evidence reveals its history or relationships?','How does it respond to change across different scales?'],
concepts:['Cells, organisms and biological organisation','Evolution, heredity and variation','Energy, matter and ecological cycles','Earth systems, deep time and environmental change','Observation, classification and causal inference'],
methods:['Field observation, sampling and classification','Microscopy and laboratory investigation','Comparative analysis and ecological surveys','Mapping, modelling and statistical interpretation'],
tools:['Microscope, hand lens and field notebook','Sampling and measurement instruments','Maps, GIS and environmental datasets','Safe lab equipment and data analysis software'],
uses:['Conservation, agriculture and public health','Biotechnology and medicine','Environmental monitoring and resource management','Understanding biodiversity and planetary change'],
ideas:['Create a field guide to organisms or landforms in a local area.','Map a small ecosystem and investigate relationships within it.','Compare published datasets to identify a long-term environmental pattern.'],
resources:[['Smithsonian Learning Lab','https://learninglab.si.edu/'],['USGS science resources','https://www.usgs.gov/'],['NASA Earth Observatory','https://earthobservatory.nasa.gov/']]
},
'COMPUTING & LOGIC':{
intro:'Computing and logic study information, algorithms, formal reasoning and the design of systems that process data or automate tasks.',
questions:['How can the problem be represented precisely?','What is the simplest correct algorithm?','How do time, memory and scale affect the solution?','How can correctness, security and reliability be evaluated?'],
concepts:['Algorithms, data structures and abstraction','Logic, computation and formal languages','Information representation and complexity','Networks, systems and software architecture','Testing, security and responsible computing'],
methods:['Decomposition and algorithm design','Pseudocode, implementation and debugging','Testing with edge cases and formal reasoning','Benchmarking and analysing complexity'],
tools:['A code editor and version control','Terminal, debugger and test framework','Spreadsheets, notebooks and visualisers','Documentation and system diagrams'],
uses:['Scientific computing and data analysis','Communication networks and software','Automation, simulation and artificial intelligence','Security, accessibility and digital infrastructure'],
ideas:['Write a small program that solves a real, clearly defined problem.','Compare two algorithms on the same input and explain the trade-off.','Design a data structure or visual explanation for a complex concept.'],
resources:[['CS50','https://cs50.harvard.edu/'],['freeCodeCamp','https://www.freecodecamp.org/'],['Computer Science Field Guide','https://csfieldguide.org.nz/']]
},
'ARTS & HUMANITIES':{
intro:'Arts and humanities investigate human expression, meaning, language, history, imagination and the ways people interpret the world.',
questions:['What meaning is being communicated, and to whom?','How does historical or cultural context change interpretation?','Which choices shape the form, style or argument?','How can an interpretation be supported with evidence?'],
concepts:['Form, structure, style and interpretation','Context, culture, identity and memory','Language, symbols, narrative and rhetoric','Aesthetic judgement and critical analysis','Sources, perspective and historical evidence'],
methods:['Close reading, listening and visual analysis','Research, source criticism and contextual study','Creative experimentation and revision','Argument, interpretation and critique'],
tools:['Sketchbook, notebook and reference archive','Recording, editing or notation software','Libraries, archives and primary sources','Presentation and creative production tools'],
uses:['Education, communication and publishing','Museums, cultural heritage and archives','Media, performance and creative industries','Public debate and understanding society'],
ideas:['Create a work that interprets the same theme in two different forms.','Analyse an object, text or artwork through its historical context.','Build a small annotated archive around a question you care about.'],
resources:[['The Met Open Access','https://www.metmuseum.org/art/collection'],['Project Gutenberg','https://www.gutenberg.org/'],['Stanford Encyclopedia of Philosophy','https://plato.stanford.edu/']]
},
'MIND, BEHAVIOUR & SOCIETY':{
intro:'These fields investigate minds, behaviour, relationships, institutions and societies. They use evidence to understand individuals and collective life.',
questions:['How do people think, learn, decide and behave?','How do culture, institutions and environments shape action?','Which explanations are supported by evidence, and what are their limits?','How can research respect people, privacy and informed consent?'],
concepts:['Research design, variables and measurement','Cognition, emotion, learning and development','Groups, culture, institutions and social structures','Power, governance, rights and public policy','Bias, ethics, evidence and competing explanations'],
methods:['Surveys, interviews and observational research','Experiments and statistical analysis','Historical, comparative and archival research','Policy analysis and careful evaluation of sources'],
tools:['Research notebooks and reference managers','Survey and data-analysis tools','Public datasets and archival collections','Interview protocols and ethical review principles'],
uses:['Education, health and community services','Public policy, law and governance','Organisations, economics and communication','Conflict analysis, social research and human rights'],
ideas:['Analyse a public policy question using evidence from multiple perspectives.','Compare how two societies approach the same institution or social issue.','Design an ethical, anonymous observation or survey plan without collecting sensitive data.'],
resources:[['Our World in Data','https://ourworldindata.org/'],['APA topic resources','https://www.apa.org/topics'],['Stanford Encyclopedia of Philosophy','https://plato.stanford.edu/']]
},
'FASHION, CHARACTER & DESIGN':{
intro:'Design disciplines shape visual identity, clothing, characters, objects and experiences. They combine observation, aesthetics, function, culture and material decisions.',
questions:['Who or what is being designed, and for what context?','What story, function or identity must the design communicate?','How do silhouette, proportion, colour, material and detail work together?','How can the design be tested, revised and made responsibly?'],
concepts:['Visual language, composition and hierarchy','Form, proportion, silhouette and anatomy','Colour, texture, material and surface','Function, user needs and design constraints','Cultural context, symbolism and visual storytelling'],
methods:['Reference research and visual analysis','Thumbnail sketches, iteration and critique','Pattern drafting, draping or 3D blocking where relevant','Prototyping, material testing and presentation'],
tools:['Sketchbook and reference boards','Drawing, illustration and layout software','Measuring tools, fabric samples and pattern paper','3D modelling or animation tools where relevant'],
uses:['Clothing, costume and textile industries','Games, animation, film and publishing','Product, graphic and experience design','Theatre, exhibitions and visual communication'],
ideas:['Design a coherent mini collection around a clear concept and practical constraints.','Create a character sheet showing silhouette, expressions, clothing and turnarounds.','Redesign an everyday object for a specific user and explain every design choice.'],
resources:[['The Fashion and Textile Museum','https://fashiontextilemuseum.org/'],['The Metropolitan Museum Costume Institute','https://www.metmuseum.org/about-the-met/curatorial-departments/the-costume-institute'],['Blender learning resources','https://www.blender.org/support/tutorials/']]
},
'EARTH, MAPS & ENVIRONMENT':{
intro:'Earth and environmental disciplines examine the planet as a changing system: rocks, landforms, water, atmosphere, climate, ecosystems and spatial patterns.',
questions:['What process formed this landscape or material?','How do water, air, rock and life interact here?','What can maps, samples and measurements reveal over time?','How do natural processes and human activity affect one another?'],
concepts:['Earth materials, minerals and the rock cycle','Plate tectonics, deep time and landform development','Atmosphere, climate and the water cycle','Spatial scale, maps, coordinates and remote sensing','Hazards, resources and environmental change'],
methods:['Field mapping, sampling and observation','Stratigraphic and mineral identification','GIS, satellite imagery and spatial analysis','Time-series analysis and physical modelling'],
tools:['Geological hammer and hand lens, used with supervision','Compass, maps and field notebook','GIS and remote-sensing software','Weather, water and environmental datasets'],
uses:['Natural hazard assessment and preparedness','Water, soil and resource management','Climate research and environmental planning','Urban planning, conservation and exploration'],
ideas:['Create a geological or landform map of a familiar area using public sources.','Compare satellite images of a landscape across different years.','Build a model explaining one Earth process and identify its limitations.'],
resources:[['US Geological Survey','https://www.usgs.gov/'],['NASA Earth Observatory','https://earthobservatory.nasa.gov/'],['British Geological Survey','https://www.bgs.ac.uk/']]
},
'SPORT, MOVEMENT & PERFORMANCE':{
intro:'Sport and movement sciences examine how bodies move, adapt, learn skills and perform, combining biology, mechanics, psychology and data.',
questions:['Which physical and cognitive factors influence a movement?','How do technique, environment and equipment affect performance?','How can movement be measured fairly and reliably?','How can training and participation support long-term wellbeing and safety?'],
concepts:['Anatomy, physiology and biomechanics','Motor learning, coordination and control','Energy systems and adaptation','Motivation, attention and team dynamics','Measurement, statistics and performance analysis'],
methods:['Movement observation and video analysis','Biomechanical modelling and measurement','Performance data analysis','Evidence-based coaching and skill assessment'],
tools:['Video analysis and timing tools','Motion tracking and measurement equipment','Spreadsheets and statistical software','Anatomy and biomechanics references'],
uses:['Coaching, physical education and sport science','Accessible equipment and movement design','Injury prevention and rehabilitation research','Performance analysis and sports technology'],
ideas:['Analyse the mechanics of a simple sporting movement using safe video observation.','Create a fair performance-tracking dashboard using sample or public data.','Compare how equipment design changes the mechanics of a movement.'],
resources:[['OpenStax Anatomy & Physiology','https://openstax.org/details/books/anatomy-and-physiology-2e'],['The Conversation: sport','https://theconversation.com/global/topics/sport-107'],['Khan Academy biology','https://www.khanacademy.org/science/biology']]
},
'INVENTION, PROJECTS & ENTERPRISE':{
intro:'These disciplines turn observations and opportunities into plans, prototypes, organisations and useful products through research, strategy and iteration.',
questions:['What need, opportunity or problem is worth addressing?','Who is affected, and what evidence supports the idea?','What is the smallest useful test of the concept?','How will success, cost, impact and risk be evaluated?'],
concepts:['Problem framing and stakeholder needs','Value, feasibility and constraints','Research, experimentation and validation','Planning, resources and project risk','Communication, markets and ethical impact'],
methods:['Interviews and desk research','Idea generation and concept selection','Prototyping and iterative testing','Roadmaps, budgets and measurable objectives'],
tools:['Project boards and planning documents','Spreadsheets and simple data visualisation','Sketches, mock-ups and prototypes','Feedback forms and presentation tools'],
uses:['New products, services and social ventures','Research programmes and creative projects','Operations, logistics and organisational change','Marketing, communication and product strategy'],
ideas:['Turn an everyday inconvenience into a researched design brief.','Plan a small project with milestones, constraints and success criteria.','Test two alternative concepts with a clear, fair evaluation method.'],
resources:[['Strategyzer resources','https://www.strategyzer.com/'],['MIT OpenCourseWare entrepreneurship','https://ocw.mit.edu/'],['IDEO Design Kit','https://www.designkit.org/']]
},
'RARE & SPECIALIST FIELDS':{
intro:'Specialist fields investigate focused questions that often sit between larger disciplines. Their unusual names can open doors to surprisingly broad areas of research.',
questions:['What precise phenomenon does this field isolate and study?','Which neighbouring disciplines provide its methods or theory?','What evidence or instruments make the phenomenon observable?','What open questions remain because the field is difficult to measure or access?'],
concepts:['Precise definitions and specialised vocabulary','The parent disciplines and foundational principles','Measurement, classification and evidence','Historical development of the field','Current research questions and limitations'],
methods:['Focused literature searches and source evaluation','Specialist observation, measurement or classification','Cross-disciplinary comparison','Small models, simulations and annotated case studies'],
tools:['Field-specific reference works and databases','Measurement or observation instruments where relevant','Research notebooks and citation managers','Data visualisation and modelling tools'],
uses:['Specialist research and advanced engineering','Conservation, heritage and scientific measurement','Interdisciplinary innovation','Developing new methods and refining existing knowledge'],
ideas:['Create a one-page field guide explaining a rare discipline to a curious beginner.','Find a real-world object or phenomenon that illustrates the field and analyse it.','Trace the field’s connections to three seemingly unrelated disciplines.'],
resources:[['Google Scholar','https://scholar.google.com/'],['Directory of Open Access Journals','https://doaj.org/'],['Internet Archive','https://archive.org/']]
}
};

const specific={
'Psychology':'Psychology is the scientific study of mind and behaviour, including how people perceive, learn, feel, develop and act in different contexts.',
'Geology':'Geology studies Earth’s materials, structure, history and the processes that shape the planet across immense spans of time.',
'Political Science':'Political science examines power, institutions, political behaviour, public decisions and the ideas that shape how societies govern themselves.',
'Fashion Design':'Fashion design develops clothing concepts by balancing silhouette, material, construction, function, identity and cultural context.',
'Character Design':'Character design creates visually readable characters whose appearance, shape language, clothing and details communicate identity and story.',
'Astrophysics':'Astrophysics applies physical principles to understand stars, galaxies, planets, compact objects and the evolution of the universe.',
'Theoretical Physics':'Theoretical physics develops mathematical models and conceptual frameworks to explain physical phenomena and predict how nature behaves.',
'Mechanics':'Mechanics studies how forces affect bodies and systems, including equilibrium, motion, deformation and energy transfer.',
'Robotics':'Robotics combines mechanics, electronics, control and computation to create machines that sense, decide and act in the physical world.',
'Cartography':'Cartography is the art and science of representing spatial information through maps, symbols, projections and visual design.',
'Marketing':'Marketing studies how organisations understand audiences, communicate value, build relationships and evaluate the impact of products or services.',
'Biomimicry':'Biomimicry studies strategies found in living systems and uses those principles as inspiration for human design and engineering.',
'Horology':'Horology is the study and practice of timekeeping, including the design, construction, history and precision of clocks and watches.',
'Tribology':'Tribology studies friction, wear and lubrication wherever surfaces interact in relative motion.',
'Crystallography':'Crystallography studies the arrangement of atoms in crystalline materials and how that structure determines their properties.',
'Seismology':'Seismology studies earthquakes and seismic waves to understand Earth’s interior, tectonic processes and ground motion.',
'Volcanology':'Volcanology investigates volcanoes, magma, eruptions and the geological processes that move material from Earth’s interior to its surface.',
'Mycology':'Mycology is the study of fungi, including their diversity, ecology, genetics, evolution and relationships with other organisms.',
'Palynology':'Palynology studies pollen, spores and other microscopic organic particles, often to reconstruct environments and investigate the past.',
'Numismatics':'Numismatics studies coins, currency and related objects as evidence of economics, politics, technology and culture.',
'Cybernetics':'Cybernetics studies communication, feedback and control in animals, machines and organisations.',
'Chronobiology':'Chronobiology investigates biological rhythms and how living systems organise processes across daily, seasonal and longer cycles.',
'Heliophysics':'Heliophysics studies the Sun and its influence throughout the solar system, including space weather and solar-terrestrial interactions.',
'Glaciology':'Glaciology studies glaciers, ice sheets, sea ice and the processes that govern frozen water and its environmental effects.',
'Speleology':'Speleology is the scientific study of caves, including their formation, physical environments, life and history.',
'Palaeography':'Palaeography studies historical handwriting and scripts to interpret, date and understand handwritten documents.',
'Epigraphy':'Epigraphy studies inscriptions carved or written on durable materials as historical and cultural evidence.',
'Metrology':'Metrology is the science of measurement: units, standards, calibration, uncertainty and the reliability of measured results.',
'Game Theory':'Game theory mathematically studies strategic situations in which the outcome for each participant depends on the choices of others.',
'Topology':'Topology studies properties of spaces that remain unchanged under continuous deformation, such as connectedness and holes.',
'Fluid Dynamics':'Fluid dynamics studies how liquids and gases move and how they interact with forces, surfaces and energy.'
};

const all=groups.flatMap(g=>g.items.map(([name,Icon])=>({name,Icon,group:g.title})));
const sectionNames=[['overview','FIELD GUIDE'],['foundations','FOUNDATIONS'],['branches','BRANCHES'],['methods','METHODS & TOOLS'],['applications','APPLICATIONS'],['questions','BIG QUESTIONS'],['projects','PROJECT STUDIO'],['connections','CONNECTIONS'],['pathway','LEARNING PATH'],['resources','RESOURCES']];
function Mark(){return <div className="mark"><b>A<span>/</span>S</b><small>ATELIER<br/>SCIENTIFIQUE</small></div>}
function Sidebar({selected,onSelect,open,onClose,hidden,assistantName}){const [query,setQuery]=useState('');const filtered=groups.map(g=>({...g,items:g.items.filter(([name])=>name.toLowerCase().includes(query.trim().toLowerCase()))})).filter(g=>g.items.length);return <><button className={open?'scrim show':'scrim'} onClick={onClose}/><aside className={`sidebar ${open?'opened':''} ${hidden?'sidebar-hidden':''}`}><div className="brand"><Mark/><button className="close" onClick={onClose}><X/></button></div><div className="caption">THE IDEA WORKSHOP</div><button className={'entry all '+(!selected?'active':'')} onClick={()=>{onSelect(null);onClose()}}><Lightbulb/><span>All disciplines</span><small>{all.length}</small></button><div className="discipline-search"><Search/><input aria-label="Search disciplines" placeholder="Search disciplines..." value={query} onChange={e=>setQuery(e.target.value)}/>{query&&<button aria-label="Clear search" onClick={()=>setQuery('')}>×</button>}</div><button className={"entry ai-entry "+(selected==="__ai__"?"active":"")} onClick={()=>{onSelect("__ai__");onClose()}}><Sparkles/><span>{assistantName||"Your Assistant"}</span><small>✳</small></button><div className="side-scroll">{filtered.length?filtered.map(g=><section className="group" key={g.title}><h3>{g.title}</h3>{g.items.map(([name,Icon])=><button key={name} className={'entry '+(selected===name?'active':'')} onClick={()=>{onSelect(name);onClose()}}><Icon/><span>{name}</span></button>)}</section>):<div className="no-results">No disciplines found</div>}</div><div className="side-foot"><i/> A space for curious minds</div></aside></>}
function InfoCard({title,items,icon:Icon}){return <article className="info-card"><div className="info-card-head">{Icon&&<Icon/>}<h3>{title}</h3></div><ul>{items.map((x,i)=><li key={i}>{x}</li>)}</ul></article>}
function ResourceLinks({items}){return <div className="resource-list">{items.map(([label,url])=><a key={label} href={url} target="_blank" rel="noreferrer">{label}<ExternalLink/></a>)}</div>}

function studioTemplate(selected, group){
  if(selected==='Character Design' || selected==='Creature Design' || selected==='Worldbuilding' || selected==='Stories' || selected==='Literature'){
    return {heading:selected==='Character Design'?'Character creator':'Story & character dossier',description:'Build a complete profile, keep the details together, and turn the entry into a visual dossier.',fields:[
      {key:'name',label:'Name',type:'text',placeholder:'Character name',required:true},
      {key:'portrait',label:'Portrait / reference image',type:'file'},
      {key:'age',label:'Age',type:'text',placeholder:'Age or age range'},
      {key:'birthday',label:'Birthday',type:'text',placeholder:'Day / month / year'},
      {key:'gender',label:'Gender',type:'text',placeholder:'How the character identifies'},
      {key:'nationality',label:'Nationality / origin',type:'text',placeholder:'Country, culture, fictional origin...'},
      {key:'languages',label:'Languages spoken',type:'text',placeholder:'Languages and fluency'},
      {key:'status',label:'Status / role',type:'text',placeholder:'Occupation, rank, role, current status...'},
      {key:'personality',label:'Personality',type:'textarea',placeholder:'Describe their temperament, habits, contradictions and how they behave around others.'},
      {key:'warmth',label:'Warmth',type:'range',min:0,max:10},
      {key:'confidence',label:'Confidence',type:'range',min:0,max:10},
      {key:'impulsivity',label:'Impulsivity',type:'range',min:0,max:10},
      {key:'sociability',label:'Sociability',type:'range',min:0,max:10},
      {key:'discipline',label:'Discipline',type:'range',min:0,max:10},
      {key:'likes',label:'Likes',type:'textarea',placeholder:'Little joys, favourite things, preferences...'},
      {key:'dislikes',label:'Dislikes',type:'textarea',placeholder:'Pet peeves, fears, things they avoid...'},
      {key:'style',label:'Style & appearance',type:'textarea',placeholder:'Silhouette, clothing, colours, features, accessories...'},
      {key:'backstory',label:'Backstory',type:'textarea',placeholder:'Where did they come from? What shaped them?'},
      {key:'family',label:'Family',type:'textarea',placeholder:'Parents, guardians, relatives, chosen family...'},
      {key:'siblings',label:'Siblings & their status',type:'textarea',placeholder:'Names, ages, relationships, whereabouts and current status...'},
      {key:'friends',label:'Friends',type:'textarea',placeholder:'Friends and the nature of each relationship...'},
      {key:'bestFriends',label:'Best friends',type:'textarea',placeholder:'Closest friends and why they matter...'},
      {key:'hobbies',label:'Hobbies & interests',type:'textarea',placeholder:'What do they do in their free time?'},
      {key:'skills',label:'Skills & abilities',type:'textarea',placeholder:'Talents, expertise, strengths and limitations...'},
      {key:'isOC',label:'Is this an original character (OC)?',type:'select',options:['Yes','No','Inspired by an existing character']},
      {key:'universeType',label:'Belongs to a...',type:'select',options:['Original universe','Novel','Manga','Anime / animation','Comic','Game','Film / series','Roleplay universe','Other','Not decided']},
      {key:'universe',label:'Story / universe title',type:'text',placeholder:'Which story, manga, novel, animation, etc.?'},
      {key:'notes',label:'Random notes',type:'textarea',placeholder:'Loose details, quotes, secrets, unfinished ideas...'}
    ]};
  }
  if(group==='FASHION, CHARACTER & DESIGN'){
    return {heading:'Design brief',description:'Develop a design concept with a clear purpose, visual language and material direction.',fields:[
      {key:'title',label:'Design / collection name',type:'text',required:true,placeholder:'Give this concept a name'},
      {key:'format',label:'What are you designing?',type:'select',options:['Clothing item','Outfit','Collection','Costume','Accessory','Creature','Visual identity','Object / product','Other']},
      {key:'purpose',label:'Concept & purpose',type:'textarea',placeholder:'What is it, who is it for, and what should it communicate?'},
      {key:'audience',label:'Intended wearer / audience',type:'text',placeholder:'Who is this designed for?'},
      {key:'silhouette',label:'Silhouette & structure',type:'textarea',placeholder:'Shape, proportions, fit, construction...'},
      {key:'palette',label:'Colour palette',type:'text',placeholder:'Colours and their roles'},
      {key:'materials',label:'Materials & textures',type:'textarea',placeholder:'Fabrics, finishes, textures, sustainability...'},
      {key:'details',label:'Details & features',type:'textarea',placeholder:'Closures, seams, pockets, motifs, accessories...'},
      {key:'references',label:'References & inspiration',type:'textarea',placeholder:'Art, history, culture, nature, architecture...'},
      {key:'image',label:'Upload design image',type:'file'},
      {key:'next',label:'Next steps',type:'textarea',placeholder:'Sketches, tests, pattern, prototype...'}
    ]};
  }
  if(group==='EARTH, MAPS & ENVIRONMENT' || selected==='Geology'){
    return {heading:'Field observation record',description:'Document a specimen, landform, map observation or environmental investigation.',fields:[
      {key:'title',label:'Record title / specimen name',type:'text',required:true,placeholder:'Name this observation'},
      {key:'location',label:'Location & date',type:'text',placeholder:'Where and when was it observed?'},
      {key:'subject',label:'Subject / classification',type:'text',placeholder:'Rock, mineral, landform, fossil, ecosystem...'},
      {key:'description',label:'Visible characteristics',type:'textarea',placeholder:'Colour, texture, shape, layers, scale, context...'},
      {key:'image',label:'Upload photograph / map',type:'file'},
      {key:'method',label:'Methods & instruments',type:'textarea',placeholder:'How was it observed or measured?'},
      {key:'evidence',label:'Evidence & measurements',type:'textarea',placeholder:'Record observations, measurements and uncertainty.'},
      {key:'interpretation',label:'Interpretation / hypothesis',type:'textarea',placeholder:'What might explain the observations?'},
      {key:'sources',label:'Sources & references',type:'textarea',placeholder:'Maps, papers, datasets, books...'},
      {key:'next',label:'Questions to investigate next',type:'textarea',placeholder:'What remains unknown?'}
    ]};
  }
  if(group==='MIND, BEHAVIOUR & SOCIETY'){
    return {heading:'Research & case study',description:'Plan an ethical, evidence-based investigation into a question about minds, behaviour or society.',fields:[
      {key:'title',label:'Study / case title',type:'text',required:true,placeholder:'Give your investigation a title'},
      {key:'question',label:'Research question',type:'textarea',placeholder:'What exactly do you want to understand?'},
      {key:'context',label:'Background & context',type:'textarea',placeholder:'What is already known? What context matters?'},
      {key:'perspectives',label:'Perspectives to compare',type:'textarea',placeholder:'Different theories, communities or viewpoints...'},
      {key:'method',label:'Research method',type:'select',options:['Literature review','Historical / archival analysis','Public dataset analysis','Anonymous survey plan','Interview plan','Comparative case study','Other']},
      {key:'evidence',label:'Evidence & sources',type:'textarea',placeholder:'Reliable sources, data and evidence...'},
      {key:'ethics',label:'Ethics & limitations',type:'textarea',placeholder:'Privacy, consent, bias, limitations. Avoid collecting sensitive personal data.'},
      {key:'findings',label:'Findings / reflections',type:'textarea',placeholder:'What does the evidence suggest?'},
      {key:'next',label:'Next questions',type:'textarea',placeholder:'What would you investigate next?'}
    ]};
  }
  if(group==='PHYSICAL SCIENCES' || group==='SPACE & FLIGHT' || group==='LIFE & EARTH' || group==='RARE & SPECIALIST FIELDS'){
    return {heading:'Research investigation',description:'Turn a scientific curiosity into a structured investigation with a question, model, evidence and conclusions.',fields:[
      {key:'title',label:'Investigation title',type:'text',required:true,placeholder:'Name your investigation'},
      {key:'question',label:'Research question',type:'textarea',placeholder:'What phenomenon are you investigating?'},
      {key:'hypothesis',label:'Hypothesis / prediction',type:'textarea',placeholder:'What do you expect, and why?'},
      {key:'background',label:'Scientific background',type:'textarea',placeholder:'Relevant concepts, equations and prior findings...'},
      {key:'variables',label:'Variables / conditions',type:'textarea',placeholder:'What changes, what is measured, what is controlled?'},
      {key:'method',label:'Method / model',type:'textarea',placeholder:'Describe the safe method, model or simulation.'},
      {key:'image',label:'Upload diagram / observation',type:'file'},
      {key:'data',label:'Data & observations',type:'textarea',placeholder:'Measurements, units, tables and uncertainty...'},
      {key:'analysis',label:'Analysis & interpretation',type:'textarea',placeholder:'What patterns do you see? Does the evidence support the hypothesis?'},
      {key:'sources',label:'Sources',type:'textarea',placeholder:'Books, papers, datasets and links...'},
      {key:'next',label:'Further questions',type:'textarea',placeholder:'What would you test or learn next?'}
    ]};
  }
  if(group==='ENGINEERING & MAKING' || group==='INVENTION, PROJECTS & ENTERPRISE'){
    return {heading:'Build & invention brief',description:'Define a useful goal, constraints, mechanism, prototype and test plan.',fields:[
      {key:'title',label:'Project / invention name',type:'text',required:true,placeholder:'Name your project'},
      {key:'problem',label:'Problem to solve',type:'textarea',placeholder:'What need or difficulty does this address?'},
      {key:'user',label:'Who is it for?',type:'text',placeholder:'Intended user or context'},
      {key:'principle',label:'Working principle / mechanism',type:'textarea',placeholder:'How should it work? What scientific principles apply?'},
      {key:'materials',label:'Materials & components',type:'textarea',placeholder:'Wood, paper, fabric, mechanisms, components...'},
      {key:'constraints',label:'Constraints & safety considerations',type:'textarea',placeholder:'Size, budget, available tools, safe use...'},
      {key:'image',label:'Upload sketch / prototype photo',type:'file'},
      {key:'steps',label:'Build stages',type:'textarea',placeholder:'Break the work into manageable stages.'},
      {key:'tests',label:'Testing & success criteria',type:'textarea',placeholder:'How will you know it works? What will you measure?'},
      {key:'improvements',label:'Iterations & improvements',type:'textarea',placeholder:'What changed after testing?'}
    ]};
  }
  if(group==='SPORT, MOVEMENT & PERFORMANCE'){
    return {heading:'Performance & analysis log',description:'Study a movement, strategy or sporting question through technique, observation and measurable evidence.',fields:[
      {key:'title',label:'Activity / analysis title',type:'text',required:true,placeholder:'Name this project'},
      {key:'question',label:'Question or objective',type:'textarea',placeholder:'What aspect of movement or performance are you studying?'},
      {key:'movement',label:'Movement / technique',type:'textarea',placeholder:'Describe the movement or strategy.'},
      {key:'principles',label:'Scientific principles',type:'textarea',placeholder:'Biomechanics, coordination, energy, decision-making...'},
      {key:'method',label:'Observation method',type:'textarea',placeholder:'Video analysis, published data, diagrams, measurements...'},
      {key:'findings',label:'Observations & analysis',type:'textarea',placeholder:'What patterns did you identify?'},
      {key:'image',label:'Upload diagram / reference',type:'file'},
      {key:'next',label:'Questions & next steps',type:'textarea',placeholder:'What would you examine next?'}
    ]};
  }
  return {heading:'Project brief',description:'Give your idea a clear identity, purpose, working plan and record of progress.',fields:[
    {key:'title',label:'Project title',type:'text',required:true,placeholder:'Name your project'},
    {key:'goal',label:'Goal / central idea',type:'textarea',placeholder:'What are you trying to explore, create or understand?'},
    {key:'context',label:'Background & inspiration',type:'textarea',placeholder:'What inspired this? What already exists?'},
    {key:'approach',label:'Approach / method',type:'textarea',placeholder:'How will you work on it?'},
    {key:'image',label:'Upload an image / reference',type:'file'},
    {key:'materials',label:'Tools, materials & sources',type:'textarea',placeholder:'What will you need?'},
    {key:'progress',label:'Progress & observations',type:'textarea',placeholder:'Record decisions and discoveries.'},
    {key:'next',label:'Next steps',type:'textarea',placeholder:'What will you do next?'}
  ]};
}
function DisciplinePage({selected,item,onBack}){
 const data=profiles[item.group]||profiles['RARE & SPECIALIST FIELDS'];
 const sibling=groups.find(g=>g.title===item.group)?.items.map(x=>x[0]).filter(x=>x!==selected).slice(0,8)||[];
 const intro=specific[selected]||`${selected} explores a focused area within ${item.group.toLowerCase()}, using its own questions, concepts and methods to understand a particular part of the world.`;
 const [activeTab,setActiveTab]=useState('guide');
 const [checked,setChecked]=useState([]);
 const [projects,setProjects]=useState(()=>{try{return JSON.parse(localStorage.getItem('ats-studio-'+selected)||'[]')}catch{return []}});
 React.useEffect(()=>{try{localStorage.setItem('ats-studio-'+selected,JSON.stringify(projects))}catch(error){console.warn('ATS studio storage limit reached',error)}},[selected,projects]);
 const [modalOpen,setModalOpen]=useState(false);
 const [draft,setDraft]=useState({});
 const [draftImage,setDraftImage]=useState('');
 const template=studioTemplate(selected,item.group);
 const toggle=(v)=>setChecked(old=>old.includes(v)?old.filter(x=>x!==v):[...old,v]);
 const openCreator=(idea='')=>{const initial={};const firstText=template.fields.find(f=>f.type==='textarea');if(idea&&firstText)initial[firstText.key]=idea;setDraft(initial);setDraftImage('');setModalOpen(true)};
 const updateDraft=(key,value)=>setDraft(old=>({...old,[key]:value}));
 const saveProject=()=>{const title=draft.name||draft.title||draft['projectTitle']||draft.question||'Untitled project';setProjects(old=>[{id:Date.now(),title,values:{...draft},image:draftImage},...old]);setModalOpen(false);setDraft({});setDraftImage('')};
 return <section className="discipline-page">
<div className="discipline-kicker"><span>ATS / FIELD GUIDE</span><span>FIELD {String(all.findIndex(x=>x.name===selected)+1).padStart(3,'0')} / {String(all.length).padStart(3,'0')}</span></div>
<div className="field-hero"><div className="field-hero-copy"><div className="eyebrow">— YOUR EXPLORATION STARTS HERE</div><div className="discipline-icon"><item.Icon/></div><h1>{selected}</h1><p>{intro}</p><div className="field-meta"><span>{item.group}</span><span>FIELD GUIDE · PROJECT SPACE</span></div></div><div className="discipline-art"><div className="art-ring ring-a"/><div className="art-ring ring-b"/><div className="art-core"><item.Icon/></div><span className="art-spark spark-a">✳</span><span className="art-spark spark-b">·</span><span className="art-label">A FIELD OF<br/>POSSIBILITY</span></div></div>
<nav className="field-nav field-tabs" aria-label="Discipline sections"><button type="button" className={activeTab==='guide'?'current':''} onClick={()=>setActiveTab('guide')}><BookOpen/> FIELD GUIDE</button><button type="button" className={activeTab==='projects'?'current':''} onClick={()=>setActiveTab('projects')}><Lightbulb/> PROJECT STUDIO</button><button type="button" className={activeTab==='resources'?'current':''} onClick={()=>setActiveTab('resources')}><BookMarked/> RESOURCES</button></nav>
<div className="field-content">{activeTab==='guide'&&<div className="field-guide-content">
<section id="field-overview" className="field-section"><div className="section-heading"><span>01 / THE BIG PICTURE</span><h2>What is {selected}?</h2><p>{intro} This guide is a structured starting map: use it to identify the questions that interest you, then follow the evidence into deeper study.</p></div><div className="field-highlight"><Lightbulb/><div><b>The central habit</b><p>Do not memorise terms in isolation. Ask what each idea explains, what evidence supports it, and what would change your conclusion.</p></div></div></section>
<section id="field-foundations" className="field-section"><div className="section-heading"><span>02 / BUILD YOUR BASE</span><h2>Foundations & key concepts</h2><p>The vocabulary and core ideas that help you read, think and ask better questions in this field.</p></div><InfoCard title="Concepts to understand" items={data.concepts} icon={BookMarked}/><div className="starter-check"><div className="starter-title"><GraduationCap/><b>Your foundation checklist</b><small>{checked.length}/{data.concepts.length} explored</small></div>{data.concepts.map((x,i)=><label key={x}><input type="checkbox" checked={checked.includes(x)} onChange={()=>toggle(x)}/><span>{x}</span></label>)}</div></section>
<section id="field-branches" className="field-section"><div className="section-heading"><span>03 / EXPLORE THE MAP</span><h2>Branches & specialisations</h2><p>Fields rarely exist as one single subject. These neighbouring areas give you different lenses on related questions.</p></div><div className="branch-grid">{sibling.map((x,i)=><button key={x} onClick={()=>window.dispatchEvent(new CustomEvent('ats-open-discipline',{detail:x}))}><span>0{i+1}</span><b>{x}</b><ChevronRight/></button>)}</div></section>
<section id="field-methods" className="field-section"><div className="section-heading"><span>04 / HOW THE WORK IS DONE</span><h2>Methods, techniques & tools</h2><p>Learn not only what specialists know, but how they produce and test that knowledge.</p></div><div className="info-grid"><InfoCard title="Methods of investigation" items={data.methods} icon={Workflow}/><InfoCard title="Tools & working materials" items={data.tools} icon={Microscope}/></div></section>
<section id="field-applications" className="field-section"><div className="section-heading"><span>05 / OUT IN THE WORLD</span><h2>Applications & real-world relevance</h2><p>Where ideas from {selected.toLowerCase()} can be used, and why the field matters beyond a textbook.</p></div><InfoCard title="Where this knowledge is used" items={data.uses} icon={Globe2}/></section>
<section id="field-questions" className="field-section"><div className="section-heading"><span>06 / THINK LIKE A RESEARCHER</span><h2>Questions worth investigating</h2><p>Use these as starting points for reading, discussion, experiments, models or independent research.</p></div><InfoCard title="Open questions" items={data.questions} icon={MessageCircleQuestion}/></section>
<section id="field-connections" className="field-section"><div className="section-heading"><span>08 / THINK ACROSS BOUNDARIES</span><h2>Connections to other disciplines</h2><p>Some of the most interesting discoveries happen where subjects overlap.</p></div><div className="connection-box"><div><Layers/><b>Related fields in this collection</b></div><div className="connection-tags">{sibling.slice(0,6).map(x=><button key={x} onClick={()=>window.dispatchEvent(new CustomEvent('ats-open-discipline',{detail:x}))}>{x}<ChevronRight/></button>)}</div><p>Try combining {selected.toLowerCase()} with mathematics, design, computing, history or philosophy. Ask what each discipline can reveal that the others cannot.</p></div></section>
<section id="field-pathway" className="field-section"><div className="section-heading"><span>08 / FROM CURIOUS TO CAPABLE</span><h2>A practical learning path</h2><p>A flexible sequence. Move at your own pace and return to earlier steps whenever a new question requires it.</p></div><div className="pathway"><div><span>01</span><section><b>Orient yourself</b><p>Learn the field’s purpose, vocabulary and major questions. Find one accessible overview and write down what you do not yet understand.</p></section></div><div><span>02</span><section><b>Build foundations</b><p>Study the prerequisite concepts and practise explaining them in your own words. Work through examples rather than only reading definitions.</p></section></div><div><span>03</span><section><b>Investigate</b><p>Choose a narrow question. Find trustworthy sources, compare explanations and keep track of evidence and uncertainty.</p></section></div><div><span>04</span><section><b>Create and communicate</b><p>Make a model, experiment, design, essay, map or prototype. Explain your process, limitations and what you would investigate next.</p></section></div></div></section></div>}{activeTab==='projects'&&<div className="field-tab-panel">
<section id="field-projects" className="field-section"><div className="studio-intro"><div className="section-heading"><span>07 / MAKE SOMETHING</span><h2>Your {selected} studio</h2><p>{template.description} Each entry gets its own tailored form instead of a generic notes box.</p></div><button className="studio-add" onClick={()=>openCreator()}><Plus/> CREATE NEW</button></div><div className="project-grid">{data.ideas.map((x,i)=><article className="project-card" key={x}><span>PROJECT 0{i+1}</span><p>{x}</p><button onClick={()=>openCreator(x)}>Use this idea <ChevronRight/></button></article>)}</div>
{projects.length===0?<div className="studio-empty"><div className="empty-mark"><Plus/></div><b>Your studio is waiting for its first creation.</b><p>Use a suggested idea or create a new {selected.toLowerCase()} entry. Your saved cards will appear here.</p><button onClick={()=>openCreator()}><Plus/> CREATE YOUR FIRST ENTRY</button></div>:<div className="saved-projects"><div className="saved-heading"><span>YOUR CREATIONS</span><b>{projects.length} {projects.length===1?'ENTRY':'ENTRIES'}</b></div><div className="saved-grid">{projects.map(project=><article className="saved-card" key={project.id}>{project.image&&<img src={project.image} alt={project.title}/>}<div className="saved-card-body"><span>{template.heading.toUpperCase()}</span><h3>{project.title}</h3>{template.fields.filter(f=>f.type!=='file'&&f.type!=='range'&&project.values[f.key]).slice(0,5).map(f=><p key={f.key}><b>{f.label}:</b> {project.values[f.key]}</p>)}{template.fields.some(f=>f.type==='range')&&<div className="personality-mini">{template.fields.filter(f=>f.type==='range').map(f=><div key={f.key}><span>{f.label}</span><i><b style={{width:(Number(project.values[f.key]??5)*10)+'%'}}/></i></div>)}</div>}<button onClick={()=>setProjects(old=>old.filter(x=>x.id!==project.id))}>REMOVE ENTRY</button></div></article>)}</div></div>}
</section></div>}{activeTab==='resources'&&<div className="field-tab-panel">
<section id="field-resources" className="field-section"><div className="section-heading"><span>10 / GO FURTHER</span><h2>Learning resources & research</h2><p>Start with reliable educational material, then move toward specialist books, papers, databases and professional organisations.</p></div><ResourceLinks items={data.resources}/><div className="research-note"><BookOpen/><p><b>Research tip</b> When you find a claim, trace it to its original source if possible. Check who produced it, when it was published, what evidence it uses and whether other reliable sources agree.</p></div></section>
</div>}</div>
{modalOpen&&<div className="studio-overlay" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setModalOpen(false)}}><section className="studio-modal" role="dialog" aria-modal="true" aria-labelledby="studio-modal-title"><header><div><span>ATS / PROJECT STUDIO</span><h2 id="studio-modal-title">{template.heading}</h2><p>{template.description}</p></div><button className="studio-close" aria-label="Close creator" onClick={()=>setModalOpen(false)}><X/></button></header><div className="studio-form">
{template.fields.map(field=><label className={field.type==='textarea'?'studio-field wide':field.type==='range'?'studio-field range-field':'studio-field'} key={field.key}><span>{field.label}{field.required?' *':''}</span>{field.type==='textarea'?<textarea value={draft[field.key]||''} placeholder={field.placeholder} onChange={e=>updateDraft(field.key,e.target.value)}/>:field.type==='select'?<select value={draft[field.key]||''} onChange={e=>updateDraft(field.key,e.target.value)}><option value="">Choose...</option>{field.options.map(option=><option key={option}>{option}</option>)}</select>:field.type==='range'?<div className="range-control"><input type="range" min={field.min} max={field.max} value={draft[field.key]??5} onChange={e=>updateDraft(field.key,e.target.value)}/><b>{draft[field.key]??5}/10</b></div>:field.type==='file'?<div className="upload-control"><input type="file" accept="image/*" onChange={e=>{const file=e.target.files?.[0];if(file){const reader=new FileReader();reader.onload=()=>{const photo=new Image();photo.onload=()=>{const scale=Math.min(1,1000/Math.max(photo.width,photo.height));const canvas=document.createElement('canvas');canvas.width=Math.round(photo.width*scale);canvas.height=Math.round(photo.height*scale);canvas.getContext('2d').drawImage(photo,0,0,canvas.width,canvas.height);setDraftImage(canvas.toDataURL('image/jpeg',0.78))};photo.src=String(reader.result)};reader.readAsDataURL(file)}}}/>{draftImage&&<img src={draftImage} alt="Selected upload preview"/>}</div>:<input type="text" value={draft[field.key]||''} placeholder={field.placeholder||''} onChange={e=>updateDraft(field.key,e.target.value)}/>}</label>)}
</div><footer><span>* Required field</span><div><button className="studio-cancel" onClick={()=>setModalOpen(false)}>CANCEL</button><button className="studio-save" onClick={saveProject} disabled={!String(draft.name||draft.title||'').trim()}>CONFIRM & ADD TO STUDIO <Plus/></button></div></footer></section></div>}
<div className="discipline-bottom"><button className="back-link" onClick={onBack}><ArrowLeft/> Back to all disciplines</button><span>ATS · IMAGINE · EXPLORE · INVENT</span></div></section>}

function AssistantAvatar({settings={},className='ai-avatar'}){const style={background:settings.avatarBg||'#f0ebe2',color:settings.avatarColor||'#b77958',borderColor:settings.avatarColor||'#e3d8c9'};return <div className={className} style={style}>{settings.avatarImage?<img src={settings.avatarImage} alt="Assistant avatar"/>:<span>{settings.avatarEmoji||'✦'}</span>}</div>}

function AIPage({onNameChange}){
 const defaults={name:'',role:'A multidisciplinary research companion',personality:'Curious, thoughtful, rigorous and imaginative',tone:'Warm & clear',detail:'Detailed',instructions:'',avatarEmoji:'✦',avatarColor:'#b77958',avatarBg:'#f0ebe2',avatarImage:''};
 const read=(key,fallback)=>{try{const v=localStorage.getItem(key);return v?JSON.parse(v):fallback}catch{return fallback}};
 const [chats,setChats]=React.useState(()=>read('ats-ai-chats',[]));
 const [activeId,setActiveId]=React.useState(()=>{const saved=read('ats-ai-chats',[]);return localStorage.getItem('ats-ai-active')||saved[0]?.id||null});
 const [settings,setSettings]=React.useState(()=>({...defaults,...read('ats-ai-settings',{})}));
 const [settingsOpen,setSettingsOpen]=React.useState(false);
 const [draft,setDraft]=React.useState('');
 const [fieldContext,setFieldContext]=React.useState('General / all disciplines');
 const [sending,setSending]=React.useState(false);
 const [error,setError]=React.useState('');
 const bottomRef=React.useRef(null);
 const active=chats.find(c=>c.id===activeId)||null;
 React.useEffect(()=>{try{localStorage.setItem('ats-ai-chats',JSON.stringify(chats));if(activeId)localStorage.setItem('ats-ai-active',activeId)}catch(e){setError('Your browser storage is full. Consider deleting older chats.')}},[chats,activeId]);
 React.useEffect(()=>{try{localStorage.setItem('ats-ai-settings',JSON.stringify(settings))}catch{};onNameChange?.(settings.name?.trim()||'Your Assistant')},[settings,onNameChange]);
 React.useEffect(()=>{bottomRef.current?.scrollIntoView({behavior:'smooth',block:'end'})},[active?.messages?.length,sending]);
 const patchChat=(id,fn)=>setChats(old=>old.map(c=>c.id===id?fn(c):c));
 const newChat=()=>{const chat={id:'chat-'+Date.now(),title:'New conversation',createdAt:Date.now(),updatedAt:Date.now(),messages:[]};setChats(old=>[chat,...old]);setActiveId(chat.id);setError('');setDraft('')};
 const deleteChat=(id)=>{const next=chats.filter(c=>c.id!==id);setChats(next);if(activeId===id)setActiveId(next[0]?.id||null)};
 const renameChat=(id)=>{const current=chats.find(c=>c.id===id);const name=window.prompt('Rename conversation',current?.title||'');if(name?.trim())patchChat(id,c=>({...c,title:name.trim(),updatedAt:Date.now()}))};
 const sendMessage=async()=>{
  const content=draft.trim();if(!content||sending)return;
  let chat=active;
  if(!chat){chat={id:'chat-'+Date.now(),title:content.slice(0,42),createdAt:Date.now(),updatedAt:Date.now(),messages:[]};setChats(old=>[chat,...old]);setActiveId(chat.id)}
  const id=chat.id;
  const userMessage={role:'user',content,createdAt:Date.now()};
  const nextMessages=[...(chat.messages||[]),userMessage];
  setChats(old=>old.some(c=>c.id===id)?old.map(c=>c.id===id?{...c,title:c.messages.length?c.title:content.slice(0,42),messages:nextMessages,updatedAt:Date.now()}:c):[{...chat,title:content.slice(0,42),messages:nextMessages},...old]);
  setDraft('');setSending(true);setError('');
  try{
   const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:nextMessages.slice(-24).map(m=>({role:m.role,content:m.content})),persona:settings,context:'Atelier Scientifique (ATS), an interdisciplinary learning and creative workshop. Selected field: '+fieldContext})});
   const result=await response.json().catch(()=>({}));
   if(!response.ok)throw new Error(result.error||'The AI could not respond. Please try again.');
   const reply={role:'assistant',content:result.reply||'I did not receive a text response.',createdAt:Date.now()};
   patchChat(id,c=>({...c,messages:[...c.messages,reply],updatedAt:Date.now()}));
  }catch(e){
   const message=e.message||'Connection error. Please try again.';
   setError(message);
   patchChat(id,c=>({...c,messages:[...c.messages,{role:'assistant',content:'I could not complete that reply. '+message,createdAt:Date.now(),failed:true}],updatedAt:Date.now()}));
  }finally{setSending(false)}
 };
 return <section className="ai-lab">
  <header className="ai-heading"><div><span>ATS / INTELLIGENCE STUDIO</span><h1><Sparkles/> {settings.name?.trim()||'Your Assistant'}</h1><p>A conversation space for questions, research, brainstorming, explanations and ambitious ideas.</p></div><button className="ai-settings-button" onClick={()=>setSettingsOpen(true)}><Settings2/> CUSTOMISE AI</button></header>
  <div className="ai-shell">
   <aside className="ai-history"><div className="ai-history-top"><b>YOUR CONVERSATIONS</b><button onClick={newChat} title="New conversation"><Plus/></button></div><button className="ai-new-chat" onClick={newChat}><Plus/> NEW CHAT</button>
    {chats.length===0?<div className="ai-history-empty">Your conversations will appear here.</div>:chats.map(chat=><div className={'ai-history-item '+(chat.id===activeId?'selected':'')} key={chat.id}><button className="ai-history-open" onClick={()=>{setActiveId(chat.id);setError('')}}><MessageSquare/><span>{chat.title}</span></button><button className="ai-history-action" title="Rename" onClick={()=>renameChat(chat.id)}>✎</button><button className="ai-history-action" title="Delete" onClick={()=>deleteChat(chat.id)}><Trash2/></button></div>)}
   </aside>
   <div className="ai-conversation">
    <div className="ai-conversation-top"><div><span>YOUR AI COMPANION</span><b>{settings.name?.trim()||'Your Assistant'}</b></div><label className="ai-context-picker"><span>FIELD CONTEXT</span><select value={fieldContext} onChange={e=>setFieldContext(e.target.value)}><option>General / all disciplines</option>{all.map(field=><option key={field.name}>{field.name}</option>)}</select></label></div>
    <div className="ai-messages">
     {!active||active.messages.length===0?<div className="ai-welcome"><AssistantAvatar settings={settings} className="ai-orb"/><span>WELCOME TO YOUR ASSISTANT</span><h2>What are we exploring today?</h2><p>Ask a question, develop an idea, untangle a difficult concept or start a project. Your AI can adapt its style to the way you like to think.</p><div className="ai-prompts">{['Explain a difficult scientific idea from first principles.','Help me invent an unusual mechanical project.','Let’s explore an obscure field of knowledge.','Challenge one of my ideas with thoughtful questions.'].map(x=><button key={x} onClick={()=>setDraft(x)}>{x}<ChevronRight/></button>)}</div></div>:active.messages.map((m,i)=><article className={'ai-message '+m.role} key={i}>{m.role==='assistant'?<AssistantAvatar settings={settings}/>:<div className="ai-avatar">Y</div>}<div className="ai-message-body"><span>{m.role==='assistant'?settings.name?.trim()||'Your Assistant':'YOU'}</span><p>{m.content}</p></div></article>)}
     {sending&&<article className="ai-message assistant"><AssistantAvatar settings={settings}/><div className="ai-message-body"><span>{settings.name||'AI'}</span><p className="ai-typing">Thinking through that…</p></div></article>}
     <div ref={bottomRef}/>
    </div>
    {error&&<div className="ai-error">{error}</div>}
    <form className="ai-composer" onSubmit={e=>{e.preventDefault();sendMessage()}}><textarea value={draft} onChange={e=>setDraft(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendMessage()}}} placeholder={'Message '+(settings.name?.trim()||'Your Assistant')+'…'} rows={2}/><button type="submit" disabled={!draft.trim()||sending} aria-label="Send message"><Send/></button><small>Enter to send · Shift + Enter for a new line</small></form>
   </div>
  </div>
  <div className="ai-privacy-note">Your chats and AI preferences are stored in this browser. Messages are sent to the configured AI provider to generate replies. Do not include passwords or sensitive personal information.</div>
  {settingsOpen&&<div className="ai-settings-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setSettingsOpen(false)}}><section className="ai-settings-modal" role="dialog" aria-modal="true"><header><div><span>MAKE IT YOURS</span><h2>Customise your AI</h2><p>Shape the assistant’s voice, role and way of explaining things.</p></div><button onClick={()=>setSettingsOpen(false)}><X/></button></header><div className="ai-settings-form">
   <div className="ai-avatar-studio wide"><div className="ai-avatar-preview"><AssistantAvatar settings={settings} className="ai-orb"/></div><div className="ai-avatar-controls"><b>AVATAR STUDIO</b><p>Choose a symbol, colours, or upload your own image.</p><label><span>Symbol</span><div className="ai-avatar-choices">{['✦','✧','☼','☾','⚛','✿','◇','🪐','🦊','🐈','🤖','🧠'].map(symbol=><button type="button" className={(settings.avatarEmoji||'✦')===symbol&&!settings.avatarImage?'chosen':''} key={symbol} onClick={()=>setSettings(v=>({...v,avatarEmoji:symbol,avatarImage:''}))}>{symbol}</button>)}</div></label><div className="ai-avatar-colors"><label><span>Symbol colour</span><input type="color" value={settings.avatarColor||'#b77958'} onChange={e=>setSettings(v=>({...v,avatarColor:e.target.value}))}/></label><label><span>Background</span><input type="color" value={settings.avatarBg||'#f0ebe2'} onChange={e=>setSettings(v=>({...v,avatarBg:e.target.value}))}/></label></div><label><span>Upload an image</span><input type="file" accept="image/*" onChange={e=>{const file=e.target.files?.[0];if(!file)return;if(file.size>3*1024*1024){setError('Please choose an image smaller than 3 MB.');e.target.value='';return}const reader=new FileReader();reader.onload=()=>setSettings(v=>({...v,avatarImage:String(reader.result)}));reader.readAsDataURL(file)}}/></label>{settings.avatarImage&&<button type="button" className="ai-avatar-remove" onClick={()=>setSettings(v=>({...v,avatarImage:''}))}>REMOVE UPLOADED IMAGE</button>}</div></div>
   <label><span>AI name</span><input value={settings.name} onChange={e=>setSettings(v=>({...v,name:e.target.value}))} placeholder="Aster"/></label>
   <label><span>Role / speciality</span><input value={settings.role} onChange={e=>setSettings(v=>({...v,role:e.target.value}))} placeholder="Research companion, writing partner..."/></label>
   <label className="wide"><span>Personality</span><textarea value={settings.personality} onChange={e=>setSettings(v=>({...v,personality:e.target.value}))} placeholder="Curious, patient, witty, precise..."/></label>
   <label><span>Conversation style</span><select value={settings.tone} onChange={e=>setSettings(v=>({...v,tone:e.target.value}))}>{['Warm & clear','Academic & precise','Playful & imaginative','Direct & concise','Socratic (asks guiding questions)'].map(x=><option key={x}>{x}</option>)}</select></label>
   <label><span>Answer depth</span><select value={settings.detail} onChange={e=>setSettings(v=>({...v,detail:e.target.value}))}>{['Brief','Balanced','Detailed','Very detailed'].map(x=><option key={x}>{x}</option>)}</select></label>
   <label className="wide"><span>Additional instructions</span><textarea value={settings.instructions} onChange={e=>setSettings(v=>({...v,instructions:e.target.value}))} placeholder="For example: use analogies, define technical terms, show assumptions, and ask me questions that deepen my understanding."/></label>
  </div><footer><span>Changes save automatically.</span><button onClick={()=>setSettingsOpen(false)}><Save/> DONE</button></footer></section></div>}
 </section>
}
export default function App(){const [selected,setSelected]=useState(null),[open,setOpen]=useState(false),[hidden,setHidden]=useState(false),[assistantName,setAssistantName]=useState(()=>{try{return JSON.parse(localStorage.getItem('ats-ai-settings')||'{}').name?.trim()||'Your Assistant'}catch{return 'Your Assistant'}});const item=all.find(x=>x.name===selected);React.useEffect(()=>{const handler=e=>setSelected(e.detail);window.addEventListener('ats-open-discipline',handler);return()=>window.removeEventListener('ats-open-discipline',handler)},[]);return <div className={`app ${hidden?'nav-hidden':''}`}><Sidebar selected={selected} onSelect={setSelected} open={open} onClose={()=>setOpen(false)} hidden={hidden} assistantName={assistantName}/><main><header className="top"><button className="nav-toggle" aria-label={hidden?'Show discipline menu':'Hide discipline menu'} title={hidden?'Show menu':'Hide menu'} onClick={()=>{if(window.innerWidth<=760){setOpen(true)}else{setHidden(!hidden)}}}>{hidden?<PanelLeftOpen/>:<PanelLeftClose/>}</button><button className="hamb" aria-label="Open discipline menu" onClick={()=>setOpen(true)}><Menu/></button><div>THE WORKSHOP <span>›</span> {selected==='__ai__'?assistantName.toUpperCase():selected||'ALL DISCIPLINES'}</div><label>IMAGINE · EXPLORE · INVENT <b>✳</b></label></header><div className="workspace">{selected==='__ai__'?<AIPage onNameChange={setAssistantName}/>:!selected?<><section className="intro"><div className="eyebrow">— AN OPEN SPACE FOR IDEAS</div><h1>Every great invention<br/>begins with a <em>thought.</em></h1><p>A workshop for exploring ideas across disciplines, connecting distant concepts, and giving imagination room to wander.</p><div className="hint"><b>✳</b> Choose a discipline. Follow a question. See where it leads.</div></section><div className="orbit-art"><div className="ellipse one"/><div className="ellipse two"/><div className="idea"><Lightbulb/></div><span className="tag t1">IDEAS</span><span className="tag t2">CURIOSITY</span><span className="tag t3">POSSIBILITY</span><i>✳</i></div><section className="overview"><div className="overview-head"><div><div className="eyebrow">A UNIVERSE OF SUBJECTS</div><h2>Explore a discipline</h2></div><small>{all.length} fields of exploration</small></div><div className="tiles">{groups.map(g=><button key={g.title} onClick={()=>setSelected(g.items[0][0])}><span>{g.title}</span><b>{String(g.items.length).padStart(2,'0')}</b><ChevronRight/></button>)}</div></section></>:item?<DisciplinePage key={selected} selected={selected} item={item} onBack={()=>setSelected(null)}/>:null}<footer><span>ATELIER SCIENTIFIQUE</span><span>BUILT FOR IDEAS THAT HAVE YET TO EXIST.</span></footer></div></main></div>}
