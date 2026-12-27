/** Services content: the client's own words, in his order. The page, the
 *  home carousel and the footer all read from here. */

export const services = [
  {
    id: "engineering-consultancy",
    index: "01",
    title: "Engineering consultancy",
    image: "/services/consultancy.jpg",
    focus: "object-center",
    intro:
      "Before you commit to a layout or order equipment, we compare capacity, space, cost and shutdown requirements for new plants and upgrades.",
    link: { label: "See our project examples", href: "/projects" },
    expertise: [
      { title: "Tender and feasibility studies", body: "We review the enquiry with your estimators, identify scope gaps and define the limits of each package. We prepare preliminary quantities, equipment data sheets and technical questions for suppliers." },
      { title: "Front-end engineering design (FEED)", body: "We agree the design basis, compare process options and develop flow diagrams, equipment layouts and piping and instrumentation diagrams (P&IDs). We identify the decisions that affect detailed design." },
      { title: "Existing plant surveys and upgrades", body: "Where drawings are incomplete, we use measurements, laser scans and supplier records to reverse engineer existing equipment. We mark tie-in points and review access and shutdown windows with operators." },
      { title: "Equipment selection and design review", body: "We check calculations and supplier proposals against the agreed codes and project specifications. On a two-phase wastewater project, our team sized the lines and prepared data sheets for equipment selection." },
    ],
  },
  {
    id: "bim-digital-coordination",
    index: "02",
    title: "BIM & digital coordination",
    image: "/services/plant.jpg",
    focus: "object-center",
    intro:
      "A pipe can clear a beam and still block a valve. We use building information modelling (BIM) to check how teams will install, operate and maintain equipment.",
    link: { label: "Explore our project work", href: "/projects" },
    expertise: [
      { title: "Site surveys and scan-to-BIM", body: "We convert survey data and point clouds into 3D models of existing plant, structures and services. We flag obscured connections and dimensions that need confirmation on site." },
      { title: "Multidisciplinary 3D modelling", body: "We combine architectural, civil, structural and building services models. We coordinate cleanroom equipment, pipe racks, ducts, cable trays and underground utilities against shared levels and coordinates." },
      { title: "Clash detection and resolution", body: "We group repeated clashes, mark each location and identify the designer who can resolve it. We review proposed routes with the trades and rerun checks on the revised model." },
      { title: "Drawing issue and as-built models", body: "We extract plans, sections and details from the coordinated model. We record changes between issues and use verified site information to update the model and drawings for handover." },
    ],
  },
  {
    id: "civil-structural-engineering",
    index: "03",
    title: "Civil & structural engineering",
    image: "/services/structural.jpg",
    focus: "object-center",
    intro:
      "We provide detailed engineering for steel and reinforced concrete structures, from high-rise buildings and warehouses to industrial plant and equipment foundations.",
    link: { label: "Explore temporary works design", href: "#temporary-works-design" },
    expertise: [
      { title: "Buildings and structural frames", body: "We develop framing layouts, assess gravity and lateral loads, size beams and columns and check stability. We coordinate bracing, floor openings and facade supports with the architectural and services layouts." },
      { title: "Foundations and reinforced concrete", body: "We use column reactions, equipment loads and ground information to design foundations, beams and slabs. Drawings show anchor bolt positions, reinforcement details and bar bending schedules." },
      { title: "Steel structures and connections", body: "We design pipe racks, access platforms, mezzanines and equipment supports. We check the forces at connections and detail plates, bolts, welds and base plates for the selected framing arrangement." },
      { title: "Fabrication and erection drawings", body: "We develop general arrangements, assembly drawings and individual part details from the steel model. Piece marks and material take-offs link shop drawings to the steelwork shown on erection plans." },
    ],
  },
  {
    id: "temporary-works-design",
    index: "04",
    title: "Temporary works design",
    image: "/services/temporary-works.jpg",
    focus: "object-[35%_center]",
    intro:
      "We work with your contractor to design access and support systems for each stage of construction, repair or equipment replacement.",
    link: { label: "Explore permanent structures", href: "#civil-structural-engineering" },
    expertise: [
      { title: "Scaffolding and access platforms", body: "We review working heights, platform loads and access routes with your site team. Scaffold layouts show the proposed support and tie locations alongside operating equipment and existing structures." },
      { title: "Shoring and propping", body: "We assess how loads transfer when a beam, wall or slab is opened up or temporarily supported. We detail prop positions and show the reactions that the supporting structure must carry." },
      { title: "Ground and excavation support", body: "We review ground information, excavation depth, nearby services and loads at the edge of the excavation. We develop support layouts and calculations for the agreed trench or excavation sequence." },
      { title: "Lifting and installation supports", body: "We check temporary frames and bracing for the proposed installation and removal stages. Our drawings identify design loads and constraints. The contractor manages erection, inspection and use on site." },
    ],
  },
  {
    id: "procurement-supply",
    index: "05",
    title: "Procurement & supply",
    image: "/services/procurement.jpg",
    focus: "object-[70%_center]",
    intro:
      "Mikan places purchase orders and supplies the equipment and materials covered by your contract. Our engineers check how each item fits the plant before it reaches site.",
    link: { label: "See how we support handover", href: "#handover" },
    expertise: [
      { title: "Enquiries and technical bid comparison", body: "We prepare specifications, quantities and data sheets for quotation. We compare supplier offers on the same basis and highlight differences in materials, performance, documentation and delivery dates." },
      { title: "Purchase orders and supplier drawings", body: "We confirm the agreed scope and place orders. We track supplier drawings against the dates needed for design and check nozzle locations, anchor positions and equipment loads against the model." },
      { title: "Fabrication and inspection records", body: "For steelwork, pipe spools and skids, we coordinate fabrication with suppliers. We review material certificates, dimensional reports and inspection records against the purchase order requirements." },
      { title: "Delivery and site coordination", body: "We check packing lists and plan deliveries in installation order. Your appointed contractors carry out construction and installation. We answer technical queries and coordinate design changes." },
    ],
  },
  {
    id: "offshore-marine-engineering",
    index: "06",
    title: "Offshore & marine engineering",
    image: "/services/offshore.jpg",
    focus: "object-center",
    intro:
      "We check the module frame for lifting and transport, then assess how the installed module transfers operating loads into the existing deck.",
    link: { label: "Explore skid packages", href: "#equipment" },
    expertise: [
      { title: "Module and skid layouts", body: "We coordinate equipment, pipe routes and maintenance access within the available deck space. We locate package connections and check the clearances needed to install and remove equipment." },
      { title: "Deck capacity and strengthening", body: "We review available drawings, surveys and inspection records. We trace support reactions into the existing deck, check local members and connections and detail strengthening where required." },
      { title: "Lifting and transport conditions", body: "We use equipment weights and the proposed lifting arrangement to establish the centre of gravity and support reactions. We check lifting frames and attachment points for the agreed handling conditions." },
      { title: "Piping and structural interfaces", body: "We check pipe movement and nozzle loads against the skid arrangement. We pass the resulting support loads to the frame designer and coordinate connection details with the fabrication drawings." },
    ],
  },
  {
    id: "process-plant-piping",
    index: "07",
    title: "Process plant & piping engineering",
    image: "/services/process-plant.jpg",
    focus: "object-[70%_center]",
    intro:
      "We develop plant layouts and pressure piping for new facilities and upgrades. A coordinated 3D model connects process design, equipment details and workshop drawings.",
    link: { label: "Explore skids, tanks and vessels", href: "#equipment" },
    expertise: [
      { title: "Process design and equipment sizing", body: "We develop process flow diagrams and P&IDs, size lines and select equipment. We coordinate valves, instruments and utility connections for process skids, clean utilities and firewater pump rooms." },
      { title: "3D plant modelling and BIM coordination", body: "We model equipment, pipework and supports alongside steelwork, electrical services and buried mains. Clash checks cover tie-ins, access to valves and space to remove components for maintenance." },
      { title: "Pipe stress and support design", body: "We check thermal expansion, support reactions and nozzle loads. For a volatile organic compound (VOC) recovery unit, we combined hydraulic sizing with pipe stress checks and steel detailing." },
      { title: "Piping isometrics and spool drawings", body: "We extract piping isometric drawings from the model. We agree spool breaks and prepare weld maps showing shop and field joints. We include support tags and material quantities for each spool." },
    ],
  },
  {
    id: "renewable-energy-storage",
    index: "08",
    title: "Renewable energy & storage",
    image: "/services/renewables.jpg",
    focus: "object-center",
    intro:
      "We compare solar, wind and battery layouts against site access, structural capacity and cable routes so your team can select an arrangement before detailed design.",
    link: { label: "Explore structural design", href: "#civil-structural-engineering" },
    expertise: [
      { title: "Solar array layouts", body: "We compare usable area, shading and expected energy yield across layout options. For rooftop systems we check how mounting loads transfer into the existing roof structure." },
      { title: "Mounting frames and foundations", body: "We review supplier reactions and site conditions for solar and wind equipment. We design support frames and foundations and coordinate anchor positions with the equipment base." },
      { title: "Battery equipment and access", body: "We position battery units, inverters and transformers around the planned delivery route. We check working space and component removal clearances against supplier requirements." },
      { title: "Electrical routes and site support", body: "We size cables for the agreed loads and coordinate routes to the grid connection point. Cable schedules and layout drawings support your installation team during construction and commissioning." },
    ],
  },
  {
    id: "cfd",
    index: "09",
    title: "Computational fluid dynamics (CFD)",
    image: "/services/mix.jpg",
    focus: "object-center",
    intro:
      "When one branch receives too little flow or a tank mixes unevenly, we model the cause and compare changes to the layout before you modify the equipment.",
    link: { label: "Explore mixing and flow", href: "#specialist-engineering" },
    expertise: [
      { title: "Pipe networks and pressure loss", body: "We calculate the flow split between branches and locate pressure losses at bends, valves and junctions. We compare changes to line sizes and routing under the same operating conditions." },
      { title: "Mixing and separation", body: "We study impeller position, mixing time and the free surface in agitated vessels. For separators we model how different phases move through the vessel and where flow bypasses the intended path." },
      { title: "Airflow and heat transfer", body: "We examine air distribution in ventilated spaces and temperature variations in tanks. For electronics cooling, we model how heat moves through solid components and into the surrounding air." },
      { title: "Checking the simulation", body: "We test how mesh refinement and operating assumptions affect the result. Where measurements are available, we compare them with the model and explain which design changes the results support." },
    ],
  },
  {
    id: "fea",
    index: "10",
    title: "Finite element analysis (FEA)",
    image: "/services/fea.jpg",
    focus: "object-center",
    intro:
      "We assess whether a frame, vessel or component can carry the proposed loads. Where a detail needs attention, we compare changes to geometry, supports or reinforcement.",
    link: { label: "Explore specialist applications", href: "#specialist-engineering" },
    expertise: [
      { title: "Local stresses and deformation", body: "We examine nozzles, saddles, lifting points and steel connections under agreed combinations of pressure, temperature and mechanical loads. We identify which load case governs each critical detail." },
      { title: "Stability and repeated loads", body: "We assess buckling of shells and slender members. Where cyclic or dynamic loads matter, we review the operating cycle, support conditions and material data before selecting a fatigue or vibration analysis." },
      { title: "Model checks and acceptance criteria", body: "We check reactions against applied loads and test the sensitivity of results to mesh size and restraints. We compare stresses and deflections with the applicable design criteria and state any limitations." },
      { title: "Design optimisation", body: "We compare alternatives such as moving a support, changing a plate thickness or adding a stiffener. We show the effect on stress and deflection so the designer can select a practical change for fabrication." },
    ],
  },
] as const;

export const clientTypes = [
  { icon: "Building2", title: "EPC contractors", body: "We identify scope gaps and agree package limits with your bid team. We prepare quantities for pricing, then track drawing dates, supplier data and changes that affect cost or schedule." },
  { icon: "Factory", title: "Plant owners and operators", body: "We survey the existing plant, locate tie-ins and compare upgrade options with your operations team. We check maintenance access and identify work that needs a shutdown." },
  { icon: "Hammer", title: "Steel and piping fabricators", body: "We detail steel connections, assemblies and pipe spools. We agree transport limits and field joints with your workshop so the drawings show what to fabricate and what to connect on site." },
  { icon: "Container", title: "Equipment manufacturers and skid suppliers", body: "We lay out equipment, pipework and access platforms on a common frame. We check nozzle loads and give the plant designer the connection locations, anchor layout and foundation loads." },
  { icon: "DraftingCompass", title: "Consultants, architects and BIM teams", body: "We follow your modelling and drawing standards. We coordinate structure, services and equipment, then take each significant clash back to the responsible designer for a decision." },
  { icon: "HardHat", title: "Site and commissioning teams", body: "We design temporary supports for the agreed work sequence and answer installation queries. We update drawings from verified site changes and help operators resolve technical issues after handover." },
] as const;

export const equipment = [
  { image: "/services/skid.jpg", title: "Skid packages and modular units", body: "We arrange equipment, valves, instruments and access within the transport envelope. We check pipework and steelwork together, then define the tie-ins, lifting points and foundation loads." },
  { image: "/services/tank.jpg", title: "Storage tanks", body: "We design welded and bolted tanks, including shell and roof layouts, nozzle positions, platforms and stairs. We coordinate the tank connections with the pipe routes and foundation details." },
  { image: "/services/vessel.jpg", title: "Pressure vessels", body: "We size vessels for the specified duty and review materials, nozzle arrangements and saddle loads against the design code. We prepare calculations, support details and fabrication drawings." },
  { image: "/services/conveyor.jpg", title: "Material handling systems", body: "We lay out conveyors, chutes and hoppers around transfer points. We model the supporting steelwork and coordinate clearances, access and equipment connections before detailing the assembly." },
] as const;

export const specialisms = [
  {
    diagram: "pipe",
    title: "Pipe flexibility",
    points: [
      { title: "Can the pipe expand?", body: "We calculate thermal movement along a pipe run and compare expansion loop arrangements. The results guide the location of anchors and guides." },
      { title: "Loads on equipment", body: "We check nozzle loads against supplier limits and pass support reactions to the structural engineer. If a nozzle load is high, we test a different restraint or pipe route." },
    ],
  },
  {
    diagram: "laminate",
    title: "Composite design",
    points: [
      { title: "Which laminate suits the duty?", body: "For fibre-reinforced polymer (FRP) tanks, vessels and pipework, we select resin and reinforcement for the fluid, temperature and loads." },
      { title: "Details for fabrication", body: "Laminate schedules specify thickness, layer sequence and fibre direction. We also detail glass-reinforced plastic (GRP) walkways, platforms, stairs and gratings." },
    ],
  },
  {
    diagram: "mixing",
    title: "Mixing and flow",
    points: [
      { title: "Where does the liquid circulate?", body: "We compare impeller and baffle arrangements to identify poorly mixed zones. For non-Newtonian fluids, we account for how viscosity changes with shear rate." },
      { title: "Fluid loads on structures", body: "In a one-way fluid-structure interaction study, we transfer CFD pressure results to the structural model to check how the loaded component deforms." },
    ],
  },
] as const;

export const handoverSteps = [
  { image: "/services/step-checks.jpg", title: "Design and supplier checks", body: "A second engineer checks the design against project codes, specifications and supplier data. We track review comments to closure and flag outstanding information before issue." },
  { image: "/services/step-fabrication.jpg", title: "Fabrication and site support", body: "We respond to workshop and site queries, assess proposed changes and update the affected drawings. During commissioning, we help your team investigate differences between design and operation." },
  { image: "/services/step-handover.jpg", title: "Handover and maintenance", body: "We update as-built models, P&IDs and drawings from verified site changes. We compile agreed supplier and maintenance records, then support troubleshooting, repairs and future upgrades." },
] as const;
