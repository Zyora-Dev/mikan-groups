export const site = {
  name: "Mikan Engineering & Construction",
  short: "Mikan",
  tagline: "Precision. Progress. Partnership.",
  description:
    "Structural steel detailing, BIM coordination and electrical & instrumentation design for contractors, fabricators and owners worldwide.",
  offices: [
    {
      country: "Ireland",
      role: "European office",
      lines: ["32 Boughlone Way, Bellingham", "Portlaoise, Co. Laois", "R32 H7DT, Ireland"],
      phone: "+353 896047510",
      uen: "Mikan Engineering Limited · CRO 774920",
    },
    {
      country: "Singapore",
      role: "Client & commercial office",
      lines: ["35 Selegie Road, #09-02", "Parklane Shopping Mall", "Singapore 188307"],
      phone: "+65 90625963",
      uen: "UEN 202230417W",
    },
    {
      country: "India",
      role: "Engineering delivery centre",
      lines: ["Door No. 2/165/B, Mikan Complex", "Thenkaiprai Road, Chithanthopu", "Tamil Nadu 629 810"],
      phone: "+91 8344390703",
      uen: "CIN U31909TN2020PTC139123",
    },
    {
      country: "United Arab Emirates",
      role: "Middle East branch office",
      lines: [],
      phone: "",
      uen: "",
    },
  ],
  email: "info@mikan-groups.com",
  salesEmail: "sales@mikan-groups.com",
  directEmail: "eugine@mikan-groups.com",
  hrEmail: "hrd@mikan-groups.com",
  phone: "+91 0465 2207603",
  // Order set by the client: Ireland, Singapore, India, then UAE.
  phones: [
    { country: "Ireland", number: "+353 896047510" },
    { country: "Singapore", number: "+65 90625963" },
    { country: "India", number: "+91 0465 2207603" },
    { country: "India", number: "+91 8344390703" },
    // No published line for the UAE branch yet, so the enquiry address
    // stands in rather than a number that does not exist.
    { country: "UAE", number: "", email: true },
  ],
} as const;

export const nav = [
  { label: "About", href: "/about", icon: "Users" },
  { label: "Services", href: "/services", icon: "Layers" },
  { label: "Projects", href: "/projects", icon: "Building2" },
  { label: "Sectors", href: "/sectors", icon: "Factory" },
  { label: "Careers", href: "/careers", icon: "HardHat" },
  { label: "Contact", href: "/contact", icon: "Mail" },
  { label: "Certificates", href: "/certificates", icon: "Award" },
] as const;

export const services = [
  {
    id: "engineering-consultation",
    stages: [
      { title: "Brief & feasibility", body: "We review your concept, constraints and governing code, then report on viability, risk and indicative cost." },
      { title: "Design review", body: "Existing designs are validated against the standard, with findings issued as a marked-up report." },
      { title: "Compliance & permitting", body: "We prepare the documentation your approval authority needs and respond to their queries." },
      { title: "Construction support", body: "Technical queries answered during construction, with revised details issued where needed." },
    ],
    index: "01",
    title: "Engineering Consultation",
    image: "/media/s-consult.jpg",
    summary:
      "Feasibility studies, design review and technical advisory from concept through to construction phase support.",
    deliverables: ["Feasibility & viability studies", "Design review & validation", "Building code compliance", "Permitting support", "Construction phase consulting"],
    software: ["STAAD.Pro", "ETABS", "AutoCAD"],
    standards: ["ISO 9001", "Eurocode", "AISC 360"],
    accent: "bg-brand-green",
  },
  {
    id: "bim-service",
    stages: [
      { title: "Model setup", body: "Project template, shared coordinates and naming conventions agreed to ISO 19650 before modelling starts." },
      { title: "Discipline modelling", body: "Mechanical, electrical, plumbing and fire protection modelled to the agreed LOD." },
      { title: "Clash resolution", body: "Federated in Navisworks, clashes logged and resolved in weekly cycles with the design team." },
      { title: "Issue & as-built", body: "Coordinated drawings, schedules and openings issued, then updated to as-built on completion." },
    ],
    index: "02",
    title: "BIM Service",
    image: "/media/s-bim.jpg",
    summary:
      "Federated models coordinated to clash-free status, with documentation and as-built deliverables.",
    deliverables: ["3D/4D/5D BIM modelling", "Clash detection & resolution", "BIM documentation", "Energy & solar analysis", "As-built documentation"],
    software: ["Revit", "Navisworks", "Tekla", "BIM 360"],
    standards: ["ISO 19650", "LOD 300-400", "COBie"],
    accent: "bg-brand-blue",
  },
  {
    id: "structural-engineering",
    stages: [
      { title: "Analysis & design", body: "Member sizing and connection design to the governing code, with calculations issued for review." },
      { title: "3D modelling", body: "Full frame modelled in Tekla or Advance Steel to your connection standards." },
      { title: "Detailing & checking", body: "Shop, part and erection drawings produced, then checked by a second engineer against the model." },
      { title: "Issue & revision", body: "Drawings issued with a controlled register; comments return into the same register." },
    ],
    index: "03",
    title: "Structural Engineering",
    image: "/media/s-structural.jpg",
    summary:
      "Advanced structural analysis, steel detailing and construction documentation for complex structures.",
    deliverables: ["Structural analysis & design", "Steel detailing & shop drawings", "Progressive collapse analysis", "Connection design", "Construction documentation"],
    software: ["Tekla Structures", "Advance Steel", "STAAD.Pro"],
    standards: ["AS/NZS 5131", "AISC 360", "BS 5950", "EN 1090"],
    accent: "bg-brand-cyan",
  },
  {
    id: "manufacturing-supply",
    stages: [
      { title: "Fabrication planning", body: "Drawings released in packages aligned to your cutting and assembly schedule." },
      { title: "Quality control", body: "Dimensional and weld inspection against the issued drawings and execution class." },
      { title: "Logistics", body: "Marking, packing and shipping documentation prepared for international delivery." },
      { title: "Install & commission", body: "Onsite installation support and commissioning assistance through handover." },
    ],
    index: "04",
    title: "Manufacturing & Supply",
    image: "/media/s-fabrication.jpg",
    summary:
      "Fabrication, quality-controlled supply and global shipping, through to installation and commissioning.",
    deliverables: ["Fabrication management", "Quality control & inspection", "Global shipping & logistics", "Onsite installation", "After-sales support"],
    software: ["Bluebeam", "ERP integration"],
    standards: ["ISO 9001", "ISO 45001", "EN 1090"],
    accent: "bg-brand-orange",
  },
  {
    id: "offshore-services",
    stages: [
      { title: "Load definition", body: "Operational, environmental and accidental load cases established to API or DNV." },
      { title: "Structural analysis", body: "Topside and jacket modelled in SACS, with all combinations run and reported." },
      { title: "CFD & simulation", body: "Wind and fluid loading assessed where geometry makes code coefficients unreliable." },
      { title: "Detailing & certification", body: "Steel detailed and documentation prepared for the certifying authority." },
    ],
    index: "05",
    title: "Offshore Services",
    image: "/media/s-offshore.jpg",
    summary:
      "Complete engineering for offshore platforms and structures, including CFD and aerodynamic simulation.",
    deliverables: ["Offshore platform design", "Computational fluid dynamics", "Aerodynamic simulation", "Dynamic load analysis", "Condition assessment"],
    software: ["ANSYS", "SACS", "AutoCAD Plant 3D"],
    standards: ["API RP 2A", "DNV", "ISO 19902"],
    accent: "bg-brand-ember",
  },
  {
    id: "process-plant",
    stages: [
      { title: "P&ID & layout", body: "Line routing developed from P&IDs against plant layout and access requirements." },
      { title: "Stress analysis", body: "Critical lines analysed in CAESAR II; supports and expansion arrangements designed." },
      { title: "Safety review", body: "HAZOP support and design changes implemented from review actions." },
      { title: "Isometrics & handover", body: "Isometrics, line lists and support drawings issued for fabrication and erection." },
    ],
    index: "06",
    title: "Process Plant",
    image: "/media/s-process.jpg",
    summary:
      "Piping design, stress analysis and E&I systems for process and industrial facilities.",
    deliverables: ["Piping layout & isometrics", "Pipe stress analysis", "HAZOP studies", "Automation & smart systems", "Commissioning support"],
    software: ["CAESAR II", "Plant 3D", "AutoCAD Electrical"],
    standards: ["ASME B31.3", "IEC 60364", "ISO 14001"],
    accent: "bg-brand-green",
  },
  {
    id: "renewable-energy",
    stages: [
      { title: "Site & yield study", body: "Wind and solar resource assessed against site constraints, grid capacity and access for erection." },
      { title: "Foundation & structure", body: "Turbine foundations, tracker frames and mounting structures designed to the governing wind and seismic code." },
      { title: "Electrical & grid", body: "Array layouts, cable sizing, inverter and transformer arrangements through to the point of connection." },
      { title: "Construction support", body: "Issued-for-construction drawings, erection sequences and technical queries answered through commissioning." },
    ],
    index: "07",
    title: "Renewable Energy",
    image: "/media/s-renewable.jpg",
    summary:
      "Structural and electrical engineering for solar farms, wind projects and battery storage — from foundations to grid connection.",
    deliverables: ["Solar array & tracker layouts", "Turbine foundation design", "Mounting structure detailing", "Cable sizing & routing", "Grid connection drawings", "Battery storage arrangements"],
    software: ["PVsyst", "STAAD.Pro", "AutoCAD Electrical", "ETAP"],
    standards: ["IEC 61400", "IEC 62548", "IS 875", "ISO 14001"],
    accent: "bg-brand-cyan",
  },
  {
    id: "cfd-analysis",
    stages: [
      { title: "Scope & assumptions", body: "Geometry, boundary conditions and the question the study must answer are agreed and recorded before meshing." },
      { title: "Mesh & validation", body: "Mesh built and refined until the result stops moving, with the convergence study issued alongside." },
      { title: "Simulation", body: "Cases run across the operating envelope, not only the design point, so margins are visible." },
      { title: "Report & review", body: "Findings issued with contours, plots and a plain-language reading of what they mean for the design." },
    ],
    index: "08",
    title: "CFD Analysis",
    image: "/media/s-process.jpg",
    summary:
      "Computational fluid dynamics for flow, mixing, thermal and dispersion problems — run when the hand calculation stops being defensible.",
    deliverables: ["Flow & pressure-drop studies", "Thermal & HVAC simulation", "Gas dispersion modelling", "Mixing & residence-time analysis", "Mesh & convergence report", "Annotated results package"],
    software: ["ANSYS Fluent", "OpenFOAM", "SimScale", "SolidWorks Flow"],
    standards: ["ASME V&V 20", "API 521", "NAFEMS QA"],
    accent: "bg-brand-blue",
  },
  {
    id: "fea",
    stages: [
      { title: "Model & loads", body: "Geometry idealised, materials and load cases set against the governing code before analysis begins." },
      { title: "Mesh convergence", body: "Element size refined until stresses stabilise, so the result is the structure's and not the mesh's." },
      { title: "Analysis", body: "Static, fatigue, buckling or dynamic cases run as the problem requires, linear or non-linear." },
      { title: "Calculation report", body: "Issued with assumptions, results and code checks laid out for a third party to review." },
    ],
    index: "09",
    title: "FEA",
    image: "/media/s-structural.jpg",
    summary:
      "Finite element analysis for stress, fatigue, buckling and seismic response where code formulae do not cover the geometry.",
    deliverables: ["Linear & non-linear stress analysis", "Fatigue & life assessment", "Buckling & stability checks", "Seismic & dynamic response", "Nozzle & local load checks", "Calculation report for review"],
    software: ["ANSYS Mechanical", "Abaqus", "STAAD.Pro", "SolidWorks Simulation"],
    standards: ["ASME VIII Div 2", "EN 13445", "API 579", "NAFEMS QA"],
    accent: "bg-brand-orange",
  },
] as const;

export const stats = [
  { value: 30, suffix: "+", label: "Staff", note: "Engineers, detailers and coordinators" },
  { value: 200, suffix: "+", label: "Projects", note: "Delivered across seven disciplines" },
  { value: 50, suffix: "+", label: "Clients", note: "Contractors, fabricators and owners" },
  { value: 4, suffix: "", label: "Countries", note: "India, Singapore, Ireland and the UAE" },
] as const;

export const process = [
  { step: "01", title: "Enquiry & scope", body: "You send drawings, models or a scope note. We respond with a fixed-price or rate-based proposal, named lead engineer, and a delivery programme." },
  { step: "02", title: "Model & detail", body: "Our team builds the model to your standard and connection design. Progress is visible to you throughout, not only at issue." },
  { step: "03", title: "Independent check", body: "Every drawing is checked by a second engineer against the source model and the governing standard before it leaves us. Nothing issues unchecked." },
  { step: "04", title: "Issue & revise", body: "Drawings issue with a full register and revision history. Comments return into the same register, so approval status is never ambiguous." },
] as const;

export const certifications = [
  { code: "ISO 9001", name: "Quality Management", image: "/mikan/certificates/iso9001.jpeg" },
  { code: "ISO 14001", name: "Environmental Management", image: "/mikan/certificates/iso14001.jpeg" },
  { code: "ISO 45001", name: "Occupational Health & Safety", image: "/mikan/certificates/iso45001.png" },
] as const;

/** The certificates themselves, for /certificates. Every field is
 *  transcribed from the document shown, so update both together. */
export const certificates = [
  {
    id: "iso-9001-14001",
    title: "ISO 9001:2015 & ISO 14001:2015",
    subject: "Quality and environmental management",
    summary:
      "Our quality and environmental management systems, audited by Bureau Veritas for engineering consulting services and the supply of fabricated equipment.",
    image: "/certificates/iso-9001-14001.jpg",
    width: 827, height: 1168,
    facts: [
      { label: "Issued by", value: "Bureau Veritas Certification" },
      { label: "Held by", value: "Mikan Engineering and Construction Private Limited, India" },
      { label: "Certificate no.", value: "IND.24.1726/IM/U" },
      { label: "Issued", value: "17 June 2024" },
      { label: "Valid until", value: "16 June 2027" },
    ],
    verify: { label: "Check it on UKAS CertCheck", href: "https://certcheck.ukas.com/" },
  },
  {
    id: "bizsafe-level-3",
    title: "bizSAFE Level 3",
    subject: "Workplace safety and health, Singapore",
    summary:
      "Awarded to our Singapore company by the Workplace Safety and Health Council.",
    image: "/certificates/bizsafe-level-3.png",
    width: 1413, height: 2000,
    facts: [
      { label: "Issued by", value: "Workplace Safety and Health Council" },
      { label: "Held by", value: "Mikan Engineering & Construction Pte. Ltd., Singapore" },
      { label: "Certificate no.", value: "E46327" },
      { label: "Issued", value: "1 November 2024" },
      { label: "Valid until", value: "31 October 2027" },
    ],
    verify: null,
  },
  {
    id: "wash-assessment",
    title: "WASH assessment",
    subject: "Workplace Assessment for Safety and Hygiene",
    summary:
      "A Quality Council of India scheme, assessed at our India workplace by Intertek.",
    image: "/certificates/wash-assessment.jpg",
    width: 825, height: 1050,
    facts: [
      { label: "Assessed by", value: "Intertek India Pvt. Ltd." },
      { label: "Held by", value: "Mikan Engineering and Construction Private Ltd, India" },
      { label: "Agency ID / S. no.", value: "WASHQCI/AA003/102" },
      { label: "Assessed", value: "25 May 2021" },
      { label: "Issued", value: "28 May 2021" },
    ],
    verify: null,
  },
] as const;

export const heroSlides = [
  {
    video: "/media/oilgas.mp4",
    kicker: "Offshore & Process",
    headline: ["Built for", "plant that"],
    accent: "never stops",
    body: "Offshore platforms, refineries and process facilities — piping design, stress analysis and E&I systems engineered to run continuously.",
  },
  {
    video: "/media/engineer.mp4",
    kicker: "Construction Support",
    headline: ["Engineers", "on your"],
    accent: "site",
    body: "Site supervision, quality checks and progress tracking. Our engineers resolve issues where the work is actually happening.",
  },
  {
    video: "/media/plant.mp4",
    kicker: "Process Plant",
    headline: ["From P&ID", "to"],
    accent: "commissioned",
    body: "Piping layouts, HAZOP studies and automation design for process and renewable energy plant, through to system testing.",
  },
  {
    video: "/media/drawing.mp4",
    kicker: "Structural Detailing",
    headline: ["Precision in", "every"],
    accent: "connection",
    body: "Steel detailing, shop drawings and material take-offs. Every drawing independently checked before it reaches your fabrication floor.",
  },
  {
    video: "/media/crane.mp4",
    kicker: "Structural Engineering",
    headline: ["Structures", "that"],
    accent: "stand up",
    body: "Advanced structural analysis, connection design and construction documentation for high-rise and mission-critical structures.",
  },
] as const;

export const about = {
  mission:
    "To deliver coordinated designs on time so clients can control costs and reduce rework in the workshop and on site.",
  vision:
    "To be a trusted global partner in engineering and BIM, helping clients create sustainable facilities that are easier to build, operate and maintain.",
  values: [
    { title: "Precision", icon: "Crosshair", body: "We check dimensions, loads and connections against site conditions and supplier data." },
    { title: "Quality", icon: "ShieldCheck", body: "We check drawings, models and calculations against project requirements before release." },
    { title: "Integrity", icon: "Scale", body: "We explain our assumptions, flag risks early and take responsibility for our decisions." },
    { title: "Innovation", icon: "Lightbulb", body: "We use 3D modelling and simulation to test design options before fabrication begins." },
    { title: "Commitment", icon: "Clock", body: "We agree milestones with clients and keep them informed of progress and changes." },
    { title: "Partnership", icon: "Users", body: "We bring designers, fabricators and site teams together to resolve technical queries." },
  ],
  standards: [
    { code: "ISO 9001", name: "Quality management" },
    { code: "ISO 14001", name: "Environmental management" },
    { code: "ISO 19650", name: "BIM information management" },
  ],
} as const;

/**
 * PLACEHOLDER PROJECT DATA — replace with Mikan's real portfolio.
 * Keep the shape; swap titles, sectors, locations, scope figures and images.
 */
export const projects = [
  {
    id: "sg-data-centre",
    clientType: "Main contractor, South East Asia",
    clientAbout: "A regional main contractor delivering hyperscale facilities for cloud operators, working to tight commissioning dates with heavy MEP content.",
    challenge: "Mechanical, electrical and containment packages were designed by separate consultants. Clashes were surfacing on site, costing rework and threatening the commissioning programme.",
    approach: "We federated all discipline models in Navisworks, ran weekly clash cycles with the design team, and reissued coordinated layouts and builderswork openings ahead of each construction package.",
    outcome: "Model delivered clash-free at LOD 400 before steel erection. Site RFIs on MEP coordination fell sharply across the remaining programme.",
    services: ["BIM Service", "Electrical & Instrumentation"],
    deliverables: ["Federated Revit model", "Clash detection reports", "Coordinated MEP layouts", "Builderswork openings", "Cable routing & containment", "As-built model"],

    title: "Hyperscale Data Centre",
    client: "Confidential",
    sector: "Data Centres",
    location: "Singapore",
    year: "2024",
    image: "/media/datacentre.jpg",
    scope: "MEP coordination & E&I design",
    metrics: [
      { label: "Model", value: "LOD 400" },
      { label: "Clashes resolved", value: "2,400" },
      { label: "Duration", value: "22 wks" },
    ],
    disciplines: ["BIM Service", "Electrical & Instrumentation"],
    standards: ["ISO 19650", "IEC 60364"],
  },
  {
    id: "au-warehouse",
    clientType: "Steel fabricator, Australia",
    clientAbout: "An Australian fabricator supplying portal-frame distribution facilities, running a full shop floor and needing detailing capacity that matched their throughput.",
    challenge: "A compressed fabrication window meant shop drawings were needed faster than the in-house detailing team could produce them, without any drop in accuracy.",
    approach: "We modelled the full frame in Tekla to the fabricator's own connection standards, issued drawings in release packages aligned to their cutting schedule, and ran independent checks on every sheet.",
    outcome: "1,850 tonnes detailed and issued in sixteen weeks. Drawings released in sequence with fabrication, so the shop was never waiting on engineering.",
    services: ["Structural Engineering"],
    deliverables: ["3D Tekla model", "Shop & part drawings", "Erection drawings", "Material take-offs", "Connection details", "Revision register"],

    title: "Distribution Facility",
    client: "Confidential",
    sector: "Warehousing & Logistics",
    location: "Australia",
    year: "2024",
    image: "/media/warehouse.jpg",
    scope: "Structural steel detailing",
    metrics: [
      { label: "Steel", value: "1,850 T" },
      { label: "Drawings", value: "3,200" },
      { label: "Duration", value: "16 wks" },
    ],
    disciplines: ["Structural Engineering"],
    standards: ["AS/NZS 5131"],
  },
  {
    id: "in-process-plant",
    clientType: "Process operator, India",
    clientAbout: "A process operator expanding an existing plant while keeping the running facility in production throughout the works.",
    challenge: "New pipework had to tie into live systems within a congested existing plant, with stress and HAZOP requirements that could not be compromised.",
    approach: "We produced piping layouts and isometrics against a surveyed model of the existing plant, ran CAESAR II stress analysis on all critical lines, and supported the client's HAZOP sessions.",
    outcome: "1,400 isometrics issued with a validated line list. Tie-ins executed during planned shutdown windows without unplanned production loss.",
    services: ["Process Plant", "Engineering Consultation"],
    deliverables: ["Piping GA & layouts", "Isometric drawings", "Pipe stress analysis", "Line list & tie-in schedule", "HAZOP support", "Support design"],

    title: "Process Plant Expansion",
    client: "Confidential",
    sector: "Industrial & Process",
    location: "India",
    year: "2023",
    image: "/media/s-process.jpg",
    scope: "Piping design & stress analysis",
    metrics: [
      { label: "Isometrics", value: "1,400" },
      { label: "Line list", value: "860" },
      { label: "Duration", value: "28 wks" },
    ],
    disciplines: ["Process Plant", "Engineering Consultation"],
    standards: ["ASME B31.3"],
  },
  {
    id: "offshore-platform",
    clientType: "Offshore operator, South East Asia",
    clientAbout: "An offshore operator upgrading a producing platform topside, where structural weight and environmental loading governed every design decision.",
    challenge: "New topside modules had to be added to an existing jacket without exceeding its capacity, under wave, wind and operational load cases to API and DNV.",
    approach: "We modelled the topside in SACS, ran 180 load combinations including CFD-derived wind loading, and iterated the structural arrangement until weight and capacity reconciled.",
    outcome: "3,100 tonnes of topside steel analysed and detailed within the existing jacket capacity. Design approved by the operator's certifying authority.",
    services: ["Offshore Services", "Structural Engineering"],
    deliverables: ["SACS structural model", "Load case analysis", "CFD wind study", "Topside steel detailing", "Lift & transport analysis", "Certification support"],

    title: "Offshore Platform Topside",
    client: "Confidential",
    sector: "Oil, Gas & Offshore",
    location: "South East Asia",
    year: "2023",
    image: "/media/s-offshore.jpg",
    scope: "Structural analysis & CFD",
    metrics: [
      { label: "Steel", value: "3,100 T" },
      { label: "Load cases", value: "180" },
      { label: "Duration", value: "34 wks" },
    ],
    disciplines: ["Offshore Services", "Structural Engineering"],
    standards: ["API RP 2A", "DNV"],
  },
  {
    id: "ie-commercial",
    clientType: "Developer, Ireland",
    clientAbout: "An Irish developer delivering a commercial high-rise with a steel frame and significant services coordination across eighteen floors.",
    challenge: "Steelwork detailing and MEP coordination were running in parallel on a tight programme, with EN 1090 execution-class requirements to satisfy.",
    approach: "We detailed the frame in Tekla to EN 1090 EXC3 and ran MEP coordination from the same federated model, so penetrations and services routes were resolved before fabrication released.",
    outcome: "2,400 tonnes detailed across eighteen floors with coordinated services. Fabrication and MEP packages released without sequencing conflicts.",
    services: ["Structural Engineering", "BIM Service"],
    deliverables: ["Tekla steel model", "Shop & erection drawings", "EN 1090 documentation", "MEP coordination", "Penetration schedules", "Material take-offs"],

    title: "Commercial High-Rise",
    client: "Confidential",
    sector: "Commercial & High-Rise",
    location: "Ireland",
    year: "2025",
    image: "/media/highrise.jpg",
    scope: "Steel detailing & BIM coordination",
    metrics: [
      { label: "Steel", value: "2,400 T" },
      { label: "Floors", value: "18" },
      { label: "Duration", value: "26 wks" },
    ],
    disciplines: ["Structural Engineering", "BIM Service"],
    standards: ["EN 1090", "Eurocode"],
  },
  {
    id: "bridge-infra",
    clientType: "Infrastructure authority, India",
    clientAbout: "A state infrastructure authority delivering highway bridge structures across twelve spans on a single corridor contract.",
    challenge: "Twelve spans with varying geometry had to be documented consistently to IS 800 and AISC 360, with drawings suitable for multiple fabricators.",
    approach: "We built a parametric detailing approach so span variations reused validated connection details, then issued a consistent drawing set with a controlled revision register.",
    outcome: "1,100 drawings issued across twelve spans in twenty weeks, with a single detailing standard applied throughout the corridor.",
    services: ["Structural Engineering"],
    deliverables: ["Structural detailing", "Span drawings", "Connection details", "Bar bending schedules", "Material take-offs", "Drawing register"],

    title: "Highway Bridge Structures",
    client: "Confidential",
    sector: "Infrastructure",
    location: "India",
    year: "2023",
    image: "/media/bridge.jpg",
    scope: "Structural detailing & documentation",
    metrics: [
      { label: "Spans", value: "12" },
      { label: "Drawings", value: "1,100" },
      { label: "Duration", value: "20 wks" },
    ],
    disciplines: ["Structural Engineering"],
    standards: ["IS 800", "AISC 360"],
  },
] as const;

/**
 * PLACEHOLDER CLIENT MARKS — no real client names or logos.
 * Replace `name` with real clients once cleared, and swap for SVG logos.
 */
/** Real client logos, supplied by Mikan. `wide` marks a landscape
 *  lockup so the marquee can give it more room than a square mark. */
export const clientMarks = [
  { name: "Ingersoll Rand",  file: "/clients/ingersoll-rand.png",  wide: true, solid: false },
  { name: "Veolia",          file: "/clients/veolia.png", wide: false, solid: false },
  { name: "Gradiant",        file: "/clients/gradiant.png", wide: false, solid: false },
  { name: "Glanua",          file: "/clients/glanua.png",          wide: true, solid: false },
  { name: "Hertel · Altrad", file: "/clients/hertel-altrad.png",   wide: true, solid: false },
  { name: "Rotary",          file: "/clients/rotary.png", wide: false, solid: true },
  { name: "Hiap Seng Engineering", file: "/clients/hiap-seng.png", wide: false, solid: false },
  { name: "Hiap Seng FZC",   file: "/clients/hiap-seng-fzc.png", wide: false, solid: false },
  { name: "Hai Leck",        file: "/clients/hai-leck.png", wide: false, solid: false },
  { name: "Falcor",          file: "/clients/falcor.png", wide: false, solid: true },
  { name: "Promech Engineering", file: "/clients/promech.png",     wide: true, solid: false },
  { name: "Addcel Engineering",  file: "/clients/addcel.png",      wide: true, solid: false },
  { name: "Unidive Subsea",  file: "/clients/unidive.png",         wide: true, solid: false },
  { name: "Callan Precision Engineering", file: "/clients/callan.png", wide: true, solid: false },
  { name: "Peerless",        file: "/clients/peerless.png",        wide: true, solid: false },
  { name: "AWIN",            file: "/clients/awin.png", wide: false, solid: false },
  { name: "Egyptian Refining Company", file: "/clients/erc.svg", wide: true, solid: false },
] as const;

/** Open roles — based on Mikan's live job postings. Update as vacancies change. */
export const jobs = [
  {
    id: "structural-steel-detailer",
    title: "Structural Steel Detailer",
    discipline: "Structural Engineering",
    location: "Thuckalay, Tamil Nadu",
    type: "Full-time",
    experience: "1–3 years",
    summary:
      "Produce 3D steel models, shop and erection drawings, and material take-offs for Indian and international projects.",
    responsibilities: [
      "Create and modify 3D structural steel models",
      "Prepare shop drawings, part drawings and assembly drawings",
      "Generate material take-offs and advance bills of material",
      "Review drawings for accuracy, constructability and standard compliance",
      "Incorporate client and checker comments through revision cycles",
    ],
    requirements: [
      "Diploma or degree in Civil or Mechanical Engineering",
      "Understanding of structural steel drawings and connection standards",
      "Tekla Structures or Advance Steel experience",
      "Knowledge of AS/NZS or AISC detailing practice an advantage",
      "Freshers with strong fundamentals will be considered",
    ],
  },
  {
    id: "revit-mep-engineer",
    title: "Revit MEP Engineer",
    discipline: "BIM Service",
    location: "Thuckalay, Tamil Nadu",
    type: "Full-time",
    experience: "2+ years",
    summary:
      "Build and coordinate Revit MEP models for international BIM projects across mechanical, electrical, plumbing and fire protection.",
    responsibilities: [
      "Model HVAC ducting, piping, cable tray and supports in Revit",
      "Run clash detection in Navisworks and resolve with discipline leads",
      "Generate plans, sections, elevations and schedules from the model",
      "Maintain model updates through design and construction stages",
      "Coordinate with engineers and BIM coordinators across time zones",
    ],
    requirements: [
      "Revit MEP certification or 2+ years in Revit MEP / BIM modelling",
      "Working knowledge of AutoCAD and Navisworks",
      "Understanding of ISO 19650 and LOD conventions",
      "Willingness to work on international projects",
    ],
  },
  {
    id: "electrical-instrumentation-engineer",
    title: "Electrical & Instrumentation Engineer",
    discipline: "Electrical & Instrumentation",
    location: "Thuckalay, Tamil Nadu",
    type: "Full-time",
    experience: "1–3 years",
    summary:
      "Support E&I design and engineering for industrial and infrastructure projects, from single line diagrams to loop drawings.",
    responsibilities: [
      "Prepare and review E&I drawings and design documents",
      "Produce single line diagrams, cable schedules and routing layouts",
      "Develop loop drawings, hook-up drawings and panel layouts",
      "Carry out load calculations and cable sizing",
      "Coordinate with mechanical, piping and civil disciplines",
    ],
    requirements: [
      "Degree or diploma in Electrical or Instrumentation Engineering",
      "AutoCAD Electrical experience; ETAP an advantage",
      "Familiarity with IEC 60364, IS 732 or NEC",
      "Clear written English for international correspondence",
    ],
  },
  {
    id: "document-controller",
    title: "Document Controller",
    discipline: "Project Support",
    location: "Thuckalay, Tamil Nadu",
    type: "Full-time",
    experience: "1–3 years",
    summary:
      "Maintain drawing registers, revision control and transmittals across concurrent engineering projects.",
    responsibilities: [
      "Maintain drawing registers and revision histories",
      "Issue transmittals and track client comment status",
      "Control document numbering and filing conventions",
      "Support engineering and project teams with retrieval and reporting",
    ],
    requirements: [
      "Experience in document control within engineering or construction",
      "Strong attention to detail and record discipline",
      "Proficiency with spreadsheets and document management systems",
    ],
  },
] as const;

/** Quote wizard steps — one question per screen. */
export const quoteSteps = [
  {
    id: "discipline",
    question: "Service required",
    hint: "Pick the service closest to your scope — we'll refine it together.",
    multi: false,
    options: [
      { value: "Piping Design & Engineering", label: "Piping Design & Engineering", meta: "Layouts, isometrics, GA drawings" },
      { value: "Pipe Stress Analysis", label: "Pipe Stress Analysis", meta: "CAESAR II, code compliance" },
      { value: "Hydraulic Calculations", label: "Hydraulic Calculations", meta: "Line sizing, pressure drop" },
      { value: "Process & Surge Analysis", label: "Process & Surge Analysis", meta: "Transients, water hammer" },
      { value: "Structural Design & Engineering", label: "Structural Design & Engineering", meta: "Steel, concrete, detailing" },
      { value: "Finite Element Analysis (FEA)", label: "Finite Element Analysis (FEA)", meta: "Stress, fatigue, buckling" },
      { value: "Computational Fluid Dynamics (CFD)", label: "Computational Fluid Dynamics (CFD)", meta: "Flow, thermal, dispersion" },
      { value: "Multiple Services / Integrated Engineering", label: "Multiple Services / Integrated Engineering", meta: "Combined scope" },
      { value: "Other", label: "Other", meta: "Tell us in the brief" },
    ],
  },
  {
    id: "software",
    question: "Which software is the project in?",
    hint: "Select every platform that applies.",
    multi: true,
    options: [
      { value: "Tekla Structures", label: "Tekla", meta: "Structural steel" },
      { value: "Revit", label: "Revit", meta: "BIM / MEP" },
      { value: "AutoCAD", label: "AutoCAD", meta: "2D drafting" },
      { value: "Advance Steel", label: "Advance Steel", meta: "Steel detailing" },
      { value: "Navisworks", label: "Navisworks", meta: "Clash detection" },
      { value: "STAAD.Pro", label: "STAAD.Pro", meta: "Analysis" },
      { value: "CAESAR II", label: "CAESAR II", meta: "Pipe stress" },
      { value: "Not sure yet", label: "Not sure", meta: "We'll advise" },
    ],
  },
  {
    id: "standard",
    question: "Which standard governs the work?",
    hint: "The code your project is assessed against.",
    multi: false,
    options: [
      { value: "AS/NZS", label: "AS / NZS", meta: "Australia & NZ" },
      { value: "AISC", label: "AISC", meta: "United States" },
      { value: "BS / EN Eurocode", label: "BS / EN", meta: "UK & Europe" },
      { value: "IS codes", label: "IS", meta: "India" },
      { value: "API / DNV", label: "API / DNV", meta: "Offshore" },
      { value: "Other or unsure", label: "Other", meta: "Tell us below" },
    ],
  },
  {
    id: "size",
    question: "How big is the scope?",
    hint: "A rough figure is fine — it sets the team size.",
    multi: false,
    options: [
      { value: "Under 500 T / 500 drawings", label: "Small", meta: "< 500 T or 500 drawings" },
      { value: "500–2,000 T / 2,000 drawings", label: "Medium", meta: "500 – 2,000 T" },
      { value: "2,000–5,000 T", label: "Large", meta: "2,000 – 5,000 T" },
      { value: "Over 5,000 T", label: "Major", meta: "5,000 T +" },
      { value: "Ongoing capacity", label: "Retainer", meta: "Continuous support" },
    ],
  },
  {
    id: "timing",
    question: "When do you need it?",
    hint: "We'll tell you honestly if it's achievable.",
    multi: false,
    options: [
      { value: "Immediately", label: "Immediately", meta: "Starting now" },
      { value: "Within 1 month", label: "1 month", meta: "Planning ahead" },
      { value: "1–3 months", label: "1–3 months", meta: "Early stage" },
      { value: "Just exploring", label: "Exploring", meta: "Budgeting only" },
    ],
  },
] as const;

/** The 12 industries, in the client's own order and words. `focus` keeps
 *  the subject in view when the photo is cropped. */
export const industries = [
  {
    id: "water-wastewater",
    name: "Water & Wastewater",
    image: "/sectors/water-wastewater.jpg",
    focus: "object-[30%_60%]",
    body: [
      "We design pumping stations, treatment skids, storage tanks, pipework and reinforced concrete foundations for water and wastewater plants.",
      "For upgrades, we use site surveys and laser scans to model new connections. Hydraulic and surge analyses help us check pump duties, pressure losses and the effects of sudden pump stops.",
    ],
  },
  {
    id: "data-centres",
    name: "Data Centres",
    image: "/sectors/data-centres.jpg",
    focus: "object-center",
    body: [
      "We design heating, ventilation and air conditioning (HVAC) systems. Building information modelling (BIM) helps us coordinate ductwork, chilled water pipes and cable trays.",
      "We detail modular pipe racks and cooling skids, assess support loads and use site scans to check that technicians can reach valves and remove equipment.",
    ],
  },
  {
    id: "oil-gas",
    name: "Oil & Gas",
    image: "/sectors/oil-gas.jpg",
    focus: "object-center",
    body: [
      "We design pressure vessels, separators, process piping and skids. We coordinate HVAC ducts for control rooms and detail pipe racks and equipment foundations.",
      "For plant upgrades, we survey tie-ins and update the 3D model. We analyse pipe stresses and check nozzle loads against the equipment supplier’s limits.",
    ],
  },
  {
    id: "offshore-marine",
    name: "Offshore & Marine",
    image: "/sectors/offshore-marine.jpg",
    focus: "object-center",
    body: [
      "We design and detail topside modules, helideck structures and local hull reinforcement. We check how lifting and transport loads affect each module.",
      "For winches and other heavy equipment, we use finite element analysis (FEA) to check stresses and deflections in the foundations and supporting deck.",
    ],
  },
  {
    id: "pharmaceuticals",
    name: "Pharmaceuticals",
    image: "/sectors/pharmaceuticals.jpg",
    focus: "object-center",
    body: [
      "In cleanrooms, we coordinate HVAC supply and return ducts with process piping and clean utilities. We detail modular pipe racks, equipment skids and supporting steelwork.",
      "For clean-in-place (CIP) systems, we model supply and return lines. Site surveys help us check tie-ins, pipe slopes and access around existing equipment.",
    ],
  },
  {
    id: "chemicals",
    name: "Chemicals",
    image: "/sectors/chemicals.jpg",
    focus: "object-center",
    body: [
      "We design dosing skids, storage tanks and transfer lines for chemical plants. We check material compatibility and calculate pressure losses for each fluid.",
      "We route HVAC ducts around equipment, conveyors and modular pipe racks. We also detail foundations, conveyor supports and clean-in-place (CIP) piping.",
    ],
  },
  {
    id: "steel-heavy-construction",
    name: "Steel & Heavy Construction",
    image: "/sectors/steel-heavy-construction.jpg",
    focus: "object-[center_35%]",
    body: [
      "We design steel frames, connections, reinforced concrete footings and temporary works. We prepare calculations, quantity take-offs, fabrication drawings and erection plans.",
      "We review shop drawings with fabricators, check dimensions and resolve clashes before issue. During installation, we survey the steelwork to verify alignment.",
    ],
  },
  {
    id: "renewable-energy",
    name: "Renewable Energy",
    image: "/sectors/renewable-energy.jpg",
    focus: "object-center",
    body: [
      "For rooftop solar projects, we prepare photovoltaic panel layouts, detail mounting structures and check roof loads on homes, high-rise buildings and industrial plants.",
      "We also design wind turbine foundations and equipment supports for bioenergy, hydropower and green hydrogen projects.",
    ],
  },
  {
    id: "petrochemicals",
    name: "Petrochemicals",
    image: "/sectors/petrochemicals.jpg",
    focus: "object-center",
    body: [
      "We design process piping, vessel supports and modular skids for refineries and petrochemical plants. We route HVAC ducts to avoid clashes with piping and steelwork.",
      "Before a shutdown, we verify tie-ins, update the 3D model from laser scans and check pipe movement. Our spool drawings let fabricators prepare pipe sections in advance.",
    ],
  },
  {
    id: "power-generation",
    name: "Power Generation & Utilities",
    image: "/sectors/power-generation.jpg",
    focus: "object-center",
    body: [
      "We design steam and cooling water pipework, pipe supports and equipment foundations. We coordinate connections to boilers, turbines and condensers.",
      "For overhead transmission lines, we design steel support structures and prepare structural calculations, foundation details and fabrication drawings.",
    ],
  },
  {
    id: "storage-terminals",
    name: "Storage Terminals",
    image: "/sectors/storage-terminals.jpg",
    focus: "object-[45%_center]",
    body: [
      "We design storage tanks, access platforms and transfer piping between jetties, tank farms and loading bays. We check pump duties and pressure losses at the required flow rates.",
      "For tank modifications, we assess nozzle loads and detail the reinforcement, pipe supports and connections needed for the new layout.",
    ],
  },
  {
    id: "semiconductors",
    name: "Semiconductors & Electronics",
    image: "/sectors/semiconductors.jpg",
    focus: "object-center",
    body: [
      "We coordinate cleanroom HVAC ducts, high-purity piping and utility connections with production equipment. We detail modular pipe racks, utility skids and their supports.",
      "Before new equipment arrives, we update the 3D model using site scans and supplier drawings. We check the delivery route, connection points and maintenance access.",
    ],
  },
] as const;
