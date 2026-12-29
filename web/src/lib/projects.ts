/** Project portfolio, word for word from the client's
 *  "Website Project Portfolio" PDF, "Projects.pptx" and "Project Portfolio
 *  with Installation Videos.pptx" and "Lifting & Rigging Engineering.pptx". Images: public/projects. */

export type ProjectImage = {
  src: string; w: number; h: number;
  /** Heavier-line copy of a fine drawing, for small sizes. */
  card?: string;
  /** Fills its frame; the rest sit on the frame's own background. */
  full?: boolean;
  caption?: string;
};

export type Project = {
  slug: string; category: string; title: string;
  industry: string; location?: string;
  description: string;
  scope?: { title: string; items: string[] };
  notes?: { title: string; text: string }[];
  /** A note under the gallery, and a link back to it beside the enquiry. */
  drawings?: { link: string; note: string };
  caption?: string;
  images: ProjectImage[];
  seeAlso?: { category: string; slug: string; label: string };
  /** Installation video, shown instead of the picture. */
  video?: string;
  poster?: string;
  duration?: string;
  /** Shown in this category too, but its page is under another one. */
  page?: { category: string; slug: string };
  /** Supply work asks for a quotation instead of a discussion. */
  supply?: boolean;
};

export type ProjectCategory = {
  slug: string; title: string; canDo: string; delivered: string;
  question: string; ask: string; 
  /** The project whose picture stands for the category, unless `image` is set. */
  cover?: string;
  image?: ProjectImage;
  video?: string;
};

export const projectHref = (p: Pick<Project, "category" | "slug" | "page">) =>
  `/projects/${(p.page ?? p).category}/${(p.page ?? p).slug}`;

export const projectsIn = (category: string) =>
  projects.filter((p) => p.category === category);

/** The picture on a category's tile and banner. */
export const coverOf = (c: ProjectCategory): ProjectImage =>
  c.image ?? projects.find((p) => p.category === c.slug && p.slug === c.cover)!.images[0];

export const engineeringProcurement = {
  intro: "You have one point of contact for engineering and procurement. Our in-house team coordinates with your consultants, suppliers and fabricators. Your appointed contractors handle construction and installation.",
  caption: "Pipe welding and preparation in the workshop",
  steps: [
    {
      title: "Concept and FEED",
      text: "We survey tie-ins, compare options and agree the design basis. Front-end engineering design (FEED) covers process calculations, P&IDs, equipment duties and preliminary quantities for pricing."
    },
    {
      title: "Detailed design and fabrication support",
      text: "We coordinate civil, structural, piping, electrical, instrumentation and HVAC models. We resolve clashes and check pipe stresses and steel connections before issuing isometrics, spool drawings and steel shop details."
    },
    {
      title: "Procurement and supply",
      text: "We compare technical bids and check supplier drawings against the model. For the agreed scope, we place orders, supply equipment and materials, and track inspection records and delivery dates."
    },
    {
      title: "Site support and handover",
      text: "We support commissioning and resolve site queries. We record verified changes in as-built models and drawings, compile supplier and maintenance records and help operators troubleshoot after handover."
    }
  ]
};

export const categories: ProjectCategory[] = [
  {
    slug: "plant-modelling-and-bim",
    title: "Plant Modelling & BIM",
    canDo: "From concept and FEED to handover, we coordinate process and utility piping, HVAC, civil works, steelwork, architecture and landscaping in 3D. We verify tie-ins, resolve clashes and check that operators can reach equipment for maintenance.",
    delivered: "We’ve modelled piping, tanks, equipment, instrumentation, electrical systems and steelwork for access platforms and crossovers at refineries, chemical plants and offshore facilities. We’ve delivered process calculations, civil drawings, piping isometrics, pipe stress analyses and steel fabrication drawings.",
    question: "Connecting new equipment to a live plant?",
    ask: "Send a process flow diagram (PFD), a P&ID or a site survey. We’ll review tie-ins, supplier drawings and shutdown needs.",
    cover: "terminal-firewater-system"
  },
  {
    slug: "skid-design",
    title: "Skid Design",
    canDo: "We build a complete 3D model of each onshore or offshore skid, check for clashes and design the frame and foundations. We verify lifting and transport loads, maintenance access and tie-ins on production floors, rooftops and decks.",
    delivered: "We’ve designed offshore process skids for electrolysis, water treatment and acid handling. We’ve also designed food processing packages. Our work includes complete drawing sets, piping isometrics, stress checks, lift plans and spreader beam calculations.",
    question: "Will the skid fit the site and delivery route?",
    ask: "Send the equipment list, package boundaries, tie-in points and transport limits. We’ll check clearances, foundation loads and the proposed lift.",
    cover: "offshore-water-treatment-skid"
  },
  {
    slug: "structural-engineering",
    title: "Structural Engineering",
    canDo: "We design steel and reinforced concrete structures, including equipment foundations, pipe racks, work platforms, walkways, crossover platforms and stairs. We check connections, base plates and anchors and prepare shop drawings.",
    delivered: "We’ve designed equipment platforms and access steelwork for refineries, offshore sites and other oil and gas facilities. Our work in Singapore, India, the US, the EU and Africa includes pipe racks, semiconductor platforms and a covered walkway.",
    question: "Can your structure take the new loads?",
    ask: "Send the framing plans and equipment loads. We’ll identify the members, connections and foundations to check.",
    cover: "arched-storage-shed"
  },
  {
    slug: "finite-element-analysis",
    title: "Finite Element Analysis",
    canDo: "We use finite element analysis (FEA) to assess pressure vessels, piping, tanks and complete steel structures. We check stress, deflection and stability under operating, lifting and transport loads and identify where reinforcement may be needed.",
    delivered: "We’ve assessed steelwork during lifting, analysed tank shells during jacking and checked temporary openings. Our stress plots show where loads concentrate in working platforms and fibreglass duct branches.",
    question: "Planning a lift, repair or modification?",
    ask: "Send the geometry, material and proposed load cases. We’ll agree which restraints, acceptance criteria and design options to assess.",
    cover: "storage-tank-jacking"
  },
  {
    slug: "computational-fluid-dynamics",
    title: "Computational Fluid Dynamics",
    canDo: "We use computational fluid dynamics (CFD) to study airflow, cooling, mixing and pressure losses. We compare inlet positions, diffusers and duct layouts to see how each option affects flow and heat transfer.",
    delivered: "Our cooling and flow studies show how temperature varies with depth in thermal storage tanks. We’ve also mapped flow velocities around diffusers, walls and tank floors in mixing vessels and water treatment tanks.",
    question: "Where is flow or cooling uneven?",
    ask: "Send your requirements, a preliminary sketch and any available flow rates or temperatures. We’ll agree which operating conditions and design options to compare.",
    cover: "flocculation-tank-mixing"
  },
  {
    slug: "piping-and-pipe-stress",
    title: "Piping & Pipe Stress",
    canDo: "We route process and utility piping, verify tie-ins and calculate thermal movement, support reactions and nozzle loads. For fabrication, we define spool breaks, shop and field welds, support tags and material quantities.",
    delivered: "We’ve modelled piping for UAE refineries, Singapore oil and gas facilities, offshore skids and pharmaceutical plants. For water and wastewater systems, we’ve prepared stress models, support details, layouts and fabrication isometrics.",
    question: "Changing a route or equipment connection?",
    ask: "Share the line list, design conditions and available drawings. We’ll check the affected tie-ins, supports and equipment limits.",
    cover: "skid-piping-stress-model"
  },
  {
    slug: "equipment-internals",
    title: "Equipment Internals",
    canDo: "We design tank internals to distribute or collect liquid at the specified flow. We coordinate nozzle positions, arm lengths, perforations and available space with the vessel designer and the workshop.",
    delivered: "We’ve detailed an eight-arm inlet, a six-arm outlet and a perforated plate. Our fabrication drawings set out elbow connections, arm positions, hole spacing and radial dimensions so the workshop can assemble the internals.",
    question: "Replacing internals in an existing tank?",
    ask: "Send the vessel drawings, flow range and available openings. We’ll check the fit, connection details and space for assembly.",
    cover: "tank-inlet-diffuser"
  },
  {
    slug: "vessels-and-tanks",
    title: "Vessels & Tanks",
    canDo: "We size pressure vessels and storage tanks for your process duty. We review materials and supplier data, check nozzle and support loads, and align the vessel layout with piping, access, lifting and foundation requirements.",
    delivered: "We’ve produced vessel calculations, nozzle details, saddle layouts and lifting lug drawings. For storage tanks, we’ve detailed the shell, roof and bottom plates, access stairs, anchors and jacking arrangements.",
    question: "Ready to issue an equipment enquiry?",
    ask: "Share your design conditions and nozzle requirements. We’ll define the data sheets, drawings and inspection records for quotation.",
    cover: "horizontal-pressure-vessel"
  },
  {
    slug: "silos",
    title: "Silos",
    canDo: "We design the silo, braced frame and access steelwork around your storage capacity, discharge height and available footprint. We check the loads on the supports and coordinate the roof platforms with the planned lifting sequence.",
    delivered: "We’ve detailed circular and rectangular silos, their supporting frames and access platforms. Our multi-silo layouts show how hopper outlets connect to weighing stations and conveying equipment at different floor levels.",
    question: "Coordinating the silo with a conveyor?",
    ask: "Send the material, capacity and equipment layout. We’ll review discharge levels, supports and maintenance access.",
    cover: "elevated-rectangular-silo"
  },
  {
    slug: "tank-farms",
    title: "Tank Farms",
    canDo: "We coordinate tank spacing, piping routes, bund design, pump duties and roof access. Before a shutdown, we check pressure losses, nozzle loads and tie-ins between tanks, jetties and loading bays so your team can plan the work.",
    delivered: "For a four-tank facility, we designed the containment bund and routed the piping around the tanks. We modelled the stairs, landings and connecting walkways so operators could review access to every roof before fabrication.",
    question: "Adding storage or changing the transfer rate?",
    ask: "Send your plot plan, tank data and required flow. We’ll identify changes to the lines, pumps, supports and access routes.",
    cover: "tank-storage-facility"
  },
  {
    slug: "temporary-works",
    title: "Temporary Works",
    canDo: "We design scaffolding, shoring, excavation supports and work platforms for the proposed site sequence. We check working loads, support reactions and access so your contractor can plan each stage of the work.",
    delivered: "We’ve detailed an access platform around a floor opening, designed temporary scaffold supports for a working platform and calculated loads on tank roof scaffolding. Our drawings cover ladders, guardrails, connections and anchorage.",
    question: "Planning a shutdown, lift or excavation?",
    ask: "Share the method statement, site dimensions and loads. We’ll define the temporary support calculations and drawings for each stage.",
    cover: "temporary-access-platform"
  },
  {
    slug: "renewable-energy",
    title: "Renewable Energy",
    canDo: "We compare solar layouts and energy yield, check mounting loads on the roof and coordinate inverter positions with cable routes. We use supplier data to detail support frames, foundations, anchor positions and equipment access.",
    delivered: "We’ve delivered energy studies, steel fabrication drawings and inverter earthing layouts for solar installations in Singapore. On a high-rise building, we traced rooftop cable routes to the extension panel.",
    question: "Evaluating a rooftop solar proposal?",
    ask: "Send the roof drawings, module data and connection point. We’ll review the support loads, access routes and electrical layout.",
    cover: "south-solar-array-supports"
  },
  {
    slug: "composite-structures",
    title: "Composite Structures",
    canDo: "We design composite vessels, tanks and ducts for the specified fluid, temperature and loads. We check laminate thickness and stiffening rings, then detail reinforcement around branch openings and nozzles.",
    delivered: "We’ve assessed a vessel under external pressure, calculated the laminate at a tank nozzle and mapped stresses at a fibreglass duct junction. Our checks distinguish the load-bearing laminate from the corrosion barrier.",
    question: "Adding a nozzle or changing the duty?",
    ask: "Share the laminate schedule, fluid properties and design loads. We’ll identify which shell and reinforcement checks apply.",
    cover: "composite-duct-junction"
  },
  {
    slug: "material-handling",
    title: "Material Handling",
    canDo: "We select conveyors for the required throughput, align transfer points and check support loads. We coordinate drive positions, chutes, steelwork and maintenance access with the equipment supplier and site layout.",
    delivered: "We’ve detailed screw conveyor transfers and their flanged connections. For an inclined belt conveyor, we calculated frame loads and issued fabrication drawings for the supports and a guarded maintenance platform.",
    question: "Connecting equipment at different levels?",
    ask: "Send the material, throughput and transfer heights. We’ll review the conveyor route, support loads and access needs.",
    cover: "screw-conveyor-assembly"
  },
  {
    slug: "process-engineering",
    title: "Process Engineering",
    canDo: "During front-end engineering design (FEED), we develop process flow diagrams, P&IDs and equipment data sheets. We calculate flow and pressure losses, size lines and review supplier proposals against the required duty.",
    delivered: "We’ve sized lines for terminal firewater and process skids, selected equipment for pharmaceutical piping and modelled hydraulic networks. The calculations show the pressure available at each outlet as flow divides across branches.",
    question: "Changing production capacity or pump duty?",
    ask: "Send the P&IDs, operating cases and pump curves. We’ll check the duty, line sizes and information required for a supplier enquiry.",
    cover: "piping-network-hydraulics"
  },
  {
    slug: "fabrication-and-supply",
    title: "Fabrication & Supply",
    canDo: "We prepare purchase specifications and compare supplier offers. Before you place an order, we flag any differences in materials, performance or scope. Under the agreed contract, Mikan purchases and supplies equipment and materials. We review supplier drawings and inspection records and track deliveries.",
    delivered: "For projects in the pharmaceutical, offshore, and oil and gas sectors, we’ve supplied duplex strainer baskets and exported a tank-cleaning spray ball and flanged vent assemblies. Our range includes PTFE-lined pipe spools, elbows, tees and valves. We also design and supply storage tanks, piping, access platforms and pressure vessels to suit your process and site layout.",
    question: "Request a quotation for your package",
    ask: "Send the material list, service conditions and delivery date. Tell us which certificates, inspection reports and handover records you need.",
    cover: "duplex-strainer-baskets"
  },
  {
    slug: "hvac-design-and-coordination",
    title: "HVAC Design & Coordination",
    canDo: "We calculate heating and cooling loads and fresh air requirements for each space. We coordinate ducts and pipework with beams, ceilings and other services, then check access for equipment maintenance.",
    delivered: "For a shopping centre, a tower and an office building, we calculated heat loads and ventilation rates. Our shop drawings show installers where ducts run, where outlets sit and how much air each outlet supplies.",
    question: "Planning a new HVAC system or an upgrade?",
    ask: "Send your floor plans, room uses and occupancy figures. We’ll review airflow needs and the space available for ducts.",
    image: {
      src: "/projects/hvac-coordination-plan.webp",
      w: 1800,
      h: 1012,
      full: true
    }
  },
  {
    slug: "fire-protection-systems",
    title: "Fire Protection Systems",
    canDo: "We size firewater mains and coordinate pump rooms, hydrants and monitors with site roads and underground services. For buildings, we check sprinkler positions against ceilings, beams, lights and ducts.",
    delivered: "We sized firewater lines for a storage terminal, detailed hydrant and foam monitor connections for a tank farm and mapped the changes needed to connect upgraded jetty pumps to an existing fire main.",
    question: "Adding fire protection to an existing site?",
    ask: "Share the site plan, pump data and fire protection requirements. We’ll review the routes and connection points.",
    image: {
      src: "/projects/fire-terminal-model.webp",
      w: 1800,
      h: 1273
    }
  },
  {
    slug: "3d-installation-animation",
    title: "3D Installation Animation",
    canDo: "We turn drawings, 3D models and method statements into installation videos. Your team can review access, lifting space and the order of work with fabricators and installers before work starts.",
    delivered: "Our sequences show how a temporary steel tower rises around a shaft, how a platform fits beside a storage tank and how individual pins connect the frame of a mast. Each video pairs the model with short descriptions of the work.",
    question: "Planning an installation?",
    ask: "Send the latest drawings or model and tell us which stages your team needs to review.",
    image: {
      src: "/projects/video/installation-highlights.webp",
      w: 1416,
      h: 1080,
      full: true
    },
    video: "/projects/video/installation-highlights.mp4"
  },
  {
    slug: "lifting-rigging-and-transportation",
    title: "Lifting, Rigging & Transportation",
    canDo: "We plan the transport route, unloading sequence and lift to the final supports. Where a crane cannot reach inside a building, we check the openings, overhead supports and space needed to turn and position the load.",
    delivered: "We checked roof beams for a silo lift and planned how to turn a firewater tank upright. We also designed a lifting A-frame, mapped sling paths around skid pipework and detailed spreader beams.",
    question: "Planning a lift or equipment move?",
    ask: "Send the equipment drawing, weight and site layout. Mark the collection point and the final equipment position.",
    image: {
      src: "/projects/lift-a-frame.webp",
      w: 1554,
      h: 1094,
      card: "/projects/lift-a-frame-card.webp"
    }
  }
];

export const projects: Project[] = [
  {
    slug: "pharmaceutical-plant-piping",
    category: "plant-modelling-and-bim",
    title: "Pharmaceutical Plant Piping",
    industry: "Pharmaceuticals",
    location: "Singapore",
    description: "We modelled piping, tanks, equipment, instrumentation and electrical systems alongside the steelwork for access platforms and crossovers. We checked for clashes with pipe supports and reinforced concrete structures.",
    scope: {
      title: "Engineering scope",
      items: [
        "P&ID review, 3D pipe routing and clash checks",
        "Line sizing, hydraulics and pipe stress analysis",
        "Equipment selection and data sheets",
        "Pipe support and structural steel design",
        "Piping isometrics and fabrication drawings",
        "Documents for Professional Engineer review"
      ]
    },
    caption: "Process buildings and pipe routes in the plant model",
    images: [
      {
        src: "/projects/03-pharmaceutical-plant-piping-01.webp",
        w: 1800,
        h: 989
      }
    ],
    seeAlso: {
      category: "plant-modelling-and-bim",
      slug: "semiconductor-utility-piping",
      label: "Semiconductor Utility Piping"
    }
  },
  {
    slug: "wastewater-at-a-semiconductor-plant",
    category: "plant-modelling-and-bim",
    title: "Wastewater at a Semiconductor Plant",
    industry: "Semiconductors",
    location: "United States",
    description: "We routed wastewater lines to each treatment tank and checked for clashes with the concrete structures and steelwork. We sized the lines, analysed pipe stresses and detailed supports and connections.",
    scope: {
      title: "Engineering scope",
      items: [
        "Line sizing and hydraulic calculations",
        "Pipe stress analysis and support design",
        "Steel and reinforced concrete modelling",
        "3D clash checks and piping isometrics",
        "Piping layouts and steel fabrication drawings",
        "Documents for Professional Engineer review"
      ]
    },
    caption: "Wastewater tanks and pipework at a semiconductor plant",
    images: [
      {
        src: "/projects/04-wastewater-at-a-semiconductor-plant-01.webp",
        w: 1800,
        h: 1172,
        full: true
      }
    ],
    seeAlso: {
      category: "structural-engineering",
      slug: "water-treatment-platforms",
      label: "Water Treatment Platforms"
    }
  },
  {
    slug: "process-plant-piping",
    category: "plant-modelling-and-bim",
    title: "Process Plant Piping",
    industry: "Process plants",
    location: "Singapore",
    description: "We traced each line from the equipment nozzle to its tie-in point. We checked the route against the P&IDs and resolved clashes in the 3D model before issuing the piping isometrics.",
    scope: {
      title: "Engineering scope",
      items: [
        "3D process piping and equipment layouts",
        "P&ID review and clash checks",
        "Pipe stress analysis",
        "Piping arrangements and isometric drawings",
        "Structural design and fabrication drawings"
      ]
    },
    caption: "Process pipework and equipment connections",
    images: [
      {
        src: "/projects/05-process-plant-piping-01.webp",
        w: 1800,
        h: 981,
        full: true
      }
    ],
    seeAlso: {
      category: "piping-and-pipe-stress",
      slug: "oil-and-gas-piping",
      label: "Oil and Gas Piping"
    }
  },
  {
    slug: "terminal-firewater-system",
    category: "plant-modelling-and-bim",
    page: { category: "fire-protection-systems", slug: "terminal-firewater-system" },
    title: "Terminal Firewater System",
    industry: "Storage terminals",
    location: "Singapore",
    description: "We sized the terminal’s firewater lines and selected equipment. We checked the pipe routes for clashes with steel and reinforced concrete structures, then detailed elevation changes on the isometrics.",
    scope: {
      title: "Engineering scope",
      items: [
        "P&ID review and hydraulic calculations",
        "Firewater line sizing and equipment data sheets",
        "3D routing, clash checks and stress analysis",
        "Piping layouts and fabrication isometrics",
        "Reinforced concrete layout coordination",
        "Steel design and fabrication details"
      ]
    },
    caption: "Firewater piping model and elevation",
    images: [
      {
        src: "/projects/06-terminal-firewater-system-01.webp",
        w: 1800,
        h: 1296
      },
      {
        src: "/projects/06-terminal-firewater-system-02.webp",
        w: 1800,
        h: 679
      }
    ],
    seeAlso: {
      category: "process-engineering",
      slug: "piping-network-hydraulics",
      label: "Piping Network Hydraulics"
    }
  },
  {
    slug: "semiconductor-utility-piping",
    category: "plant-modelling-and-bim",
    title: "Semiconductor Utility Piping",
    industry: "Semiconductors",
    location: "Singapore",
    description: "We reviewed utility mains and branches against the P&IDs and checked for clashes with reinforced concrete and steelwork. The piping isometrics and steel drawings show the same support locations.",
    scope: {
      title: "Engineering scope",
      items: [
        "P&ID review, 3D routing and clash checks",
        "Pipe stress analysis and support design",
        "Piping layouts and isometric drawings",
        "Steel and reinforced concrete coordination",
        "Steel connections and fabrication drawings",
        "Documents for Professional Engineer review"
      ]
    },
    caption: "Utility mains and branch lines in the 3D model",
    images: [
      {
        src: "/projects/07-semiconductor-utility-piping-01.webp",
        w: 1800,
        h: 1049
      }
    ],
    seeAlso: {
      category: "structural-engineering",
      slug: "semiconductor-plant-steelwork",
      label: "Semiconductor Plant Steelwork"
    }
  },
  {
    slug: "wastewater-plant-layout",
    category: "plant-modelling-and-bim",
    title: "Wastewater Plant Layout",
    industry: "Water and wastewater",
    location: "Ireland",
    description: "Pipe runs and access platforms shared the space between treatment tanks. We checked the model for clashes with reinforced concrete structures and arranged the supports to keep access routes clear.",
    scope: {
      title: "Engineering scope",
      items: [
        "Plant model coordination and clash detection",
        "Reinforced concrete layout coordination",
        "Pipe stress checks and support detailing",
        "Platform design and structural calculations",
        "Temporary works design",
        "Steel drawings and fabrication support"
      ]
    },
    caption: "Treatment tanks and buildings in the site model",
    images: [
      {
        src: "/projects/08-wastewater-plant-layout-01.webp",
        w: 1800,
        h: 792
      }
    ],
    seeAlso: {
      category: "temporary-works",
      slug: "temporary-access-platform",
      label: "Temporary Access Platform"
    }
  },
  {
    slug: "wastewater-pipe-supports",
    category: "plant-modelling-and-bim",
    title: "Wastewater Pipe Supports",
    industry: "Water and wastewater",
    location: "Ireland",
    description: "On a narrow wastewater site, we checked pipe supports for clashes with access routes between treatment units. We analysed pipe stresses and detailed platforms and supports to fit the available space.",
    scope: {
      title: "Engineering scope",
      items: [
        "Pipe stress analysis and support design",
        "Clash checks against the plant layout",
        "Structural calculations for access platforms",
        "Temporary works and steel fabrication drawings",
        "Technical support for fabricators"
      ]
    },
    caption: "Treatment units along the length of the site",
    images: [
      {
        src: "/projects/09-wastewater-pipe-supports-01.webp",
        w: 1800,
        h: 1490
      }
    ],
    seeAlso: {
      category: "plant-modelling-and-bim",
      slug: "dosing-skids-and-access-platforms",
      label: "Dosing skids and platforms"
    }
  },
  {
    slug: "dosing-skids-and-access-platforms",
    category: "plant-modelling-and-bim",
    title: "Dosing Skids and Access Platforms",
    industry: "Water and wastewater",
    location: "Ireland",
    description: "Dosing skids needed pipe connections and working space around the treatment basins. We checked the layout for clashes with the walkways before detailing the platforms, connections and pipe supports.",
    scope: {
      title: "Engineering scope",
      items: [
        "Dosing skid layout and detailing",
        "Pipe support design and clash checks",
        "Platform design and structural calculations",
        "Temporary works design",
        "Steel fabrication drawings and technical support"
      ]
    },
    caption: "Access platforms and walkways around treatment basins",
    images: [
      {
        src: "/projects/10-dosing-skids-and-access-platforms-01.webp",
        w: 1800,
        h: 1395
      },
      {
        src: "/projects/10-dosing-skids-and-access-platforms-02.webp",
        w: 1800,
        h: 1137
      }
    ],
    seeAlso: {
      category: "plant-modelling-and-bim",
      slug: "mixer-supports-and-anchors",
      label: "Mixer Supports and Anchors"
    }
  },
  {
    slug: "mixer-supports-and-anchors",
    category: "plant-modelling-and-bim",
    title: "Mixer Supports and Anchors",
    industry: "Water and wastewater",
    location: "Ireland",
    description: "Mixer beams shared the space above the tanks with cables and conduits. We checked the beams and anchors, then ran 3D clash checks between the steelwork, cable supports and conduit routes.",
    scope: {
      title: "Engineering scope",
      items: [
        "Mixer support calculations and anchor design",
        "Electrical cable supports and conduit routing",
        "3D coordination and clash detection",
        "Temporary works design"
      ]
    },
    caption: "Mixer support beams and cable routes over the tanks",
    images: [
      {
        src: "/projects/11-mixer-supports-and-anchors-01.webp",
        w: 1800,
        h: 1131
      }
    ],
    seeAlso: {
      category: "structural-engineering",
      slug: "semiconductor-plant-platforms",
      label: "Semiconductor Plant Platforms"
    }
  },
  {
    slug: "food-processing-package",
    category: "skid-design",
    title: "Food Processing Package",
    industry: "Food processing",
    location: "Singapore",
    description: "The tank, pumps and valves had to fit on a single skid. We sized the lines, selected equipment and checked the pipework for clashes with the frame before issuing the fabrication drawings.",
    scope: {
      title: "Engineering scope",
      items: [
        "3D piping layout, clash checks and tank design",
        "Hydraulic calculations and line sizing",
        "Equipment selection and technical data sheets",
        "Pipe stress analysis",
        "Piping arrangement and isometric drawings",
        "Skid frame design and steel shop drawings"
      ]
    },
    caption: "Tank, process piping and pumps on a common skid",
    images: [
      {
        src: "/projects/13-food-processing-package-01.webp",
        w: 1800,
        h: 1172
      }
    ],
    seeAlso: {
      category: "vessels-and-tanks",
      slug: "pressure-vessel-design",
      label: "Pressure Vessel Design"
    }
  },
  {
    slug: "offshore-electrolyser-skid",
    category: "skid-design",
    title: "Offshore Electrolyser Skid",
    industry: "Oil & gas",
    location: "Offshore",
    description: "We sized the lines between the offshore electrolyser and its auxiliary equipment. We checked for clashes with the frame and assessed pipe stresses before issuing the piping isometrics and steelwork details.",
    scope: {
      title: "Engineering scope",
      items: [
        "Equipment selection and data sheets",
        "3D piping and equipment layouts",
        "Clash checks against the skid frame",
        "Line sizing and hydraulic calculations",
        "Pipe stress analysis and isometrics",
        "Frame calculations and steelwork details"
      ]
    },
    caption: "Electrolyser equipment and piping on the skid frame",
    images: [
      {
        src: "/projects/14-offshore-electrolyser-skid-01.webp",
        w: 1800,
        h: 1139
      }
    ],
    seeAlso: {
      category: "piping-and-pipe-stress",
      slug: "skid-piping-stress-model",
      label: "Skid Piping Stress Model"
    }
  },
  {
    slug: "offshore-water-treatment-skid",
    category: "skid-design",
    title: "Offshore Water Treatment Skid",
    industry: "Water treatment",
    location: "Offshore",
    description: "We coordinated the vessels, pumps and pipework on one offshore skid. We checked for clashes in 3D and prepared drawings showing the piping connections and how the skid transfers loads to its supports.",
    scope: {
      title: "Engineering scope",
      items: [
        "3D layout of vessels, pumps and pipework",
        "Equipment and piping clash checks",
        "Line sizing and hydraulic calculations",
        "Pipe stress analysis and piping isometrics",
        "Skid frame and foundation calculations",
        "Steelwork and foundation drawings"
      ]
    },
    caption: "Treatment vessels, pump sets and skid steelwork",
    images: [
      {
        src: "/projects/15-offshore-water-treatment-skid-01.webp",
        w: 1800,
        h: 1748
      }
    ],
    seeAlso: {
      category: "skid-design",
      slug: "water-treatment-package",
      label: "Water Treatment Package"
    }
  },
  {
    slug: "water-treatment-package",
    category: "skid-design",
    title: "Water Treatment Package",
    industry: "Water processing",
    location: "Offshore",
    description: "We checked the offshore package for piping clashes and analysed the skid frame and spreader beam for lifting. The lifting arrangement shows how the beam connects to the skid.",
    scope: {
      title: "Engineering scope",
      items: [
        "3D clash checks for piping and steelwork",
        "Skid frame calculations and pipe stress analysis",
        "Piping isometric drawings",
        "Lifting arrangement drawings",
        "Spreader beam calculations and drawing",
        "Project documentation"
      ]
    },
    caption: "3D model of the skid frame, treatment equipment and piping",
    images: [
      {
        src: "/projects/16-water-treatment-package-01.webp",
        w: 1800,
        h: 1423
      }
    ],
    seeAlso: {
      category: "structural-engineering",
      slug: "lifting-frame-connections",
      label: "Lifting frame connections"
    }
  },
  {
    slug: "offshore-acid-handling-skid",
    category: "skid-design",
    title: "Offshore Acid Handling Skid",
    industry: "Chemical handling",
    location: "Offshore",
    description: "The tank nozzle positions governed the pump connections. We checked for clashes along the pipe routes, verified line sizes and stresses, and detailed the skid frame and foundations.",
    scope: {
      title: "Engineering scope",
      items: [
        "3D tank and pump layout with clash checks",
        "Equipment selection and data sheets",
        "Line sizing and hydraulic calculations",
        "Pipe stress analysis and isometrics",
        "Frame and foundation calculations",
        "Steelwork and foundation drawings"
      ]
    },
    caption: "Acid tank and pump connections on a shared base",
    images: [
      {
        src: "/projects/17-offshore-acid-handling-skid-01.webp",
        w: 1800,
        h: 1528
      }
    ],
    seeAlso: {
      category: "piping-and-pipe-stress",
      slug: "skid-piping-stress-model",
      label: "Skid Piping Stress Model"
    }
  },
  {
    slug: "warehouse-steelwork",
    category: "structural-engineering",
    title: "Warehouse Steelwork",
    industry: "Storage terminals",
    location: "Singapore",
    description: "Warehouse piping had to fit between the steel members. We coordinated the pipe routes with the frame, designed the connections and prepared workshop drawings and documents for engineering and authority review.",
    scope: {
      title: "Engineering scope",
      items: [
        "3D piping layout and arrangement drawings",
        "Steel frame and connection design",
        "Detailed steel fabrication drawings",
        "Documents for Professional Engineer review",
        "Technical documents for authority submission"
      ]
    },
    caption: "Warehouse roof framing model and arrangement drawing",
    images: [
      {
        src: "/projects/19-warehouse-steelwork-01.webp",
        w: 1800,
        h: 1115
      },
      {
        src: "/projects/19-warehouse-steelwork-02.webp",
        w: 1800,
        h: 978,
        card: "/projects/19-warehouse-steelwork-02-card.webp"
      }
    ],
    seeAlso: {
      category: "structural-engineering",
      slug: "steel-pipe-rack",
      label: "Steel pipe rack in India"
    }
  },
  {
    slug: "covered-steel-walkway",
    category: "structural-engineering",
    title: "Covered Steel Walkway",
    industry: "Transport infrastructure",
    location: "Singapore",
    description: "For a covered pedestrian route in Singapore, we set out the columns and modelled the roof framing. The arrangement and shop drawings show how the steel sections meet at each support.",
    scope: {
      title: "Engineering scope",
      items: [
        "3D model of walkway steelwork",
        "Column set-out and roof framing layout",
        "Structural general arrangement drawings",
        "Detailed steel fabrication drawings"
      ]
    },
    caption: "Column positions and roof framing along the walkway",
    images: [
      {
        src: "/projects/20-covered-steel-walkway-01.webp",
        w: 1800,
        h: 1129,
        card: "/projects/20-covered-steel-walkway-01-card.webp"
      }
    ],
    seeAlso: {
      category: "structural-engineering",
      slug: "curved-steel-framing",
      label: "Curved Steel Framing"
    }
  },
  {
    slug: "curved-steel-framing",
    category: "structural-engineering",
    title: "Curved Steel Framing",
    industry: "Leisure and entertainment",
    location: "Singapore",
    description: "Curved steel members intersect at different angles. We modelled the joints in 3D and detailed each member and connection so the workshop could match the parts to the frame.",
    scope: {
      title: "Engineering scope",
      items: [
        "3D modelling of curved steel members",
        "Connection geometry and joint modelling",
        "Structural general arrangement drawings",
        "Member and connection fabrication details"
      ]
    },
    caption: "Curved steel members and their connections",
    images: [
      {
        src: "/projects/21-curved-steel-framing-01.webp",
        w: 1800,
        h: 1010
      }
    ],
    seeAlso: {
      category: "structural-engineering",
      slug: "beam-to-wall-connections",
      label: "Beam-to-Wall Connections"
    }
  },
  {
    slug: "water-treatment-platforms",
    category: "structural-engineering",
    title: "Water Treatment Platforms",
    industry: "Water treatment",
    location: "United States",
    description: "Stairs and work platforms needed to clear the treatment pipework. We coordinated the pipe routes, designed steel connections and issued fabrication details for each access level.",
    scope: {
      title: "Engineering scope",
      items: [
        "3D piping model and layout drawings",
        "Platform, stair and walkway framing",
        "Steel connection design",
        "Detailed fabrication drawings",
        "Documents for Professional Engineer review"
      ]
    },
    caption: "Steel platforms, stairs and walkways",
    images: [
      {
        src: "/projects/22-water-treatment-platforms-01.webp",
        w: 1800,
        h: 1387
      }
    ],
    seeAlso: {
      category: "plant-modelling-and-bim",
      slug: "wastewater-at-a-semiconductor-plant",
      label: "Semiconductor wastewater"
    }
  },
  {
    slug: "semiconductor-plant-steelwork",
    category: "structural-engineering",
    title: "Semiconductor Plant Steelwork",
    industry: "Semiconductors",
    location: "United States",
    description: "We coordinated the semiconductor plant’s piping layout with the steel frame. Arrangement drawings locate each pipe run relative to the members and connections detailed for fabrication.",
    scope: {
      title: "Engineering scope",
      items: [
        "3D piping coordination and general arrangements",
        "Structural frame and connection design",
        "Steel fabrication drawings",
        "Documents for Professional Engineer review"
      ]
    },
    caption: "Framing arrangement for plant services",
    images: [
      {
        src: "/projects/23-semiconductor-plant-steelwork-01.webp",
        w: 1800,
        h: 987,
        card: "/projects/23-semiconductor-plant-steelwork-01-card.webp"
      }
    ],
    seeAlso: {
      category: "plant-modelling-and-bim",
      slug: "semiconductor-utility-piping",
      label: "Semiconductor Utility Piping"
    }
  },
  {
    slug: "steel-pipe-rack",
    category: "structural-engineering",
    title: "Steel Pipe Rack",
    industry: "Structural steelwork",
    location: "India",
    description: "The pipe rack carries lines at several levels. We modelled the columns, beams and bracing, then prepared general arrangements for coordination and detailed steel drawings for fabrication.",
    scope: {
      title: "Engineering scope",
      items: [
        "3D modelling of steel framing and bracing",
        "Structural general arrangement drawings",
        "Detailed steel fabrication drawings"
      ]
    },
    caption: "Pipe support levels and bracing in the steel frame",
    images: [
      {
        src: "/projects/24-steel-pipe-rack-01.webp",
        w: 1800,
        h: 1484
      }
    ],
    seeAlso: {
      category: "structural-engineering",
      slug: "pipe-rack",
      label: "Pipe rack in Singapore"
    }
  },
  {
    slug: "pipe-rack",
    category: "structural-engineering",
    title: "Pipe Rack",
    industry: "Structural steelwork",
    location: "Singapore",
    description: "We designed the pipe rack and traced how piping loads pass through the steel frame. We checked the connections and anchors and assessed the rack’s maximum load capacity.",
    scope: {
      title: "Engineering scope",
      items: [
        "Pipe rack structural design",
        "Steel connection checks",
        "Anchor checks",
        "Maximum load capacity assessment"
      ]
    },
    images: [
      {
        src: "/projects/25-pipe-rack-singapore-02-loads.webp",
        w: 1800,
        h: 1639,
        card: "/projects/25-pipe-rack-singapore-02-loads-card.webp",
        caption: "Applied piping loads"
      },
      {
        src: "/projects/25-pipe-rack-singapore-01-model.webp",
        w: 1800,
        h: 1678,
        card: "/projects/25-pipe-rack-singapore-01-model-card.webp",
        caption: "Structural model"
      }
    ],
    seeAlso: {
      category: "structural-engineering",
      slug: "steel-pipe-rack",
      label: "Steel pipe rack in India"
    }
  },
  {
    slug: "arched-storage-shed",
    category: "structural-engineering",
    title: "Arched Storage Shed",
    industry: "Industrial buildings",
    location: "Ireland",
    description: "The roof cladding had to match the steel arch. We coordinated the two profiles in 3D and used the frame calculations to detail the curved members for fabrication.",
    scope: {
      title: "Engineering scope",
      items: [
        "3D frame and cladding models",
        "Structural calculations",
        "Steel arrangement drawings",
        "Detailed fabrication drawings"
      ]
    },
    caption: "Cladding profile and supporting steel frame",
    images: [
      {
        src: "/projects/26-arched-storage-shed-01.webp",
        w: 1800,
        h: 1662
      },
      {
        src: "/projects/26-arched-storage-shed-02.webp",
        w: 1598,
        h: 1800
      }
    ],
    seeAlso: {
      category: "structural-engineering",
      slug: "warehouse-steelwork",
      label: "Warehouse Steelwork"
    }
  },
  {
    slug: "structural-analysis-of-skid-frames",
    category: "structural-engineering",
    title: "Structural Analysis of Skid Frames",
    industry: "Water and wastewater",
    location: "Onshore and offshore",
    description: "We applied equipment loads and moments to models of onshore and offshore skid frames. The results informed the beam connections, bracket positions and anchor details.",
    scope: {
      title: "Analysis scope",
      items: [
        "3D modelling of beam connections",
        "Frame calculations and connection design",
        "Bracket and anchor details",
        "General arrangement drawings",
        "Detailed fabrication drawings"
      ]
    },
    caption: "Applied loads and moments on a skid frame",
    images: [
      {
        src: "/projects/27-structural-analysis-of-skid-frames-01.webp",
        w: 1800,
        h: 976,
        card: "/projects/27-structural-analysis-of-skid-frames-01-card.webp"
      },
      {
        src: "/projects/27-structural-analysis-of-skid-frames-02.webp",
        w: 1800,
        h: 1054,
        card: "/projects/27-structural-analysis-of-skid-frames-02-card.webp"
      }
    ],
    seeAlso: {
      category: "skid-design",
      slug: "water-treatment-package",
      label: "Water Treatment Package"
    }
  },
  {
    slug: "semiconductor-plant-platforms",
    category: "structural-engineering",
    title: "Semiconductor Plant Platforms",
    industry: "Semiconductors",
    location: "US, India, Singapore, EU",
    description: "We modelled steel platforms for semiconductor plants and applied equipment loads to each frame. We used the beam reactions to check the brackets and anchors shown on the drawings.",
    scope: {
      title: "Analysis scope",
      items: [
        "3D beam connection modelling",
        "Equipment loads and structural calculations",
        "Bracket and anchor arrangements",
        "General arrangement drawings",
        "Documents for Professional Engineer review"
      ]
    },
    caption: "Platform framing and equipment loads",
    images: [
      {
        src: "/projects/28-semiconductor-plant-platforms-01.webp",
        w: 1800,
        h: 955,
        card: "/projects/28-semiconductor-plant-platforms-01-card.webp"
      },
      {
        src: "/projects/28-semiconductor-plant-platforms-02.webp",
        w: 1800,
        h: 1448,
        card: "/projects/28-semiconductor-plant-platforms-02-card.webp"
      }
    ],
    seeAlso: {
      category: "structural-engineering",
      slug: "semiconductor-plant-steelwork",
      label: "Semiconductor Plant Steelwork"
    }
  },
  {
    slug: "beam-to-wall-connections",
    category: "structural-engineering",
    title: "Beam-to-Wall Connections",
    industry: "Structural steel connections",
    description: "We checked how each beam reaction passes through a steel bracket into the wall. The calculation package and drawings show the bracket geometry and anchor positions for review.",
    scope: {
      title: "Engineering scope",
      items: [
        "3D beam connection model",
        "Steel bracket and anchor details",
        "Structural calculations",
        "General arrangement drawings",
        "Documents for Professional Engineer review"
      ]
    },
    caption: "Beam end, wall bracket and anchorage details",
    images: [
      {
        src: "/projects/29-beam-to-wall-connections-01.webp",
        w: 1800,
        h: 1430
      },
      {
        src: "/projects/29-beam-to-wall-connections-02.webp",
        w: 1800,
        h: 1159
      },
      {
        src: "/projects/29-beam-to-wall-connections-03.webp",
        w: 1656,
        h: 1800
      },
      {
        src: "/projects/29-beam-to-wall-connections-04.webp",
        w: 1448,
        h: 1800
      }
    ],
    seeAlso: {
      category: "structural-engineering",
      slug: "hoist-beam-connections",
      label: "Hoist Beam Connections"
    }
  },
  {
    slug: "lifting-frame-connections",
    category: "structural-engineering",
    title: "Lifting Frame Connections",
    industry: "Lifting equipment",
    description: "For a portable lifting frame, we checked the top beam joints, columns and base connections as a single load path. The drawings identify the details covered by each check.",
    scope: {
      title: "Engineering scope",
      items: [
        "Structural calculations for the lifting frame",
        "Beam and column connection checks",
        "Base connection checks",
        "General arrangement drawings",
        "Documents for Professional Engineer review"
      ]
    },
    caption: "Lifting frame and connection analysis",
    images: [
      {
        src: "/projects/30-lifting-frame-connections-01.webp",
        w: 1800,
        h: 992
      },
      {
        src: "/projects/30-lifting-frame-connections-02.webp",
        w: 1438,
        h: 1800
      },
      {
        src: "/projects/30-lifting-frame-connections-03.webp",
        w: 1800,
        h: 1210
      },
      {
        src: "/projects/30-lifting-frame-connections-04.webp",
        w: 1511,
        h: 1790
      }
    ],
    seeAlso: {
      category: "structural-engineering",
      slug: "structural-analysis-of-skid-frames",
      label: "Structural Analysis of Skid Frames"
    }
  },
  {
    slug: "hoist-beam-connections",
    category: "structural-engineering",
    title: "Hoist Beam Connections",
    industry: "Lifting equipment",
    description: "A hoist transfers load through a bolted joint into the supporting beams. We checked the bolt arrangement and mapped local stresses around the joint for engineering review.",
    scope: {
      title: "Engineering scope",
      items: [
        "Hoist beam calculations",
        "Bolted connection checks",
        "Local stress analysis",
        "General arrangement drawings",
        "Documents for Professional Engineer review"
      ]
    },
    caption: "Hoist beam joint and stress distribution",
    images: [
      {
        src: "/projects/31-hoist-beam-connections-01.webp",
        w: 1576,
        h: 1800
      },
      {
        src: "/projects/31-hoist-beam-connections-02.webp",
        w: 1800,
        h: 1742
      },
      {
        src: "/projects/31-hoist-beam-connections-03.webp",
        w: 1800,
        h: 1150
      },
      {
        src: "/projects/31-hoist-beam-connections-04.webp",
        w: 1744,
        h: 1551
      }
    ],
    seeAlso: {
      category: "structural-engineering",
      slug: "lifting-frame-connections",
      label: "Lifting frame connections"
    }
  },
  {
    slug: "steel-shelter-frame",
    category: "structural-engineering",
    title: "Steel Shelter Frame",
    industry: "Industrial buildings",
    location: "Singapore",
    description: "We checked the shelter frame from the roof beams to the foundations. Base plate and anchor details show how the column loads transfer into the supporting concrete.",
    scope: {
      title: "Engineering scope",
      items: [
        "Structural calculations for the shelter",
        "Beam connection analysis",
        "Column base plates and anchor details",
        "General arrangement drawings",
        "Documents for Professional Engineer review"
      ]
    },
    caption: "Shelter frame, base plate and beam connections",
    images: [
      {
        src: "/projects/32-steel-shelter-frame-04.webp",
        w: 1800,
        h: 1398
      },
      {
        src: "/projects/32-steel-shelter-frame-01.webp",
        w: 1105,
        h: 1800
      },
      {
        src: "/projects/32-steel-shelter-frame-02.webp",
        w: 1800,
        h: 1218
      },
      {
        src: "/projects/32-steel-shelter-frame-03.webp",
        w: 1725,
        h: 1509
      }
    ],
    seeAlso: {
      category: "structural-engineering",
      slug: "lifeline-support-frame",
      label: "Lifeline Support Frame"
    }
  },
  {
    slug: "lifeline-support-frame",
    category: "structural-engineering",
    title: "Lifeline Support Frame",
    industry: "Industrial structures",
    location: "Singapore",
    description: "We checked the steel frame that carries the lifeline loads. The foundation drawings coordinate anchor positions and reinforcement with the column base plates.",
    scope: {
      title: "Engineering scope",
      items: [
        "Support frame calculations",
        "Base plate and foundation details",
        "Reinforcement layout",
        "General arrangement drawings",
        "Documents for Professional Engineer review"
      ]
    },
    caption: "Steel support frame, column base and reinforcement",
    images: [
      {
        src: "/projects/33-lifeline-support-frame-01.webp",
        w: 1164,
        h: 1800
      },
      {
        src: "/projects/33-lifeline-support-frame-02.webp",
        w: 1800,
        h: 1648
      },
      {
        src: "/projects/33-lifeline-support-frame-03.webp",
        w: 1674,
        h: 1800
      }
    ],
    seeAlso: {
      category: "structural-engineering",
      slug: "steel-shelter-frame",
      label: "Steel Shelter Frame"
    }
  },
  {
    slug: "tank-lifting-analysis",
    category: "finite-element-analysis",
    title: "Tank Lifting Analysis",
    industry: "Bulk storage",
    description: "Lifting a complete tank concentrates forces at the bracket bases. We compared shell displacement and local stress at the lifting points to assess the proposed arrangement.",
    scope: {
      title: "Analysis scope",
      items: [
        "Tank model and lifting point layout",
        "Shell displacement during lifting",
        "Von Mises stress distribution",
        "Local stress at the lifting bracket bases",
        "Tank design reference — API 650"
      ]
    },
    caption: "Tank displacement on the left and stress on the right",
    images: [
      {
        src: "/projects/35-tank-lifting-analysis-01.webp",
        w: 1800,
        h: 931
      }
    ],
    seeAlso: {
      category: "finite-element-analysis",
      slug: "storage-tank-jacking",
      label: "Storage Tank Jacking"
    }
  },
  {
    slug: "storage-tank-jacking",
    category: "finite-element-analysis",
    title: "Storage Tank Jacking",
    industry: "Bulk storage",
    description: "During jacking, the shell rests on separate supports around its base. We checked displacement, stress at the jack brackets and the risk of buckling between supports.",
    scope: {
      title: "Analysis scope",
      items: [
        "Jack locations and support details",
        "Shell deflection and stability checks",
        "Shell opening and buckling assessment",
        "Von Mises stress at the jack brackets",
        "Tank design reference — API 650"
      ]
    },
    caption: "Stress and displacement with the tank on jacks",
    images: [
      {
        src: "/projects/36-storage-tank-jacking-01.webp",
        w: 1800,
        h: 939
      }
    ],
    seeAlso: {
      category: "finite-element-analysis",
      slug: "tank-shell-opening-analysis",
      label: "Tank Shell Opening Analysis"
    }
  },
  {
    slug: "tank-shell-opening-analysis",
    category: "finite-element-analysis",
    title: "Tank Shell Opening Analysis",
    industry: "Bulk storage",
    description: "A temporary opening changes how the tank shell carries load during repair. We modelled the opening and its supports to check local stress, deflection and stability.",
    scope: {
      title: "Analysis scope",
      items: [
        "Access opening and door sheet checks",
        "Temporary support arrangement",
        "Shell stability and buckling assessment",
        "Local stress and displacement analysis",
        "Tank design reference — API 650"
      ]
    },
    caption: "Stress and movement around the shell opening",
    images: [
      {
        src: "/projects/37-tank-shell-opening-analysis-01.webp",
        w: 1800,
        h: 1006
      }
    ],
    seeAlso: {
      category: "vessels-and-tanks",
      slug: "storage-tank-detailing",
      label: "Storage Tank Detailing"
    }
  },
  {
    slug: "buffer-tank-temperature-study",
    category: "computational-fluid-dynamics",
    title: "Buffer Tank Temperature Study",
    industry: "Thermal storage",
    description: "We traced temperature changes through the connecting pipework and across the buffer tank. The temperature profiles guided the design of the tank internals.",
    scope: {
      title: "Analysis scope",
      items: [
        "Flow paths through the pipework",
        "Temperature distribution along each run",
        "Thermal profile through the tank centre",
        "Design of buffer tank internals"
      ]
    },
    caption: "Temperature contours in the tank and connected pipework",
    images: [
      {
        src: "/projects/39-buffer-tank-temperature-study-01.webp",
        w: 1800,
        h: 1135
      }
    ],
    seeAlso: {
      category: "computational-fluid-dynamics",
      slug: "thermal-stratification-in-a-tank",
      label: "Thermal Stratification in a Tank"
    }
  },
  {
    slug: "thermal-stratification-in-a-tank",
    category: "computational-fluid-dynamics",
    title: "Thermal Stratification in a Tank",
    industry: "Thermal storage",
    description: "We tracked the boundary between warm and cool fluid over time. Sections through the lower diffuser show how inlet flow affects the separation of the two layers.",
    scope: {
      title: "Analysis scope",
      items: [
        "Temperature profiles at different times",
        "Separation of warm and cool layers",
        "Flow distribution near the lower diffuser",
        "Design of tank internals"
      ]
    },
    caption: "Temperature layers and lower diffuser detail",
    images: [
      {
        src: "/projects/40-thermal-stratification-in-a-tank-01.webp",
        w: 554,
        h: 1800
      },
      {
        src: "/projects/40-thermal-stratification-in-a-tank-02.webp",
        w: 1800,
        h: 1734
      },
      {
        src: "/projects/40-thermal-stratification-in-a-tank-03.webp",
        w: 988,
        h: 1800
      }
    ],
    seeAlso: {
      category: "equipment-internals",
      slug: "tank-inlet-diffuser",
      label: "Tank Inlet Diffuser"
    }
  },
  {
    slug: "mixing-vessel-flow-study",
    category: "computational-fluid-dynamics",
    title: "Mixing Vessel Flow Study",
    industry: "Process equipment",
    description: "To assess mixing away from the vessel centre, we compared velocities at several heights. Flow paths show how liquid circulates near the wall, base and internal components.",
    scope: {
      title: "Analysis scope",
      items: [
        "Flow simulation around vessel internals",
        "Velocity profiles at different heights",
        "Circulation near the vessel wall and base",
        "Comparison of flow paths through the vessel"
      ]
    },
    caption: "Two views of flow paths inside the mixing vessel",
    images: [
      {
        src: "/projects/41-mixing-vessel-flow-study-01.webp",
        w: 1800,
        h: 947
      }
    ],
    seeAlso: {
      category: "computational-fluid-dynamics",
      slug: "flocculation-tank-mixing",
      label: "Flocculation Tank Mixing"
    }
  },
  {
    slug: "flocculation-tank-mixing",
    category: "computational-fluid-dynamics",
    title: "Flocculation Tank Mixing",
    industry: "Water treatment",
    description: "We compared water velocities at several depths in adjoining flocculation compartments. Sections through the model show where circulation slows near the walls and floor and how far the flow extends from each mixer.",
    scope: {
      title: "Analysis scope",
      items: [
        "Flow simulation in adjoining compartments",
        "Velocity profiles at different depths",
        "Circulation near walls and the tank floor",
        "Comparison of flow around the mixers"
      ]
    },
    caption: "Velocity contours through the tank compartments",
    images: [
      {
        src: "/projects/42-flocculation-tank-mixing-02.webp",
        w: 1800,
        h: 1179
      },
      {
        src: "/projects/42-flocculation-tank-mixing-01.webp",
        w: 1800,
        h: 1306
      }
    ],
    seeAlso: {
      category: "computational-fluid-dynamics",
      slug: "mixing-vessel-flow-study",
      label: "Mixing Vessel Flow Study"
    }
  },
  {
    slug: "refinery-piping",
    category: "piping-and-pipe-stress",
    title: "Refinery Piping",
    industry: "Oil and gas",
    location: "United Arab Emirates",
    description: "We modelled refinery mains and branch lines in 3D and analysed pipe stresses. General arrangements show the route across the plant, while isometrics give the workshop the geometry of each run.",
    scope: {
      title: "Engineering scope",
      items: [
        "3D routing of refinery mains and branches",
        "Pipe stress analysis",
        "Piping general arrangement drawings",
        "Isometric drawings for fabrication"
      ]
    },
    caption: "Main lines and branch connections in the refinery model",
    images: [
      {
        src: "/projects/44-refinery-piping-01.webp",
        w: 1800,
        h: 943,
        full: true
      }
    ],
    seeAlso: {
      category: "piping-and-pipe-stress",
      slug: "oil-and-gas-piping",
      label: "Oil and Gas Piping"
    }
  },
  {
    slug: "oil-and-gas-piping",
    category: "piping-and-pipe-stress",
    title: "Oil and Gas Piping",
    industry: "Oil and gas",
    location: "Singapore",
    description: "We coordinated process pipe runs, fittings and changes in direction in a 3D oil and gas plant model. The same geometry informed the pipe stress analysis and fabrication isometrics.",
    scope: {
      title: "Engineering scope",
      items: [
        "3D oil and gas plant piping model",
        "Pipe stress analysis",
        "Piping general arrangement drawings",
        "Isometric drawings for fabrication"
      ]
    },
    caption: "Pipe runs and fittings in the plant layout",
    images: [
      {
        src: "/projects/45-oil-and-gas-piping-01.webp",
        w: 1800,
        h: 1165,
        card: "/projects/45-oil-and-gas-piping-01-card.webp"
      }
    ],
    seeAlso: {
      category: "piping-and-pipe-stress",
      slug: "manifold-piping-stress-model",
      label: "Manifold Piping Stress Model"
    }
  },
  {
    slug: "coil-piping-stress-model",
    category: "piping-and-pipe-stress",
    title: "Coil Piping Stress Model",
    industry: "Process piping",
    description: "Return bends connect the parallel coil runs. We modelled the bends, branches and restraint points together so engineers could assess movement along the entire coil.",
    scope: {
      title: "Analysis scope",
      items: [
        "Stress model of parallel runs and return bends",
        "Branch connection geometry",
        "Locations of pipe restraints"
      ]
    },
    caption: "Parallel pipe runs and return bends",
    images: [
      {
        src: "/projects/46-coil-piping-stress-model-01.webp",
        w: 1800,
        h: 1361,
        card: "/projects/46-coil-piping-stress-model-01-card.webp"
      }
    ],
    seeAlso: {
      category: "piping-and-pipe-stress",
      slug: "branched-piping-network",
      label: "Branched Piping Network"
    }
  },
  {
    slug: "manifold-piping-stress-model",
    category: "piping-and-pipe-stress",
    title: "Manifold Piping Stress Model",
    industry: "Process piping",
    description: "A restraint on one branch can change how the common header moves. We modelled the adjoining runs and supports together to assess that movement and check loads at equipment nozzles.",
    scope: {
      title: "Analysis scope",
      items: [
        "3D stress model of the header and branches",
        "Pipe runs and changes in direction",
        "Support and restraint locations",
        "Equipment nozzle load checks"
      ]
    },
    caption: "Manifold header, branches and supports",
    images: [
      {
        src: "/projects/47-manifold-piping-stress-model-01.webp",
        w: 1800,
        h: 1082
      }
    ],
    seeAlso: {
      category: "piping-and-pipe-stress",
      slug: "skid-piping-stress-model",
      label: "Skid Piping Stress Model"
    }
  },
  {
    slug: "skid-piping-stress-model",
    category: "piping-and-pipe-stress",
    title: "Skid Piping Stress Model",
    industry: "Process equipment",
    description: "We included the expansion bellows, valves and restraints in the skid piping model. We assessed how the pipework moves and checked the loads it transfers to equipment nozzles.",
    scope: {
      title: "Analysis scope",
      items: [
        "Stress model of skid piping and connections",
        "Valve and flange positions",
        "Bends and branch routes",
        "Support and restraint locations",
        "Expansion bellows and pipe movement",
        "Equipment nozzle load checks"
      ]
    },
    caption: "Equipment connections and pipe supports on the skid",
    images: [
      {
        src: "/projects/48-skid-piping-stress-model-01.webp",
        w: 1800,
        h: 1119
      }
    ],
    seeAlso: {
      category: "skid-design",
      slug: "offshore-electrolyser-skid",
      label: "Offshore Electrolyser Skid"
    }
  },
  {
    slug: "branched-piping-network",
    category: "piping-and-pipe-stress",
    title: "Branched Piping Network",
    industry: "Process piping",
    description: "Several branches shared the same piping loops. We modelled them as one network to check how each restraint affected movement in adjoining lines and the loads at equipment nozzles.",
    scope: {
      title: "Analysis scope",
      items: [
        "Stress model of interconnected piping loops",
        "Branch routes and changes in direction",
        "Restraints across the network",
        "Equipment nozzle load checks"
      ]
    },
    caption: "Stress model of interconnected piping loops",
    images: [
      {
        src: "/projects/49-branched-piping-network-01.webp",
        w: 1800,
        h: 1214,
        card: "/projects/49-branched-piping-network-01-card.webp"
      }
    ],
    seeAlso: {
      category: "process-engineering",
      slug: "piping-network-hydraulics",
      label: "Piping Network Hydraulics"
    }
  },
  {
    slug: "tank-inlet-diffuser",
    category: "equipment-internals",
    title: "Tank Inlet Diffuser",
    industry: "Process equipment",
    description: "Eight perforated arms distribute liquid from a central inlet. Our plans and elevations set out the arms and show how each one connects to the inlet assembly.",
    scope: {
      title: "Engineering scope",
      items: [
        "Eight-arm inlet arrangement",
        "Perforated pipe sections",
        "Inlet elbow and connection details",
        "Plan, elevation and 3D assembly views"
      ]
    },
    caption: "Eight perforated arms around the inlet",
    images: [
      {
        src: "/projects/51-tank-inlet-diffuser-01.webp",
        w: 1800,
        h: 1160,
        card: "/projects/51-tank-inlet-diffuser-01-card.webp"
      }
    ],
    seeAlso: {
      category: "equipment-internals",
      slug: "tank-outlet-diffuser",
      label: "Tank Outlet Diffuser"
    }
  },
  {
    slug: "perforated-diffuser-plate",
    category: "equipment-internals",
    title: "Perforated Diffuser Plate",
    industry: "Process equipment",
    description: "We dimensioned each row of holes from the plate centre. The drilling layout specifies the radius and hole spacing for every ring of perforations.",
    scope: {
      title: "Engineering scope",
      items: [
        "Circular diffuser plate geometry",
        "Concentric rows of perforations",
        "Hole spacing and radial dimensions"
      ]
    },
    caption: "Drilling pattern for the circular plate",
    images: [
      {
        src: "/projects/52-perforated-diffuser-plate-01.webp",
        w: 1763,
        h: 1666,
        card: "/projects/52-perforated-diffuser-plate-01-card.webp"
      }
    ],
    seeAlso: {
      category: "equipment-internals",
      slug: "tank-inlet-diffuser",
      label: "Tank Inlet Diffuser"
    }
  },
  {
    slug: "tank-outlet-diffuser",
    category: "equipment-internals",
    title: "Tank Outlet Diffuser",
    industry: "Process equipment",
    description: "Six perforated arms collect liquid at the tank outlet. We detailed their positions and showed how the arms connect to the common outlet elbow.",
    scope: {
      title: "Engineering scope",
      items: [
        "Six-arm outlet layout",
        "Perforated pipe sections",
        "Outlet elbow and connection details",
        "Plan, elevation and 3D views"
      ]
    },
    caption: "Six outlet arms and central connection",
    images: [
      {
        src: "/projects/53-tank-outlet-diffuser-01.webp",
        w: 1800,
        h: 1156,
        card: "/projects/53-tank-outlet-diffuser-01-card.webp"
      }
    ],
    seeAlso: {
      category: "computational-fluid-dynamics",
      slug: "thermal-stratification-in-a-tank",
      label: "Thermal Stratification in a Tank"
    }
  },
  {
    slug: "pressure-vessel-design",
    category: "vessels-and-tanks",
    title: "Pressure Vessel Design",
    industry: "Pressure equipment",
    description: "Nozzle orientation affects piping, lifting points and saddle positions. We coordinated these details and checked the design calculations before issuing the vessel arrangement and fabrication drawings.",
    scope: {
      title: "Engineering scope",
      items: [
        "Vessel design calculations and nozzle checks",
        "Internals and connection details",
        "Saddle supports and lifting lugs",
        "Plans, elevations and end views",
        "General arrangements and fabrication drawings"
      ]
    },
    caption: "Vessel arrangement with nozzle and support details",
    images: [
      {
        src: "/projects/55-pressure-vessel-design-01.webp",
        w: 1800,
        h: 1389,
        card: "/projects/55-pressure-vessel-design-01-card.webp"
      }
    ],
    seeAlso: {
      category: "vessels-and-tanks",
      slug: "horizontal-pressure-vessel",
      label: "Horizontal Pressure Vessel"
    }
  },
  {
    slug: "horizontal-pressure-vessel",
    category: "vessels-and-tanks",
    title: "Horizontal Pressure Vessel",
    industry: "Pressure equipment",
    description: "We reviewed nozzle orientation and end connections on a horizontal vessel in 3D. The model shows where the flanges sit relative to the saddles and lifting lugs.",
    scope: {
      title: "Engineering scope",
      items: [
        "Shell and end connection geometry",
        "Flanged nozzle arrangement",
        "Saddle support locations",
        "Lifting lug positions"
      ]
    },
    caption: "Horizontal vessel, saddles and lifting points",
    images: [
      {
        src: "/projects/56-horizontal-pressure-vessel-01.webp",
        w: 1800,
        h: 1068
      }
    ],
    seeAlso: {
      category: "vessels-and-tanks",
      slug: "pressure-vessel-design",
      label: "Pressure Vessel Design"
    }
  },
  {
    slug: "storage-tank-detailing",
    category: "vessels-and-tanks",
    title: "Storage Tank Detailing",
    industry: "Bulk storage",
    description: "We detailed the roof, shell and bottom plates, with schedules for nozzles and drawings for stairs and anchors. Separate drawings set out the tank jacking arrangement.",
    scope: {
      title: "Engineering scope",
      items: [
        "Storage tank fabrication details",
        "Roof design and plate layouts",
        "Bottom plates and shell courses",
        "Nozzle schedule and detail drawings",
        "Access stairs and anchor bolts",
        "Jacking drawings"
      ]
    },
    caption: "Roof plate layout and shell elevation",
    images: [
      {
        src: "/projects/57-storage-tank-detailing-01.webp",
        w: 1800,
        h: 1637,
        card: "/projects/57-storage-tank-detailing-01-card.webp"
      },
      {
        src: "/projects/57-storage-tank-detailing-02.webp",
        w: 1800,
        h: 1016,
        card: "/projects/57-storage-tank-detailing-02-card.webp"
      }
    ],
    seeAlso: {
      category: "tank-farms",
      slug: "tank-storage-facility",
      label: "Tank Storage Facility"
    }
  },
  {
    slug: "elevated-rectangular-silo",
    category: "silos",
    title: "Elevated Rectangular Silo",
    industry: "Bulk storage",
    description: "The silo needed access to the roof hatches above a braced frame. We designed the silo and supports together and prepared fabrication drawings, lifting calculations and a lifting layout.",
    scope: {
      title: "Engineering scope",
      items: [
        "Process and structural calculations",
        "Column locations and diagonal bracing",
        "Platforms, ladders and guardrails",
        "Silo and support frame fabrication drawings",
        "Lifting arrangement and calculations",
        "Documents for authority submission"
      ]
    },
    caption: "Silo body, roof platforms and braced support frame",
    images: [
      {
        src: "/projects/59-elevated-rectangular-silo-01.webp",
        w: 1800,
        h: 1158,
        full: true
      }
    ],
    seeAlso: {
      category: "material-handling",
      slug: "inclined-belt-conveyor",
      label: "Inclined Belt Conveyor"
    }
  },
  {
    slug: "elevated-circular-silo",
    category: "silos",
    title: "Elevated Circular Silo",
    industry: "Bulk storage",
    description: "We detailed the cylindrical shell, conical hopper and steel frame. A ladder leads to the platform below the outlet, and brackets support the external pipe along the side of the silo.",
    scope: {
      title: "Engineering scope",
      items: [
        "Silo shell and conical hopper",
        "Outlet and nozzle locations",
        "Steel columns and base plates",
        "Platforms, ladder and guardrails",
        "External pipe supports and lifting lugs"
      ]
    },
    caption: "Silo elevation and outlet access platform",
    images: [
      {
        src: "/projects/60-elevated-circular-silo-01.webp",
        w: 864,
        h: 1800,
        card: "/projects/60-elevated-circular-silo-01-card.webp"
      },
      {
        src: "/projects/60-elevated-circular-silo-02-outlet-and-ladder.webp",
        w: 1800,
        h: 1452,
        card: "/projects/60-elevated-circular-silo-02-outlet-and-ladder-card.webp",
        caption: "Outlet platform and ladder"
      }
    ],
    seeAlso: {
      category: "vessels-and-tanks",
      slug: "storage-tank-detailing",
      label: "Storage Tank Detailing"
    }
  },
  {
    slug: "multi-level-silo-layout",
    category: "silos",
    title: "Multi-Level Silo Layout",
    industry: "Bulk storage",
    description: "Two groups of silos discharge at different floor levels. We set out the silo centres in plan and prepared sections showing how each hopper and its supports fit within the building.",
    scope: {
      title: "Engineering scope",
      items: [
        "Silo diameters, spacing and clearances",
        "Plan layout of both silo groups",
        "Longitudinal sections through the building",
        "Hopper outlets and discharge levels",
        "Support framing at each floor"
      ]
    },
    caption: "Silo arrangement in plan and two longitudinal sections",
    images: [
      {
        src: "/projects/61-multi-level-silo-layout-01.webp",
        w: 1800,
        h: 1635,
        card: "/projects/61-multi-level-silo-layout-01-card.webp"
      }
    ],
    seeAlso: {
      category: "silos",
      slug: "elevated-rectangular-silo",
      label: "Elevated Rectangular Silo"
    }
  },
  {
    slug: "silo-discharge-and-weighing-system",
    category: "silos",
    title: "Silo Discharge and Weighing System",
    industry: "Bulk material handling",
    description: "We laid out the transfer routes from the silo outlets to the weighing stations. The plans and sections show how the scales, blowers and pneumatic lines fit between the supports and stairs.",
    scope: {
      title: "Engineering scope",
      items: [
        "Silo and hopper arrangement",
        "Discharge equipment and transfer routes",
        "Weighing stations and operating levels",
        "Blower locations and pneumatic piping",
        "Stair access and equipment clearances"
      ]
    },
    caption: "Hopper outlets, weighing stations and pneumatic transfer routes",
    images: [
      {
        src: "/projects/62-silo-discharge-and-weighing-system-01.webp",
        w: 1800,
        h: 1503,
        card: "/projects/62-silo-discharge-and-weighing-system-01-card.webp"
      }
    ],
    seeAlso: {
      category: "material-handling",
      slug: "screw-conveyor-assembly",
      label: "Screw Conveyor Assembly"
    }
  },
  {
    slug: "tank-storage-facility",
    category: "tank-farms",
    title: "Tank Storage Facility",
    industry: "Storage terminals",
    description: "We routed the piping and designed the containment bund for four storage tanks. We connected the stairs, landings and roof walkways so operators could reach each tank from ground level.",
    scope: {
      title: "Engineering scope",
      items: [
        "3D tank arrangement and spacing",
        "Piping routes between tanks",
        "Bund design for secondary containment",
        "Stair locations and landing levels",
        "Interconnecting roof walkways",
        "Guardrail and roof access layouts"
      ]
    },
    caption: "Four storage tanks with linked roof access",
    images: [
      {
        src: "/projects/64-four-tank-storage-facility-01.webp",
        w: 1800,
        h: 1082,
        full: true
      }
    ],
    seeAlso: {
      category: "vessels-and-tanks",
      slug: "storage-tank-detailing",
      label: "Storage Tank Detailing"
    }
  },
  {
    slug: "temporary-access-platform",
    category: "temporary-works",
    title: "Temporary Access Platform",
    industry: "Temporary works",
    description: "A floor opening interrupted a work route. We detailed a temporary access platform with a grated walkway around the opening, supporting steelwork below and guardrails along exposed edges.",
    scope: {
      title: "Engineering scope",
      items: [
        "Temporary access platform at a floor opening",
        "Grated walkway layout",
        "Supporting steelwork",
        "Perimeter guardrails"
      ]
    },
    caption: "Grated platform and edge protection around an opening",
    images: [
      {
        src: "/projects/66-temporary-access-platform-01.webp",
        w: 1800,
        h: 917,
        full: true
      }
    ],
    seeAlso: {
      category: "temporary-works",
      slug: "working-platform-stress-study",
      label: "Working Platform Stress Study"
    }
  },
  {
    slug: "working-platform-stress-study",
    category: "temporary-works",
    title: "Working Platform Stress Study",
    industry: "Temporary works",
    description: "We designed temporary scaffold supports for the working platform and modelled the deck and frame together. The stress plots show how the panels carry working loads between the supports.",
    scope: {
      title: "Analysis scope",
      items: [
        "Finite element model of the deck and frame",
        "Temporary support design using scaffolding",
        "Support positions and panel layout",
        "Von Mises stress distribution",
        "Local stress checks on deck panels"
      ]
    },
    caption: "Stress distribution across the platform deck",
    images: [
      {
        src: "/projects/67-working-platform-stress-study-01.webp",
        w: 1800,
        h: 931
      }
    ],
    seeAlso: {
      category: "temporary-works",
      slug: "tank-roof-scaffolding",
      label: "Tank Roof Scaffolding"
    }
  },
  {
    slug: "tank-roof-scaffolding",
    category: "temporary-works",
    title: "Tank Roof Scaffolding",
    industry: "Temporary works",
    description: "The scaffold towers had to follow the tank perimeter and provide access to the roof. We prepared detailed scaffold calculations and drawings showing the connections, ladder routes and anchor points.",
    scope: {
      title: "Engineering scope",
      items: [
        "Detailed scaffold design calculations",
        "Tower layouts and elevations",
        "Ladder access and guardrail details",
        "Scaffold connection details",
        "Guy ropes, turnbuckles and anchor blocks"
      ]
    },
    caption: "Scaffold elevations and tank roof guardrail plan",
    images: [
      {
        src: "/projects/68-tank-roof-scaffolding-01.webp",
        w: 1800,
        h: 1646,
        card: "/projects/68-tank-roof-scaffolding-01-card.webp"
      },
      {
        src: "/projects/68-tank-roof-scaffolding-02.webp",
        w: 1800,
        h: 1659,
        card: "/projects/68-tank-roof-scaffolding-02-card.webp"
      }
    ],
    seeAlso: {
      category: "finite-element-analysis",
      slug: "tank-shell-opening-analysis",
      label: "Tank Shell Opening Analysis"
    }
  },
  {
    slug: "south-solar-array-supports",
    category: "renewable-energy",
    title: "South Solar Array Supports",
    industry: "Solar energy",
    location: "Singapore",
    description: "For the south array, the energy study and panel layout informed the steel framing. We coordinated the electrical equipment positions with the mounting structure before detailing the steelwork.",
    scope: {
      title: "Engineering scope",
      items: [
        "Energy study and solar panel calculations",
        "Electrical equipment arrangement",
        "3D support model and structural calculations",
        "Steel layouts and fabrication drawings"
      ]
    },
    caption: "South array steel supports and panel layout",
    images: [
      {
        src: "/projects/70-south-solar-array-supports-01.webp",
        w: 1800,
        h: 848
      }
    ],
    seeAlso: {
      category: "renewable-energy",
      slug: "north-solar-array-supports",
      label: "North Solar Array Supports"
    }
  },
  {
    slug: "north-solar-array-supports",
    category: "renewable-energy",
    title: "North Solar Array Supports",
    industry: "Solar energy",
    location: "Singapore",
    description: "We used the north array layout to establish the loads on the steelwork. The framing drawings locate each support relative to the solar panels and electrical equipment.",
    scope: {
      title: "Engineering scope",
      items: [
        "Energy study and solar panel calculations",
        "Electrical system layout",
        "3D support frame modelling",
        "Load and structural calculations",
        "Steel arrangement and fabrication drawings"
      ]
    },
    caption: "North array framing and support positions",
    images: [
      {
        src: "/projects/71-north-solar-array-supports-01.webp",
        w: 1800,
        h: 841
      }
    ],
    seeAlso: {
      category: "renewable-energy",
      slug: "solar-inverter-rack",
      label: "Solar Inverter Rack"
    }
  },
  {
    slug: "solar-inverter-rack",
    category: "renewable-energy",
    title: "Solar Inverter Rack",
    industry: "Solar energy",
    location: "Singapore",
    description: "We arranged the solar inverter rack, canopy and electrical cabinet together. The drawings locate each item and show the cable routes and earthing connections.",
    scope: {
      title: "Engineering scope",
      items: [
        "3D inverter and cabinet layout",
        "Rack, canopy and panel details",
        "Load calculations",
        "Cable routing and earthing layout",
        "General arrangement drawings"
      ]
    },
    caption: "Inverter rack, cabinets and protective canopy",
    images: [
      {
        src: "/projects/72-solar-inverter-rack-01.webp",
        w: 1800,
        h: 801
      }
    ],
    seeAlso: {
      category: "renewable-energy",
      slug: "rooftop-solar-pv-system",
      label: "Rooftop Solar PV System"
    }
  },
  {
    slug: "rooftop-solar-pv-system",
    category: "renewable-energy",
    title: "Rooftop Solar PV System",
    industry: "High-rise buildings",
    location: "Singapore",
    description: "For a high-rise building in Singapore, we checked the rooftop equipment loads and traced the solar cables to the extension panel. The drawings show the cable ladders along each route.",
    scope: {
      title: "Engineering scope",
      items: [
        "3D rooftop solar equipment layout",
        "Equipment load calculations",
        "Cable and ladder routes to the extension panel",
        "Electrical general arrangement drawings"
      ]
    },
    caption: "Rooftop equipment and cable routes",
    images: [
      {
        src: "/projects/73-rooftop-solar-pv-system-01.webp",
        w: 1800,
        h: 1452,
        full: true
      }
    ],
    seeAlso: {
      category: "renewable-energy",
      slug: "south-solar-array-supports",
      label: "South Solar Array Supports"
    }
  },
  {
    slug: "composite-vessel-calculations",
    category: "composite-structures",
    title: "Composite Vessel Calculations",
    industry: "Process equipment",
    description: "The vessel shell had to resist external pressure. We assessed the structural laminate separately from the corrosion barrier and checked how the stiffening rings support the shell.",
    scope: {
      title: "Analysis scope",
      items: [
        "Shell geometry and laminate data",
        "Corrosion barrier specification",
        "External pressure checks",
        "Stiffener ring calculations"
      ]
    },
    caption: "Reference drawings of vessel shells, heads and stiffening rings",
    images: [
      {
        src: "/projects/75-composite-vessel-reference-01.webp",
        w: 1800,
        h: 969,
        card: "/projects/75-composite-vessel-reference-01-card.webp"
      }
    ],
    seeAlso: {
      category: "composite-structures",
      slug: "composite-tank-nozzle",
      label: "Composite Tank Nozzle"
    }
  },
  {
    slug: "composite-tank-nozzle",
    category: "composite-structures",
    title: "Composite Tank Nozzle",
    industry: "Process equipment",
    description: "A nozzle opening interrupts the tank wall laminate. We checked the wall and branch thicknesses and calculated the reinforcement around the connection.",
    scope: {
      title: "Analysis scope",
      items: [
        "Nozzle and branch geometry",
        "Branch laminate calculations",
        "Wall thickness checks",
        "Local reinforcement detail"
      ]
    },
    caption: "Reference section through a lined nozzle and tank wall",
    images: [
      {
        src: "/projects/76-composite-nozzle-reference-01.webp",
        w: 1800,
        h: 1284,
        card: "/projects/76-composite-nozzle-reference-01-card.webp"
      }
    ],
    seeAlso: {
      category: "composite-structures",
      slug: "composite-duct-junction",
      label: "Composite Duct Junction"
    }
  },
  {
    slug: "composite-duct-junction",
    category: "composite-structures",
    title: "Composite Duct Junction",
    industry: "Industrial ductwork",
    description: "We studied a branch opening in a fibreglass duct. Stress contours around the opening show how the stiffeners affect load distribution at the junction.",
    scope: {
      title: "Analysis scope",
      items: [
        "Duct and branch connection geometry",
        "Stiffener arrangement at the junction",
        "Finite element analysis of the branch",
        "Stress distribution around the opening"
      ]
    },
    caption: "Stress contours at the duct branch",
    images: [
      {
        src: "/projects/77-composite-duct-junction-01.webp",
        w: 1800,
        h: 1325
      }
    ],
    seeAlso: {
      category: "composite-structures",
      slug: "composite-vessel-calculations",
      label: "Composite Vessel Calculations"
    }
  },
  {
    slug: "screw-conveyor-assembly",
    category: "material-handling",
    title: "Screw Conveyor Assembly",
    industry: "Material handling",
    description: "Each screw conveyor had to align with the next transfer point. We selected the equipment and detailed the drives, flanges and mating openings for the workshop.",
    scope: {
      title: "Engineering scope",
      items: [
        "Equipment selection and load calculations",
        "Transfer points and flanged connections",
        "Drive positions and alignment",
        "Detailed fabrication drawings"
      ]
    },
    caption: "Screw conveyors, transfer connections and drives",
    images: [
      {
        src: "/projects/79-screw-conveyor-assembly-01.webp",
        w: 1800,
        h: 1040,
        full: true
      }
    ],
    seeAlso: {
      category: "silos",
      slug: "elevated-rectangular-silo",
      label: "Elevated Rectangular Silo"
    }
  },
  {
    slug: "inclined-belt-conveyor",
    category: "material-handling",
    title: "Inclined Belt Conveyor",
    industry: "Material handling",
    description: "The conveyor links two levels, with the drive at the upper end. We calculated the frame loads and detailed intermediate supports and a guarded platform so the maintenance team could reach the drive.",
    scope: {
      title: "Engineering scope",
      items: [
        "Equipment selection and load calculations",
        "Conveyor route and drive alignment",
        "Intermediate support frames",
        "Access platform and guardrails",
        "Detailed fabrication drawings"
      ]
    },
    caption: "Inclined conveyor and upper access platform",
    images: [
      {
        src: "/projects/80-inclined-belt-conveyor-01.webp",
        w: 1800,
        h: 1100,
        full: true
      }
    ],
    seeAlso: {
      category: "structural-engineering",
      slug: "water-treatment-platforms",
      label: "Water Treatment Platforms"
    }
  },
  {
    slug: "piping-network-hydraulics",
    category: "process-engineering",
    title: "Piping Network Hydraulics",
    industry: "Process piping",
    description: "We connected the pumps, header and branches in a hydraulic model. The calculated flows and pressure profiles show how much pressure remains at the end of each run.",
    scope: {
      title: "Analysis scope",
      items: [
        "Hydraulic model of pumps and pipework",
        "Header and branch connections",
        "Calculated flow rates by pipe section",
        "Pressure profiles along each route"
      ]
    },
    caption: "Hydraulic model of the pump and branch network",
    images: [
      {
        src: "/projects/82-piping-network-hydraulics-01.webp",
        w: 1800,
        h: 846,
        card: "/projects/82-piping-network-hydraulics-01-card.webp"
      }
    ],
    seeAlso: {
      category: "plant-modelling-and-bim",
      slug: "terminal-firewater-system",
      label: "Terminal Firewater System"
    }
  },
  {
    slug: "duplex-strainer-baskets",
    category: "fabrication-and-supply",
    title: "Duplex Strainer Baskets",
    industry: "Filtration equipment",
    description: "We supplied cylindrical mesh baskets for a duplex strainer. Reinforcing bands support the mesh and lifting handles allow maintenance crews to remove each basket for cleaning.",
    scope: {
      title: "Supply scope",
      items: [
        "Mesh for a duplex strainer",
        "Cylindrical basket assemblies",
        "Reinforcing bands and lifting handles"
      ]
    },
    caption: "Mesh baskets with reinforcing bands and lifting handles",
    images: [
      {
        src: "/projects/84-duplex-strainer-baskets-01.webp",
        w: 1013,
        h: 1800,
        full: true
      }
    ],
    seeAlso: {
      category: "fabrication-and-supply",
      slug: "ptfe-lined-piping-fittings-and-valves",
      label: "PTFE-lined piping and valves"
    },
    supply: true
  },
  {
    slug: "pharmaceutical-tank-fittings",
    category: "fabrication-and-supply",
    title: "Pharmaceutical Tank Fittings",
    industry: "Pharmaceuticals",
    description: "We supplied a spray ball for internal tank cleaning and flanged vent assemblies for a pharmaceutical project. The package included export of the fittings to Singapore.",
    scope: {
      title: "Supply scope",
      items: [
        "Internal tank cleaning spray ball",
        "Flanged tank vent assemblies",
        "Equipment supply and export to Singapore"
      ]
    },
    caption: "Flanged tank vent assemblies for a pharmaceutical project",
    images: [
      {
        src: "/projects/85-pharmaceutical-tank-fittings-01.webp",
        w: 1800,
        h: 832,
        full: true
      }
    ],
    seeAlso: {
      category: "plant-modelling-and-bim",
      slug: "pharmaceutical-plant-piping",
      label: "Pharmaceutical Plant Piping"
    },
    supply: true
  },
  {
    slug: "ptfe-lined-piping-fittings-and-valves",
    category: "fabrication-and-supply",
    title: "PTFE-Lined Piping, Fittings and Valves",
    industry: "Industrial piping supply",
    description: "We source PTFE-lined pipe spools, elbows, tees and valves from a manufacturer in Mumbai, India. We check the line specification, connection details and quantities before placing an order.",
    notes: [
      {
        title: "Inspection and documentation",
        text: "Specify the material certificates, dimensional checks and inspection or test reports you need. We’ll confirm the records available for the order."
      },
      {
        title: "Request a quotation",
        text: "Send the line sizes, quantities, flange standard, service conditions and delivery date. Include drawings for custom spools."
      }
    ],
    caption: "PTFE-lined pipe spools, fittings and lever-operated valves",
    images: [
      {
        src: "/projects/83-ptfe-lined-piping-fittings-and-valves-01.webp",
        w: 1800,
        h: 1180,
        full: true
      },
      {
        src: "/projects/86-ptfe-lined-piping-fittings-and-valves-02.webp",
        w: 1800,
        h: 1043,
        full: true
      },
      {
        src: "/projects/86-ptfe-lined-piping-fittings-and-valves-03.webp",
        w: 1800,
        h: 923,
        full: true
      },
      {
        src: "/projects/86-ptfe-lined-piping-fittings-and-valves-04.webp",
        w: 1800,
        h: 955,
        full: true
      }
    ],
    seeAlso: {
      category: "skid-design",
      slug: "offshore-acid-handling-skid",
      label: "Acid handling skid"
    },
    supply: true
  },
  {
    slug: "shopping-centre-hvac-design",
    category: "hvac-design-and-coordination",
    title: "Shopping Centre HVAC Design",
    industry: "Retail buildings",
    location: "Air handling systems",
    description: "We calculated how much cooling and fresh air the shopping centre needed. The 3D model shows where the ducts connect to the air handling units and how they pass through the steel frame alongside the pipework.",
    scope: {
      title: "Engineering scope",
      items: [
        "Cooling load calculations",
        "Fresh air requirements by space",
        "Air handling unit connections",
        "Duct routing through the steel frame",
        "Pipework layout at the air handling units",
        "HVAC shop drawings"
      ]
    },
    caption: "Air handling units, supply ducts and pipework within the steel frame",
    images: [
      {
        src: "/projects/hvac-shopping-centre.webp",
        w: 1800,
        h: 1114,
        full: true
      }
    ],
    seeAlso: {
      category: "hvac-design-and-coordination",
      slug: "office-air-distribution-and-ventilation",
      label: "Office air distribution"
    }
  },
  {
    slug: "tower-hvac-layout-for-floors-3-to-11",
    category: "hvac-design-and-coordination",
    title: "Tower HVAC Layout for Floors 3 to 11",
    industry: "High-rise buildings",
    location: "Typical floor layout",
    description: "Floors 3 to 11 share one layout. We prepared a typical shop drawing showing which fan coil unit serves each room on either side of the central core. It lists duct sizes and the airflow at each outlet.",
    scope: {
      title: "Engineering scope",
      items: [
        "Heat load and ventilation calculations",
        "Fan coil unit locations",
        "Supply and return air routes",
        "Diffuser and grille locations",
        "Duct dimensions and outlet airflow rates",
        "Typical floor shop drawing"
      ]
    },
    caption: "Typical floor plan with fan coil units and air distribution routes",
    images: [
      {
        src: "/projects/hvac-tower-typical-floor.webp",
        w: 1969,
        h: 1661,
        card: "/projects/hvac-tower-typical-floor-card.webp"
      }
    ]
  },
  {
    slug: "office-air-distribution-and-ventilation",
    category: "hvac-design-and-coordination",
    title: "Office Air Distribution and Ventilation",
    industry: "Offices",
    location: "Workspaces and meeting rooms",
    description: "The two office wings combine open workspaces and enclosed meeting rooms. We calculated ventilation needs for each space and matched the outlets on the floor plan to schedules of diffuser sizes, quantities and airflow rates.",
    scope: {
      title: "Engineering scope",
      items: [
        "Heat load and ventilation calculations",
        "Air distribution plans for both wings",
        "Supply and return air outlet locations",
        "Meeting room airflow schedules",
        "Variable air volume unit schedules",
        "Ceiling sections and shop drawings"
      ]
    },
    caption: "Office floor plan showing air outlets in both wings",
    images: [
      {
        src: "/projects/hvac-office-air-distribution.webp",
        w: 2400,
        h: 1315,
        card: "/projects/hvac-office-air-distribution-card.webp"
      }
    ],
    seeAlso: {
      category: "hvac-design-and-coordination",
      slug: "shopping-centre-hvac-design",
      label: "Shopping centre HVAC"
    }
  },
  {
    slug: "terminal-firewater-system",
    category: "fire-protection-systems",
    title: "Terminal Firewater System",
    industry: "Storage terminals",
    location: "Pump house and fire mains",
    description: "We sized the terminal’s firewater lines and selected equipment. We checked the pipe routes against steelwork and reinforced concrete, then showed each change in elevation on the fabrication isometrics.",
    scope: {
      title: "Engineering scope",
      items: [
        "P&ID review and hydraulic calculations",
        "Firewater line sizing and equipment data sheets",
        "3D routing, clash checks and stress analysis",
        "Piping layouts and fabrication isometrics",
        "Reinforced concrete layout coordination",
        "Steel design and fabrication details"
      ]
    },
    caption: "Firewater pump house and discharge piping in 3D and elevation",
    images: [
      {
        src: "/projects/fire-terminal-model.webp",
        w: 1800,
        h: 1273
      },
      {
        src: "/projects/fire-terminal-elevation.webp",
        w: 1800,
        h: 732
      }
    ]
  },
  {
    slug: "tank-farm-hydrants-and-foam-monitors",
    category: "fire-protection-systems",
    title: "Tank Farm Hydrants and Foam Monitors",
    industry: "Tank farms",
    location: "Firewater distribution",
    description: "We helped coordinate buried mains with the hydrants and foam monitors above ground. The sections show where the pipes rise and how the firewater and foam lines reach the monitor platform beside the bund wall.",
    scope: {
      title: "Engineering scope",
      items: [
        "Fire main routing and underground services",
        "Wet barrel hydrant connection details",
        "Hose cabinet and protective bollard positions",
        "Firewater and foam supply connections",
        "Monitor platform and bund wall clearances",
        "Installation sections and connection details"
      ]
    },
    caption: "Hydrant connection and elevated foam monitor at the bund wall",
    images: [
      {
        src: "/projects/fire-foam-monitor.webp",
        w: 1800,
        h: 1142,
        card: "/projects/fire-foam-monitor-card.webp"
      },
      {
        src: "/projects/fire-wet-barrel-hydrant.webp",
        w: 1800,
        h: 1012,
        card: "/projects/fire-wet-barrel-hydrant-card.webp"
      }
    ]
  },
  {
    slug: "jetty-fire-pump-upgrade",
    category: "fire-protection-systems",
    title: "Jetty Fire Pump Upgrade",
    industry: "Marine terminals",
    location: "Existing pump house",
    description: "The terminal planned to reconfigure its existing jetty fire pumps. We mapped the proposed pump connections and traced the fire main from the jetty to the storage tanks, showing how the changes fit the existing network.",
    scope: {
      title: "Engineering scope",
      items: [
        "Existing pump house layout",
        "Proposed fire pump connections",
        "Fire main route from jetty to terminal",
        "Hydrant and monitor locations",
        "Firewater demand for the design fire scenario",
        "Site layout drawing for the proposed works"
      ]
    },
    caption: "Illustrative section through a jetty pump house and fire main",
    images: [
      {
        src: "/projects/fire-jetty-pump-house.webp",
        w: 1800,
        h: 1014
      }
    ],
    seeAlso: {
      category: "fire-protection-systems",
      slug: "terminal-firewater-system",
      label: "Terminal firewater system"
    }
  },
  {
    slug: "temporary-steel-tower",
    category: "3d-installation-animation",
    title: "Temporary Steel Tower",
    industry: "Structural steel",
    location: "Temporary works",
    description: "The upper frame had to rise around an existing shaft. We showed how the steel sections fit together at the base and how lifting the frame creates space for the next section.",
    scope: {
      title: "What the video shows",
      items: [
        "Jack positions around the shaft",
        "First frame section at the base",
        "Assembly of the cantilevered frame",
        "Clearance for the next section",
        "Successive stages of the tower lift"
      ]
    },
    caption: "Jacking sequence for the steel frame around the central shaft",
    images: [
      {
        src: "/projects/video/temporary-steel-tower-model.webp",
        w: 1200,
        h: 915,
        full: true
      }
    ],
    poster: "/projects/video/temporary-steel-tower.webp",
    video: "/projects/video/temporary-steel-tower.mp4",
    duration: "0:17"
  },
  {
    slug: "storage-tank-access-platform",
    category: "3d-installation-animation",
    title: "Storage Tank Access Platform",
    industry: "Water infrastructure",
    location: "Steel access",
    description: "How do the stairs and landings fit beside the tank? We followed the steelwork from trailer delivery to the completed platform, showing how three stair flights connect the levels.",
    scope: {
      title: "What the video shows",
      items: [
        "Delivery of prefabricated steelwork",
        "Support frames beside the tank",
        "Platform sections with handrails",
        "Columns and intermediate landings",
        "Three stair flights and final handrails"
      ]
    },
    caption: "Platform sections, stair flights and handrails beside the tank",
    images: [
      {
        src: "/projects/video/storage-tank-access-platform-model.webp",
        w: 1200,
        h: 915,
        full: true
      }
    ],
    poster: "/projects/video/storage-tank-access-platform.webp",
    video: "/projects/video/storage-tank-access-platform.mp4",
    duration: "0:26"
  },
  {
    slug: "mast-and-ring-assembly",
    category: "3d-installation-animation",
    title: "Mast and Ring Assembly",
    industry: "Structural steel",
    location: "Connection details",
    description: "We combined full views of the mast with close-ups of the connections. The sequence shows how the base ring fits together and where the vertical members connect to the upper frame.",
    scope: {
      title: "What the video shows",
      items: [
        "Base ring and mounting points",
        "Assembly of the upper radial frame",
        "Temporary access at each level",
        "Intermediate rings and supports",
        "Upper and lower pin connections"
      ]
    },
    caption: "Ring segments and pin connections around the mast",
    images: [
      {
        src: "/projects/video/mast-and-ring-assembly-model.webp",
        w: 1200,
        h: 915,
        full: true
      }
    ],
    poster: "/projects/video/mast-and-ring-assembly.webp",
    video: "/projects/video/mast-and-ring-assembly.mp4",
    duration: "0:46"
  },
  {
    slug: "silo-lifting-frame-design",
    category: "lifting-rigging-and-transportation",
    title: "Silo Lifting Frame Design",
    industry: "Bulk storage",
    location: "Indoor lifting",
    description: "The lifting frame had to fit between the silo and the roof beams. We calculated the load at each lifting point and checked the reinforced concrete (RCC) roof beams for the forces from the chain blocks.",
    scope: {
      title: "Engineering scope",
      items: [
        "Lifting frame and beam calculations",
        "RCC beam checks at lifting points",
        "Chain block and shackle positions",
        "Loads at the silo lifting lugs",
        "Headroom beneath the roof beams",
        "Assembly and installation drawings"
      ]
    },
    caption: "The full assembly shows the lifting frame between the silo and roof beams.",
    images: [
      {
        src: "/projects/lift-silo-frame.webp",
        w: 2200,
        h: 1535
      },
      {
        src: "/projects/lift-silo-elevation.webp",
        w: 1456,
        h: 927,
        card: "/projects/lift-silo-elevation-card.webp",
        caption: "Silo lifting elevation"
      },
      {
        src: "/projects/lift-silo-end-view.webp",
        w: 1128,
        h: 1894,
        card: "/projects/lift-silo-end-view-card.webp",
        caption: "Silo end view"
      }
    ]
  },
  {
    slug: "a-frame-design",
    category: "lifting-rigging-and-transportation",
    title: "A-Frame Design",
    industry: "Lifting A-frame",
    description: "The A-frame had to carry both a vertical load and a swinging load. We detailed the central lifting lug, tubular crossbar and braced supports to show how the load reaches the base beams.",
    scope: {
      title: "Engineering scope",
      items: [
        "Vertical and pendulum load cases",
        "Central lifting lug and sleeve",
        "Crossbar and end supports",
        "Tubular bracing and uprights",
        "Base beams and connection plates",
        "Steel sections and plate thicknesses"
      ]
    },
    caption: "The central lug hangs beneath the crossbar between the two supports.",
    images: [
      {
        src: "/projects/lift-a-frame.webp",
        w: 1554,
        h: 1094,
        card: "/projects/lift-a-frame-card.webp"
      }
    ]
  },
  {
    slug: "skid-lifting-arrangement",
    category: "lifting-rigging-and-transportation",
    title: "Skid Lifting Arrangement",
    industry: "Skid handling",
    description: "The lifting points sat below a dense run of pipework. We plotted the sling paths in side and end views so the installation team could check clearances around the vessels, pipework and control panel.",
    scope: {
      title: "Engineering scope",
      items: [
        "Skid lifting points and centre of gravity",
        "Spreader beam and end lug details",
        "Upper and lower sling specifications",
        "Sling angles in side and end views",
        "Shackle sizes at the beam and skid",
        "Clearance around vessels and pipework"
      ]
    },
    caption: "Side and end views show the sling paths around the equipment.",
    images: [
      {
        src: "/projects/lift-skid-elevation.webp",
        w: 2176,
        h: 2379,
        card: "/projects/lift-skid-elevation-card.webp"
      },
      {
        src: "/projects/lift-skid-end-view.webp",
        w: 1951,
        h: 2418,
        card: "/projects/lift-skid-end-view-card.webp"
      },
      {
        src: "/projects/lift-skid-spreader-beam.webp",
        w: 2200,
        h: 448,
        card: "/projects/lift-skid-spreader-beam-card.webp",
        caption: "Skid spreader beam"
      }
    ]
  },
  {
    slug: "heavy-lift-plan-for-a-firewater-tank",
    category: "lifting-rigging-and-transportation",
    title: "Heavy Lift Plan for a Firewater Tank",
    industry: "Firewater storage",
    location: "Tank installation",
    description: "The tank had to turn upright while its base stayed clear of the ground. Our lift plan showed how the main and tailing cranes would share the load and where each crane would stand.",
    scope: {
      title: "Engineering scope",
      items: [
        "Main and tailing crane positions",
        "Working radii and boom lengths",
        "Crane capacity and load checks",
        "Spreader beam and rigging layout",
        "Ground pressure beneath the outriggers",
        "Ground clearance during rotation"
      ]
    },
    drawings: {
      link: "View the lifting plan, crane elevation and rigging detail.",
      note: "Drawing extracts are for illustration only."
    },
    caption: "The main and tailing cranes support opposite ends of the horizontal tank.",
    images: [
      {
        src: "/projects/lift-tank-elevation.webp",
        w: 1800,
        h: 1214,
        card: "/projects/lift-tank-elevation-card.webp"
      },
      {
        src: "/projects/lift-tank-plan.webp",
        w: 1965,
        h: 1974,
        card: "/projects/lift-tank-plan-card.webp",
        caption: "The plan shows where the cranes stand relative to the delivery vehicle and the tank foundations."
      },
      {
        src: "/projects/lift-tank-rigging.webp",
        w: 1269,
        h: 1131,
        card: "/projects/lift-tank-rigging-card.webp",
        caption: "The main crane connects to the tank through a spreader beam. The tailing crane supports the opposite end."
      }
    ]
  },
  {
    slug: "spreader-beam-arrangements",
    category: "lifting-rigging-and-transportation",
    title: "Spreader Beam Arrangements",
    industry: "Lifting equipment",
    location: "Connection design",
    description: "The distance between lifting points varies from one load to another. We gave the fabricator separate drawings for a steel H-section and a tubular beam. Each drawing sets out the lug positions, hole spacing and welds.",
    scope: {
      title: "Engineering scope",
      items: [
        "Beam sections and overall dimensions",
        "Upper lifting lug positions",
        "Spacing of lower sling connections",
        "Headroom above and below the beam",
        "Lug profiles and hole diameters",
        "Weld details and material schedules"
      ]
    },
    caption: "The preliminary 2,950 mm tubular beam has two lower holes at each end.",
    images: [
      {
        src: "/projects/lift-h-section-beam.webp",
        w: 1062,
        h: 456,
        card: "/projects/lift-h-section-beam-card.webp",
        caption: "The 5-tonne H-section beam offers several attachment positions."
      },
      {
        src: "/projects/lift-tubular-beam.webp",
        w: 806,
        h: 596,
        card: "/projects/lift-tubular-beam-card.webp"
      },
      {
        src: "/projects/lift-tubular-beam-elevations.webp",
        w: 1658,
        h: 638,
        card: "/projects/lift-tubular-beam-elevations-card.webp"
      },
      {
        src: "/projects/lift-h-section-details.webp",
        w: 592,
        h: 1518,
        card: "/projects/lift-h-section-details-card.webp",
        caption: "Steel beam connection details"
      }
    ]
  }
];

/** Just what the category menu needs, so the browser does not load it all. */
export const categoryMenu = categories.map((c) => ({
  slug: c.slug, title: c.title,
}));
