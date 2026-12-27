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

export const stats = [
  { value: 30, suffix: "+", label: "Staff", note: "Engineers, detailers and coordinators" },
  { value: 300, suffix: "+", label: "Projects", note: "Delivered across seven disciplines" },
  { value: 100, suffix: "+", label: "Clients", note: "Contractors, fabricators and owners" },
  { value: 10, suffix: "+", label: "Countries served", note: "From offices in Ireland, Singapore, India and the UAE" },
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
    focus: "object-center",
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
    focus: "object-center",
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
    focus: "object-center",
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
