/** Services content, word for word from the client's "service-comments.pptx" and
 *  "Mikan - Engineering Services - 16 Services.pptx" and
 *  "Lifting & Rigging Engineering.pptx".
 *  The page, the header menu, the home carousel and the footer all read it. */

import { talkLabel } from "@/lib/site";

export type Service = {
  id: string; index: string; title: string;
  /** Shorter name for the menus. */
  short?: string;
  /** Tall picture for cards with text over the lower half. */
  image: string;
  /** Landscape picture with the subject whole. */
  wide: string;
  /** Silent looping clip shown instead of `wide` on the Services page. */
  video?: string;
  intro: string;
  /** "mailto:" opens an email to sales about this service. */
  link?: { label: string; href: string };
  /** The matching projects. */
  work: { label: string; href: string };
  /** Services 13 and 14 have their own sections instead. */
  expertise?: { title: string; body: string }[];
};

/** The opening sentence of a service's introduction, for cards and menus. */
export const opening = (s: Service) => s.intro.match(/^.*?[.](?=\s|$)/)?.[0] ?? s.intro;

export const servicesIntro = [
  "Mikan brings engineering design, BIM coordination and procurement together for new facilities and upgrades to operating plants.",
  "We coordinate design reviews with your suppliers and installers so they can check connections and access before fabrication.",
  "We agree the design codes and editions with you. Depending on the project, these may include US standards, Indian Standards (IS), Japanese Industrial Standards (JIS) or Eurocodes with the relevant National Annexes."
];

export const clients = {
  lead: "Mikan can deliver a complete engineering and procurement package or support your team with structural design, pipe stress analysis and BIM coordination. We agree the scope, responsibilities and delivery dates before work begins.",
  groups: [
    {
      icon: "Building2",
      title: "EPC and EPCM contractors",
      body: "Before you price a tender, we prepare material take-offs and identify gaps in supplier quotations. After award, we review vendor drawings and schedule design releases around procurement and construction milestones."
    },
    {
      icon: "Factory",
      title: "Plant owners and operators",
      body: "We survey tie-in points and check whether existing structures can carry new equipment. With your operations team, we identify which upgrades can proceed while the plant runs and which require a shutdown."
    },
    {
      icon: "Hammer",
      title: "Steel and piping fabricators",
      body: "We agree spool sizes, field joints and transport limits with your workshop. Consistent piece marks and spool numbers help crews match steel shop drawings and piping isometrics to material lists on site."
    },
    {
      icon: "Container",
      title: "Equipment and skid manufacturers",
      body: "We design skid frames and pipework, check nozzle loads and allow space for maintenance. Your client receives connection details, anchor layouts and foundation loads to integrate the skid into the plant."
    },
    {
      icon: "DraftingCompass",
      title: "Consultants, architects and BIM teams",
      body: "We follow your BIM execution plan to coordinate steelwork, pipework, ductwork and cable trays. We work with each discipline to resolve clashes and check that the model and drawings reflect agreed changes."
    },
    {
      icon: "HardHat",
      title: "Construction and commissioning teams",
      body: "When site conditions differ from the drawings, we assess the impact and issue revised details for approval. We help resolve commissioning queries and update as-built records to reflect verified site changes."
    }
  ],
  checks: {
    title: "Independent checks before issue",
    body: "Our quality team checks calculations, models and drawings against your specifications and the applicable design codes."
  },
  quote: {
    title: talkLabel,
    body: "Send your scope, available drawings and required delivery date."
  }
};

export const services: Service[] = [
  {
    id: "engineering-consultancy",
    index: "01",
    title: "Engineering consultancy",
    image: "/services/engineering-consultancy.webp",
    wide: "/services/engineering-consultancy-wide.webp",
    intro: "We compare design options against your production targets, budget and available space. For upgrades, we assess how much of the existing plant you can retain and what work will require a shutdown.",
    work: { label: "View our projects", href: "/projects" },
    link: {
      label: "Discuss a feasibility study",
      href: "mailto:"
    },
    expertise: [
      {
        title: "Tender and feasibility studies",
        body: "We review feed conditions, required output and process constraints. We prepare preliminary quantities and equipment data sheets, then identify gaps in supplier quotations so you can compare bids on the same basis."
      },
      {
        title: "Front-end engineering design (FEED)",
        body: "We agree the design basis and calculate equipment duties. Process flow diagrams, piping and instrumentation diagrams (P&IDs) and preliminary layouts show how each option would operate."
      },
      {
        title: "Site surveys and upgrade planning",
        body: "We check site measurements and laser scans against existing drawings. We identify tie-ins, access limits and temporary arrangements so your operators can plan the changeover."
      },
      {
        title: "Equipment selection and capacity",
        body: "We check whether existing equipment can meet a higher duty. Where a change is needed, we compare modification and replacement options and prepare specifications for supplier enquiries."
      }
    ]
  },
  {
    id: "bim-digital-coordination",
    index: "02",
    title: "BIM & digital coordination",
    image: "/services/bim-digital-coordination.webp",
    wide: "/services/bim-digital-coordination-wide.webp",
    intro: "We combine building and plant systems in one 3D model. When a supplier changes an equipment layout, your team can see which connections, supports and maintenance routes need to move.",
    work: { label: "View BIM projects", href: "/projects/plant-modelling-and-bim" },
    link: {
      label: "Explore structural design",
      href: "#civil-structural-engineering"
    },
    expertise: [
      {
        title: "Site surveys and scan-to-BIM",
        body: "We build the existing plant model from laser scans, survey data and available records. We identify tie-in points and flag concealed services or dimensions that need site verification."
      },
      {
        title: "Multidisciplinary 3D modelling",
        body: "We coordinate architecture, façades, landscaping, civil works and structures with equipment and piping in one 3D model. We check HVAC, electrical and instrumentation routes, plumbing, fire protection and underground utilities against supplier models and flag clashes before fabrication."
      },
      {
        title: "Supplier reviews and clash checks",
        body: "We compare supplier drawings with nozzle locations, support points and installation clearances in the model. We assign clashes to the relevant designers and recheck each area after they update it."
      },
      {
        title: "Fabrication and as-built information",
        body: "We check fabrication drawings against the coordinated model across work packages. For handover, we update models, plans and sections to reflect changes your site team has verified."
      }
    ]
  },
  {
    id: "civil-structural-engineering",
    index: "03",
    title: "Civil & structural engineering",
    image: "/services/civil-structural-engineering.webp",
    wide: "/services/civil-structural-engineering-wide.webp",
    intro: "We design new buildings and industrial structures and assess existing facilities for upgrades. We trace loads through the frame, connections and foundations to identify where strengthening may be necessary.",
    work: { label: "View structural projects", href: "/projects/structural-engineering" },
    link: {
      label: "Explore temporary works",
      href: "#temporary-works-design"
    },
    expertise: [
      {
        title: "Buildings and industrial structures",
        body: "We design steel and reinforced concrete frames for high-rise buildings, warehouses and industrial plants. We coordinate bracing, equipment platforms and service openings with operating loads and access needs."
      },
      {
        title: "Foundations and concrete detailing",
        body: "We use ground data and support reactions to design building and equipment foundations. We detail beams, slabs and precast elements, including reinforcement, embedded items and anchor bolts."
      },
      {
        title: "Steel connections and load capacity",
        body: "We check pipe racks, equipment frames and platforms for new loads. We calculate connection forces and verify the capacity of brackets, base plates and anchors before detailing any strengthening."
      },
      {
        title: "Fabrication and erection drawings",
        body: "We prepare general arrangements, connection details and fabrication drawings for buildings and industrial steelwork. Matching piece marks on shop drawings and erection plans help crews locate each member."
      }
    ]
  },
  {
    id: "temporary-works-design",
    index: "04",
    title: "Temporary works design",
    image: "/services/temporary-works-design.webp",
    wide: "/services/temporary-works-design-wide.webp",
    intro: "During construction or a shutdown, the way a structure carries load can change as crews open a slab, lift equipment or remove supports. We design temporary works for each agreed stage and show your contractor the loads, restraints and access requirements.",
    work: { label: "View temporary works projects", href: "/projects/temporary-works" },
    link: {
      label: "Explore permanent structures",
      href: "#civil-structural-engineering"
    },
    expertise: [
      {
        title: "Scaffolding and access platforms",
        body: "To provide access to a tank roof, we designed scaffold towers around the perimeter and calculated support loads. Our drawings showed ladder routes, guardrails, tower connections, guy ropes, turnbuckles and anchor blocks."
      },
      {
        title: "Shoring and propping",
        body: "We assess how loads transfer when a contractor cuts a floor opening or removes part of a structure. Our propping layouts show support positions and reactions so the team can check the structure beneath each temporary support."
      },
      {
        title: "Ground and excavation support",
        body: "We review ground conditions, excavation depth, nearby utilities and loads from adjacent structures and plant. We develop calculations and support layouts for the excavation stages agreed with your contractor."
      },
      {
        title: "Temporary frames and lifting supports",
        body: "We check bracing, lifting frames and supports for the planned installation and removal sequence. The drawings state design loads and constraints. Your contractor manages erection, inspection and use on site."
      }
    ]
  },
  {
    id: "procurement-supply",
    index: "05",
    title: "Procurement & supply",
    image: "/services/procurement-supply.webp",
    wide: "/services/procurement-supply-wide.webp",
    intro: "Mikan can support your purchasing team or purchase and supply equipment and materials under an agreed contract. We coordinate supplier drawings, inspections and deliveries with your installation schedule.",
    work: { label: "View supply projects", href: "/projects/fabrication-and-supply" },
    link: {
      label: talkLabel,
      href: "mailto:"
    },
    expertise: [
      {
        title: "Specifications and bid evaluation",
        body: "We prepare purchase specifications, data sheets and quantities from process duties and piping classes. We compare technical offers and identify deviations in performance, materials and documentation before you order."
      },
      {
        title: "Purchasing and supply",
        body: "We source PTFE-lined pipe spools, fittings and valves, as well as structural steelwork and access platforms. Our export work includes flanged tank vents and a spray ball for internal tank cleaning."
      },
      {
        title: "Supplier drawings and quality records",
        body: "We check equipment loads, nozzle positions and anchor layouts against the plant model. We review material certificates, dimensional reports and inspection records against the purchase order."
      },
      {
        title: "Delivery and installation support",
        body: "We track deliveries against site priorities, reconcile packing lists with orders and respond to installation queries. We update connection drawings after approved changes and compile supplier records for handover."
      }
    ]
  },
  {
    id: "offshore-marine-engineering",
    index: "06",
    title: "Offshore & marine engineering",
    image: "/services/offshore-marine-engineering.webp",
    wide: "/services/offshore-marine-engineering-wide.webp",
    intro: "We design offshore modules and onshore skids around the process duty, installation space and maintenance needs. We assess how the frame carries loads during lifting, transport and operation.",
    work: { label: "View offshore skid projects", href: "/projects/skid-design" },
    link: {
      label: "Explore skid packages",
      href: "#mechanical-equipment-skid-design"
    },
    expertise: [
      {
        title: "Module and skid layouts",
        body: "We arrange vessels, pumps and instruments in 3D around the available footprint and tie-ins. We route the pipework to suit process requirements and check space for installation, servicing and equipment removal."
      },
      {
        title: "Deck loads and strengthening",
        body: "We use structural drawings and inspection records to check the steelwork below each support. We calculate deck reactions and detail strengthening where the proposed loads exceed the available capacity."
      },
      {
        title: "Lifting and transport engineering",
        body: "We review equipment weights and the centre of gravity for the proposed lift. For an offshore water treatment package, we analysed the frame and spreader beam and issued drawings showing the lifting arrangement."
      },
      {
        title: "Piping and equipment connections",
        body: "We check line sizes, pipe stresses and nozzle loads against supplier limits. We coordinate access around valves and removable components, then issue isometrics, steelwork details and foundation or deck connection drawings."
      }
    ]
  },
  {
    id: "process-plant-piping",
    index: "07",
    title: "Process plant & piping engineering",
    image: "/services/process-plant-piping.webp",
    wide: "/services/process-plant-piping-wide.webp",
    intro: "We design process and utility systems for new plants and upgrades. Our team coordinates equipment selection and pipe routing with the operating, installation and shutdown constraints at your site.",
    work: { label: "View piping projects", href: "/projects/piping-and-pipe-stress" },
    link: {
      label: "Explore equipment and skids",
      href: "#mechanical-equipment-skid-design"
    },
    expertise: [
      {
        title: "Process design and hydraulics",
        body: "We develop flow diagrams and P&IDs, size lines and calculate system pressure losses. We select pumps, tanks, vessels, valves and instruments to meet the required operating conditions."
      },
      {
        title: "Plant layout and maintenance access",
        body: "We route piping between equipment and tie-ins, coordinating supports with structures, ducts and cable trays. Operators and installers can review the installation sequence, valve access and equipment replacement routes in 3D."
      },
      {
        title: "Pipe stress and support design",
        body: "We assess thermal movement, support reactions and nozzle loads. On an oil and gas project, we used the same piping geometry for the stress model, general arrangements and fabrication isometrics."
      },
      {
        title: "Isometrics and spool drawings",
        body: "We agree spool lengths and field joints with your fabricator, taking transport and installation limits into account. Our drawings identify welds, fittings, supports and materials for each spool."
      }
    ]
  },
  {
    id: "renewable-energy-storage",
    index: "08",
    title: "Renewable energy & storage",
    image: "/services/renewable-energy-storage.webp",
    wide: "/services/renewable-energy-storage-wide.webp",
    intro: "We assess how much generation and storage capacity a site can accommodate. Our layouts account for structural capacity, cable routes and the space crews need to install and maintain equipment.",
    work: { label: "View renewable energy projects", href: "/projects/renewable-energy" },
    link: {
      label: "Explore structural design",
      href: "#civil-structural-engineering"
    },
    expertise: [
      {
        title: "Rooftop and ground-mounted solar",
        body: "We compare array layouts for usable area, shading and expected energy yield. On roofs, we check how panel and mounting loads transfer into the structure and confirm access around existing equipment."
      },
      {
        title: "Support frames and foundations",
        body: "We review supplier loads and site conditions for solar and wind equipment. We design steel supports and foundations, coordinate anchor positions with equipment bases and prepare connection details."
      },
      {
        title: "Battery storage and inverters",
        body: "We review delivery routes and supplier clearances for batteries, inverters and transformers. The layout identifies cable entries, equipment supports and space to remove each unit for replacement."
      },
      {
        title: "Electrical design and cable routing",
        body: "For a high-rise solar project, we calculated equipment loads on the roof and planned cable routes to the connection panel. Our drawings and schedules show cable runs, equipment connections and earthing."
      }
    ]
  },
  {
    id: "cfd",
    index: "09",
    title: "Computational fluid dynamics (CFD)",
    image: "/services/cfd.webp",
    wide: "/services/cfd-wide.webp",
    intro: "We use computational fluid dynamics to investigate poor mixing, flow imbalance and heat transfer. We compare design options under the same operating conditions before you modify equipment or pipework.",
    work: { label: "View CFD projects", href: "/projects/computational-fluid-dynamics" },
    link: {
      label: "Explore mixing and fluid loads",
      href: "#specialist-engineering"
    },
    expertise: [
      {
        title: "Flow distribution and pressure loss",
        body: "We calculate branch flows and pressure losses at valves, bends and junctions. The results show how changes to pipe size or connection geometry affect flow at each outlet."
      },
      {
        title: "Mixing, jets and separation",
        body: "We compare agitators, baffles, jet nozzles and spray nozzles to identify areas of poor circulation. For separators, we track how each phase moves through the vessel and check for bypass flow."
      },
      {
        title: "Airflow and thermal performance",
        body: "We assess ventilation and temperatures around equipment. In a thermal storage tank, we tracked outlet temperature and the movement of warm and cool layers over time to compare diffuser layouts."
      },
      {
        title: "Design optimisation and verification",
        body: "We test how mesh density and boundary conditions affect predictions. We compare results with available measurements, refine the design of vessel internals and recheck performance against agreed targets."
      }
    ]
  },
  {
    id: "fea",
    index: "10",
    title: "Finite element analysis (FEA)",
    image: "/services/fea.webp",
    wide: "/services/fea-wide.webp",
    intro: "We use finite element analysis to assess strength, deflection and stability under operating, lifting and temporary loads. Our reports show which load cases govern and where a change to the design may help.",
    work: { label: "View FEA projects", href: "/projects/finite-element-analysis" },
    link: {
      label: "Explore specialist engineering",
      href: "#specialist-engineering"
    },
    expertise: [
      {
        title: "Steel and concrete connections",
        body: "We model local stresses in steel connections, vessel nozzles and lifting brackets. For reinforced and precast concrete, we assess load transfer at supports, bearing zones and connections."
      },
      {
        title: "Stability during lifting and repair",
        body: "A tank supported on jacks carries load differently from one resting on its base. During a storage tank repair, we checked shell movement, stress around the jack brackets and buckling between supports."
      },
      {
        title: "Fatigue, vibration and model checks",
        body: "We review load cycles, material properties and restraints when assessing fatigue or vibration. We check equilibrium and test how mesh size and support assumptions affect stresses and deflections."
      },
      {
        title: "Design changes and reporting",
        body: "We compare changes such as adding stiffeners or increasing plate thickness. The report records the loads, acceptance criteria and critical locations so your design and fabrication teams can review the proposed details."
      }
    ]
  },
  {
    id: "firefighting-system-design",
    index: "11",
    title: "Firefighting system design",
    image: "/services/firefighting-system-design.webp",
    wide: "/services/firefighting-system-design-wide.webp",
    intro: "We design sprinkler layouts for buildings and coordinate firewater networks for industrial sites. Our team links the hydraulic calculations to the 3D model so pump selections, pipe sizes and installation drawings reflect the same design conditions.",
    work: { label: "View fire protection projects", href: "/projects/fire-protection-systems" },
    link: {
      label: "Discuss fire protection",
      href: "mailto:"
    },
    expertise: [
      {
        title: "Sprinkler design and coordination",
        body: "We coordinate sprinkler heads and branch lines with ceilings, lights, beams and air ducts. We review obstructions and access with your building services designers and show the agreed changes on the coordinated layouts."
      },
      {
        title: "Firewater mains and pump rooms",
        body: "We develop pump room arrangements and route above-ground and buried mains to hydrants and fire monitors. We check connections, changes in elevation and access against structural steelwork, concrete and other utilities."
      },
      {
        title: "Hydraulic calculations",
        body: "For industrial plants and storage terminals, we review the P&IDs and calculate flow rates and pressure losses. We use the results to size firewater mains, assess pump duties and prepare procurement data sheets."
      },
      {
        title: "Installation and fabrication drawings",
        body: "We check pipe stresses and support locations against the coordinated routing. Plans, sections and fabrication isometrics show connection points, support details and elevation changes for the workshop and installation teams."
      }
    ]
  },
  {
    id: "hvac-design-coordination",
    index: "12",
    title: "HVAC design & coordination",
    image: "/services/hvac-design-coordination.webp",
    wide: "/services/hvac-design-coordination-wide.webp",
    intro: "We design heating, ventilation and air conditioning systems for industrial plants, data centres and production facilities. Our layouts show where ducts and pipework run and how technicians can service the equipment.",
    work: { label: "View HVAC projects", href: "/projects/hvac-design-and-coordination" },
    link: {
      label: "Discuss HVAC requirements",
      href: "mailto:"
    },
    expertise: [
      {
        title: "Heating and cooling loads",
        body: "We use the Hourly Analysis Program (HAP) to calculate heating and cooling loads for each space. We review the results against the proposed equipment capacity and use them to size air handling units and plan air distribution."
      },
      {
        title: "Ventilation and air distribution",
        body: "We calculate outdoor air requirements for each space and allocate airflow to supply and return outlets. We coordinate diffuser positions with ceilings, lights and sprinklers and record the design airflows in schedules."
      },
      {
        title: "3D modelling and clash detection",
        body: "We model air handling units, ducts, pipes and supports in Revit. We check the routes against beams, openings and cable trays, then resolve clashes with the other designers and confirm access for servicing."
      },
      {
        title: "HVAC shop drawings",
        body: "We prepare floor plans and sections showing duct sizes, elevations, diffuser locations and equipment connections. Installers can match each outlet to its design airflow and check where ducts and pipes cross other services."
      }
    ]
  },
  {
    id: "mechanical-equipment-skid-design",
    index: "13",
    title: "Mechanical equipment & skid design",
    image: "/services/mechanical-equipment-skid-design.webp",
    wide: "/services/mechanical-equipment-skid-design-wide.webp",
    intro: "We develop the mechanical design from equipment and instrument selection through to detailed fabrication drawings. We check the layout against process duty, transport limits and maintenance access.",
    work: { label: "View skid projects", href: "/projects/skid-design" }
  },
  {
    id: "specialist-engineering",
    index: "14",
    title: "Specialist engineering",
    image: "/services/specialist-engineering.webp",
    wide: "/services/specialist-engineering-wide.webp",
    intro: "When a pipe restraint, nozzle or tank internal changes, we check the effect on connected equipment. We combine pipe stress analysis, composite design and fluid simulation to compare options before fabrication.",
    work: { label: "View composite projects", href: "/projects/composite-structures" }
  },
  {
    id: "regulatory-submissions-planning",
    index: "15",
    title: "Regulatory submissions and planning support",
    image: "/services/regulatory-submissions-planning.webp",
    wide: "/services/regulatory-submissions-planning-wide.webp",
    intro: "We prepare plans, calculations and supporting records for your appointed professionals. We revise the documents in response to review comments. The relevant authority decides each application.",
    work: { label: "View our projects", href: "/projects" },
    link: {
      label: "Discuss your submission",
      href: "mailto:"
    },
    expertise: [
      {
        title: "Building and port works",
        body: "We support your appointed professional with plans for building, fire safety and environmental submissions. Where applicable, we prepare technical drawings for landowner consent and review of marine works."
      },
      {
        title: "Equipment registration",
        body: "We compile records for lifting equipment load tests and support the authorised examiner with technical documents for registration of steam boilers and other regulated pressure vessels."
      },
      {
        title: "Planning and building control",
        body: "We prepare drawings for planning applications. Where building control regulations apply, we advise on technical records for the commencement notice and completion certification."
      },
      {
        title: "Permit submissions",
        body: "We work with your local architect or engineer to prepare site layouts, building plans and structural details for the relevant state or municipal authority. We revise the documents in response to review comments."
      }
    ]
  },
  {
    id: "construction-installation-animation",
    index: "16",
    title: "3D construction & installation animation",
    image: "/services/construction-installation-animation.webp",
    wide: "/services/construction-installation-animation-wide.webp",
    video: "/services/construction-installation-animation.mp4",
    intro: "We turn your drawings, 3D models and method statements into step-by-step animations. Your team can review access, lifting and assembly before materials arrive on site.",
    work: { label: "Watch installation videos", href: "/projects/3d-installation-animation" },
    link: {
      label: "Request an animation",
      href: "mailto:"
    },
    expertise: [
      {
        title: "Installation sequencing",
        body: "We show how each section arrives and fits into place. For a storage tank platform, the sequence follows the steel frames, landings, stair flights and handrails. Your team can review the order of work with the fabricator and installer."
      },
      {
        title: "Lifting and temporary works",
        body: "We show crane positions, temporary supports and the space each lift needs. In a steel tower sequence, you can see how the jacks raise the upper frame to make room for the next section."
      },
      {
        title: "Assembly and connection details",
        body: "We pair the overall assembly with close-ups of individual connections. For a mast, the animation shows how the base ring fits together and where the pins connect the vertical members to the upper frame."
      },
      {
        title: "Tenders and site briefings",
        body: "Use the full sequence to explain your proposed method during a tender review. For a crew briefing, we can focus on one operation, label the components and pause where the next trade takes over."
      }
    ]
  },
  {
    id: "lifting-rigging-transportation",
    index: "17",
    title: "Lifting, rigging & transportation engineering",
    short: "Lifting, rigging & transportation",
    image: "/services/lifting-rigging-transportation.webp",
    wide: "/services/lifting-rigging-transportation-wide.webp",
    intro: "Mikan plans onshore and offshore transport and lifting operations. We work with your contractor to move skids, modules and heavy steel structures from the delivery point to their final position on a foundation, frame or deck.",
    work: {
      label: "View lifting projects",
      href: "/projects/lifting-rigging-and-transportation"
    },
    expertise: [
      {
        title: "Heavy and critical lift planning",
        body: "Our pre-lift studies cover weight, centre of gravity and loads at each lifting point. For critical lifts, we prepare calculations and general arrangement (GA) drawings showing crane positions, the load path and clearances."
      },
      {
        title: "Crane and rigging selection",
        body: "We compare crane load charts at the required working radii. We check hook height, sling angles and tensions, then help your contractor select slings, shackles and other lifting accessories."
      },
      {
        title: "Spreader beams and lifting frames",
        body: "We design spreader beams, lifting beams, lifting frames and A-frames. We check the loads on lugs, welds and supporting structures, then detail the connections and reinforcement for fabrication."
      },
      {
        title: "Transportation and positioning",
        body: "We check turning space, openings and overhead clearances on the transport route. Inside buildings, we model how to move equipment under pipe racks and align it with its supports."
      }
    ]
  }
];

export const equipment = [
  {
    image: "/services/equipment-skid.webp",
    title: "Skid packages",
    body: "We arrange pumps, instruments and piping on a common frame. We check lifting points and issue frame calculations, foundation loads and fabrication drawings."
  },
  {
    image: "/services/equipment-tank.webp",
    title: "Storage tanks",
    body: "We design welded and bolted tanks. Our fabrication drawings detail shell plates, roofs, internals and access platforms, with nozzle positions coordinated against the piping layout."
  },
  {
    image: "/services/equipment-vessel.webp",
    title: "Pressure vessels",
    body: "We check the shell, nozzles, saddles and lifting lugs for the agreed duty. We provide calculations, general arrangements and fabrication details for supports and connections."
  },
  {
    image: "/services/equipment-conveyor.webp",
    title: "Material handling",
    body: "We size conveyors and select drives and instruments for the required throughput. We detail chutes, silo outlets, support steelwork and access platforms for fabrication."
  }
];

export const specialisms = [
  {
    image: "/services/specialist-pipe.webp",
    alt: "Pipe stress model of a manifold, its branches and its supports",
    title: "Pipe stress and flexibility",
    points: [
      {
        title: "Thermal movement",
        body: "We compare expansion loops, guides and anchor positions to show how the pipe moves from installation to operating temperature."
      },
      {
        title: "Equipment and support loads",
        body: "We check nozzle loads against supplier limits and give the structural engineer the reactions needed to design each support."
      }
    ]
  },
  {
    image: "/services/specialist-composite.webp",
    alt: "Stress contours around a branch in a stiffened composite duct",
    title: "Composite equipment design",
    points: [
      {
        title: "FRP and GRP equipment",
        body: "For FRP and GRP tanks, piping and ductwork, we select the resin and reinforcement for the fluid, temperature and loads."
      },
      {
        title: "Laminate and branch details",
        body: "We check the structural laminate and corrosion barrier separately. Around openings, we detail local reinforcement and layer thicknesses."
      }
    ]
  },
  {
    image: "/services/specialist-mixing.webp",
    alt: "Flow patterns at different levels in a flocculation tank",
    title: "Mixing and fluid loads",
    points: [
      {
        title: "Vessel internals",
        body: "We compare impellers, baffles and diffusers. For a thermal storage tank, we used temperature profiles to select the internal arrangement."
      },
      {
        title: "Fluid loads on structures",
        body: "We transfer pressures from flow simulations into structural models to check how components deflect and where reinforcement may be needed."
      }
    ]
  }
];
