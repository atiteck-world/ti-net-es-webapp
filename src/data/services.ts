export type IconName =
  | "zap"
  | "shield"
  | "snowflake"
  | "droplets"
  | "brick"
  | "hammer"
  | "paint"
  | "wrench"
  | "plug"
  | "clipboard";

export type Service = {
  slug: string;
  name: string;
  summary: string;
  includes: string[];
  problems: string[];
};

export type Category = {
  slug: string;
  name: string;
  short: string;
  description: string;
  icon: IconName;
  services: Service[];
};

export const categories: Category[] = [
  {
    slug: "electrical",
    name: "Electrical",
    short: "Wiring, lighting, machines, generators and solar.",
    description:
      "Safe, neat and code-compliant electrical work for homes, shops, offices and factories, from a single socket to a full rewire or solar system.",
    icon: "zap",
    services: [
      {
        slug: "house-wiring",
        name: "House Wiring & Rewiring",
        summary: "Complete wiring for new buildings and full or partial rewiring of older properties.",
        includes: [
          "Wiring layout and load planning",
          "Conduit, cabling and termination",
          "Distribution board and breaker installation",
          "Earthing and final testing",
        ],
        problems: ["New building needs wiring", "Old, burnt or exposed cables", "Frequent tripping", "Adding new rooms or extensions"],
      },
      {
        slug: "machine-installation",
        name: "Machine Installation",
        summary: "Installation and connection of industrial and commercial machines.",
        includes: [
          "Power supply assessment",
          "Three-phase and single-phase connections",
          "Motor starters, isolators and protection",
          "Commissioning and test run",
        ],
        problems: ["New equipment for a workshop or factory", "Relocating machines", "Machines tripping or overheating"],
      },
      {
        slug: "lighting-and-fittings",
        name: "Lighting, Sockets & Switches",
        summary: "Installing, replacing and repairing lights, sockets, switches and ceiling fans.",
        includes: [
          "Indoor and outdoor lighting",
          "Security and flood lights",
          "Sockets, switches and ceiling fans",
          "Upgrades to energy-saving LED",
        ],
        problems: ["Lights flickering or not working", "Need more sockets", "Dark compound at night"],
      },
      {
        slug: "fault-finding-inspection",
        name: "Fault Finding & Electrical Inspection",
        summary: "Tracing electrical faults and inspecting installations for safety.",
        includes: [
          "Fault diagnosis and repair",
          "Insulation and earth testing",
          "Safety inspection report",
          "Pre-purchase or pre-rental checks",
        ],
        problems: ["Power keeps going off in part of the house", "Shocks from appliances", "Burning smell from sockets"],
      },
      {
        slug: "generator-installation",
        name: "Generator Installation & Changeover",
        summary: "Connecting standby generators with manual or automatic changeover.",
        includes: [
          "Generator sizing advice",
          "Manual or automatic changeover switch (ATS)",
          "Safe cabling and earthing",
          "Generator servicing referrals",
        ],
        problems: ["Frequent power outages", "Unsafe generator connections", "Need automatic switching"],
      },
      {
        slug: "solar-systems",
        name: "Solar PV, Inverters & Batteries",
        summary: "Design and installation of solar and backup power systems.",
        includes: [
          "Energy needs assessment",
          "Solar panel mounting and wiring",
          "Inverter and battery installation",
          "Maintenance and system checks",
        ],
        problems: ["High electricity bills", "Power outages", "Want a backup for essentials"],
      },
    ],
  },
  {
    slug: "security-systems",
    name: "Security Systems",
    short: "CCTV, electric fences, alarms and gate automation.",
    description:
      "Protect your home or business with professionally installed security systems you can monitor from your phone.",
    icon: "shield",
    services: [
      {
        slug: "cctv-installation",
        name: "CCTV Camera Installation",
        summary: "Indoor and outdoor CCTV with recording and remote viewing on your phone.",
        includes: [
          "Site survey and camera placement",
          "Camera, DVR/NVR and storage setup",
          "Mobile app remote viewing",
          "Repairs and upgrades to existing systems",
        ],
        problems: ["No visibility of your property", "Old cameras not recording", "Want to view cameras remotely"],
      },
      {
        slug: "electric-fence",
        name: "Electric Fence Installation",
        summary: "Wall-top and free-standing electric fencing with energisers and alarms.",
        includes: [
          "Perimeter measurement and design",
          "Brackets, wires and insulators",
          "Energiser, siren and backup battery",
          "Repairs and maintenance",
        ],
        problems: ["Intruders climbing walls", "Existing fence not working", "Fence alarm keeps triggering"],
      },
      {
        slug: "alarms-intercoms",
        name: "Alarms, Intercoms & Video Doorbells",
        summary: "Intruder alarms, door intercoms and smart video doorbells.",
        includes: ["Motion sensors and sirens", "Audio and video intercoms", "Smart doorbells with phone alerts", "Panic buttons"],
        problems: ["Need to see who is at the gate", "Want instant intrusion alerts"],
      },
      {
        slug: "gate-automation",
        name: "Automatic Gates & Access Control",
        summary: "Sliding and swing gate motors, remote controls and access systems.",
        includes: ["Gate motor installation", "Remotes and keypads", "Card and biometric access control", "Motor repair and servicing"],
        problems: ["Heavy gate to open manually", "Gate motor not responding", "Control who enters the premises"],
      },
    ],
  },
  {
    slug: "cooling-heating",
    name: "Cooling & Heating",
    short: "AC installation and servicing, water heaters, refrigeration.",
    description:
      "Stay comfortable in every season. We install, service and repair air conditioners, water heaters, fridges and ventilation.",
    icon: "snowflake",
    services: [
      {
        slug: "ac-installation",
        name: "AC Installation",
        summary: "Installation of split, window and standing air conditioners.",
        includes: [
          "Room sizing and unit advice",
          "Bracket mounting and piping",
          "Electrical connection and drainage",
          "Gas check and test run",
        ],
        problems: ["New AC to install", "Relocating an AC unit", "Choosing the right AC size"],
      },
      {
        slug: "ac-repair-maintenance",
        name: "AC Repairs & Maintenance",
        summary: "Servicing, gas refilling and repairs for all AC brands.",
        includes: ["Filter and coil cleaning", "Gas top-up and leak repair", "Compressor and PCB diagnostics", "Water leakage fixes"],
        problems: ["AC not cooling", "Water dripping indoors", "Noisy or smelly AC", "AC not turning on"],
      },
      {
        slug: "heating-systems",
        name: "Heating Systems",
        summary: "Installation and repair of space and water heating systems.",
        includes: ["Heater installation", "Thermostat setup", "Fault repairs", "Safety checks"],
        problems: ["Heater not working", "Uneven heating", "New installation"],
      },
      {
        slug: "water-heaters",
        name: "Water Heaters",
        summary: "Electric, instant and solar water heater installation and repair.",
        includes: ["Instant and storage heaters", "Solar water heaters", "Element and thermostat replacement", "Plumbing connections"],
        problems: ["No hot water", "Heater tripping power", "Leaking heater"],
      },
      {
        slug: "refrigeration",
        name: "Fridge, Freezer & Cold Room Repair",
        summary: "Repair of domestic and commercial refrigeration.",
        includes: ["Gas refilling", "Compressor and thermostat repair", "Door seal replacement", "Cold room servicing"],
        problems: ["Fridge not cooling", "Freezer icing up", "Unusual noise"],
      },
      {
        slug: "ventilation",
        name: "Ventilation & Extractor Fans",
        summary: "Kitchen, bathroom and commercial ventilation.",
        includes: ["Extractor fan installation", "Kitchen hood connection", "Duct work", "Repairs"],
        problems: ["Hot, stuffy rooms", "Kitchen smoke and smells", "Damp bathroom"],
      },
    ],
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    short: "Pipes, leaks, fittings, tanks, pumps and boreholes.",
    description:
      "From a dripping tap to a full water system, our plumbers keep water flowing where it should and nowhere it shouldn't.",
    icon: "droplets",
    services: [
      {
        slug: "pipe-installation-repair",
        name: "Pipe Installation & Leak Repair",
        summary: "New pipework and fast repair of leaks and bursts.",
        includes: ["PPR, PVC and GI pipework", "Leak detection", "Burst pipe repair", "Pressure testing"],
        problems: ["Leaking pipes", "Low water pressure", "New building plumbing"],
      },
      {
        slug: "drain-unblocking",
        name: "Drain Unblocking & Sewage",
        summary: "Clearing blocked drains, toilets and sinks; septic connections.",
        includes: ["Sink, toilet and shower drains", "Manhole and soakaway clearing", "Septic tank connections", "Bad odour fixes"],
        problems: ["Blocked toilet or sink", "Water backing up", "Bad smells"],
      },
      {
        slug: "bathroom-kitchen-fittings",
        name: "Bathroom & Kitchen Fittings",
        summary: "Installing WCs, basins, showers, sinks and taps.",
        includes: ["WC and cistern installation", "Basins, sinks and taps", "Showers and mixers", "Bathroom upgrades"],
        problems: ["Running toilet", "Dripping taps", "Bathroom renovation"],
      },
      {
        slug: "tanks-pumps",
        name: "Water Tanks, Pumps & Pressure Systems",
        summary: "Polytanks, surface pumps and pressure booster systems.",
        includes: ["Tank stands and installation", "Pump installation and repair", "Pressure booster setup", "Float switches"],
        problems: ["No water upstairs", "Pump running non-stop", "Tank overflowing"],
      },
      {
        slug: "borehole-water-treatment",
        name: "Borehole & Water Treatment Hookups",
        summary: "Connecting boreholes and installing filtration systems.",
        includes: ["Submersible pump connection", "Filtration and treatment units", "Storage connections", "Maintenance"],
        problems: ["Borehole water is dirty or salty", "Pump not delivering water"],
      },
    ],
  },
  {
    slug: "masonry-building",
    name: "Masonry & Building",
    short: "Blockwork, plastering, tiling, concrete and roofing.",
    description:
      "Solid building work by experienced masons, tilers and roofers, from small repairs to complete structures.",
    icon: "brick",
    services: [
      {
        slug: "blockwork-plastering",
        name: "Blockwork, Plastering & Rendering",
        summary: "Walls, extensions, plastering and screeding.",
        includes: ["Block laying", "Plastering and rendering", "Floor screeding", "Crack repairs"],
        problems: ["Building an extension", "Cracked walls", "Rough walls before painting"],
      },
      {
        slug: "tiling",
        name: "Tiling (Floor & Wall)",
        summary: "Neat, level tiling for floors, walls, kitchens and bathrooms.",
        includes: ["Floor and wall tiling", "Porcelain, ceramic and granite", "Skirting and grouting", "Tile repair and replacement"],
        problems: ["Cracked or hollow tiles", "New floor finish", "Bathroom renovation"],
      },
      {
        slug: "concrete-paving",
        name: "Concrete Works, Paving & Fence Walls",
        summary: "Driveways, paving blocks, slabs and compound walls.",
        includes: ["Paving block laying", "Concrete slabs and columns", "Compound and fence walls", "Drainage gutters"],
        problems: ["Muddy compound", "Need a fence wall", "Water pooling in the yard"],
      },
      {
        slug: "roofing",
        name: "Roofing Installation & Leak Repair",
        summary: "New roofs, re-roofing and fixing leaks.",
        includes: ["Aluminium and long-span roofing", "Roofing sheets and trusses", "Leak detection and sealing", "Gutters and downpipes"],
        problems: ["Roof leaking when it rains", "Rusted roofing sheets", "New roof"],
      },
    ],
  },
  {
    slug: "woodwork-carpentry",
    name: "Woodwork & Carpentry",
    short: "Doors, cabinets, wardrobes and custom furniture.",
    description:
      "Skilled carpenters and joiners crafting and repairing doors, kitchens, wardrobes and furniture to last.",
    icon: "hammer",
    services: [
      {
        slug: "doors-windows-frames",
        name: "Doors, Windows & Frames",
        summary: "Making, fitting and repairing doors, windows and frames.",
        includes: ["Panel and flush doors", "Frames and architraves", "Locks and hinges", "Repairs and re-hanging"],
        problems: ["Door not closing properly", "Broken lock", "New doors needed"],
      },
      {
        slug: "kitchen-cabinets-wardrobes",
        name: "Kitchen Cabinets & Wardrobes",
        summary: "Custom-built kitchen cabinets, wardrobes and storage.",
        includes: ["Design and measurement", "Cabinet and wardrobe building", "Installation", "Handles, hinges and finishes"],
        problems: ["Need more storage", "Old, broken cabinets", "Kitchen makeover"],
      },
      {
        slug: "custom-furniture",
        name: "Custom Furniture & Repairs",
        summary: "Beds, tables, shelves and furniture repairs.",
        includes: ["Furniture made to measure", "Office furniture", "Repair and refinishing", "Shelving and TV stands"],
        problems: ["Broken furniture", "Need furniture to fit a space"],
      },
    ],
  },
  {
    slug: "interior-finishing",
    name: "Interior Finishing",
    short: "Painting, POP and gypsum ceilings, cladding and décor.",
    description:
      "Transform your space with professional interior work: painting, ceilings, wall finishes and complete interior makeovers.",
    icon: "paint",
    services: [
      {
        slug: "interior-works",
        name: "Interior Works & Makeovers",
        summary: "Coordinated interior renovation handled by one team.",
        includes: ["Space planning", "Multi-trade coordination", "Finishing and fit-out", "Handover clean-up"],
        problems: ["Renovating a home or office", "Preparing a property for rent or sale"],
      },
      {
        slug: "painting-decorating",
        name: "Painting & Decorating",
        summary: "Interior and exterior painting with clean, even finishes.",
        includes: ["Surface preparation and filling", "Interior and exterior painting", "Texture and special finishes", "Anti-damp treatment"],
        problems: ["Faded or peeling paint", "Moving into a new place", "Damp patches"],
      },
      {
        slug: "pop-gypsum-ceilings",
        name: "POP & Gypsum Ceilings",
        summary: "Modern ceilings with designs and integrated lighting.",
        includes: ["POP and gypsum board ceilings", "Ceiling designs and cornices", "Recessed lighting provisions", "Ceiling repairs"],
        problems: ["Sagging or stained ceiling", "Want a modern ceiling design"],
      },
      {
        slug: "wall-finishes",
        name: "Wall Cladding, Wallpaper & Décor",
        summary: "Feature walls, cladding panels and wallpaper.",
        includes: ["Wallpaper installation", "WPC and PVC wall panels", "Stone and wood cladding", "Feature walls"],
        problems: ["Plain walls", "Damaged wallpaper"],
      },
    ],
  },
  {
    slug: "metal-glass",
    name: "Metal & Glass",
    short: "Welding, gates, burglar-proofing, aluminium and glass.",
    description:
      "Strong, good-looking metal and glass work from experienced welders and fabricators.",
    icon: "wrench",
    services: [
      {
        slug: "welding-fabrication",
        name: "Welding & Metal Fabrication",
        summary: "Gates, burglar-proofing, railings and steel structures.",
        includes: ["Gates and doors", "Burglar-proofing", "Staircase and balcony railings", "Steel structures and repairs"],
        problems: ["Need a new gate", "Securing windows", "Broken or rusted metalwork"],
      },
      {
        slug: "aluminium-glass",
        name: "Aluminium & Glass Works",
        summary: "Sliding windows, glass doors, partitions and shower screens.",
        includes: ["Sliding and casement windows", "Glass doors and partitions", "Shower screens", "Mirror installation"],
        problems: ["Broken window glass", "Office partitions", "Modern window upgrades"],
      },
    ],
  },
  {
    slug: "appliances-smart-home",
    name: "Appliances & Smart Home",
    short: "Appliance repair, Wi-Fi, networking and smart devices.",
    description:
      "Keep your appliances running and your home or office connected.",
    icon: "plug",
    services: [
      {
        slug: "appliance-repair",
        name: "Home Appliance Repair",
        summary: "Repair of washing machines, cookers, microwaves and more.",
        includes: ["Washing machines", "Electric and gas cookers", "Microwaves and ovens", "TV wall mounting"],
        problems: ["Washing machine not spinning", "Cooker not heating", "Appliance tripping power"],
      },
      {
        slug: "smart-home-networking",
        name: "Smart Home & Networking",
        summary: "Wi-Fi coverage, network cabling and smart devices.",
        includes: ["Wi-Fi setup and range extension", "Structured network cabling", "Smart switches and plugs", "Small office networks"],
        problems: ["Weak Wi-Fi in parts of the house", "Office needs networking", "Want smart controls"],
      },
    ],
  },
  {
    slug: "service-plans",
    name: "Service Plans & Inspections",
    short: "AC servicing plans, maintenance contracts, inspections.",
    description:
      "Prevent breakdowns and protect your property with scheduled maintenance from one trusted provider.",
    icon: "clipboard",
    services: [
      {
        slug: "ac-servicing-plan",
        name: "Annual AC Servicing Plan",
        summary: "Scheduled AC servicing so your units run efficiently all year.",
        includes: ["Scheduled service visits", "Cleaning and gas checks", "Priority repair response", "Service record for every unit"],
        problems: ["ACs breaking down in peak heat", "High power bills from dirty units"],
      },
      {
        slug: "property-maintenance",
        name: "Property Maintenance Contracts",
        summary: "One contract covering all trades for landlords, estates and offices.",
        includes: ["Planned preventive maintenance", "Reactive repairs across all trades", "Single point of contact", "Monthly job reports"],
        problems: ["Managing many artisans is stressful", "Tenants' repairs take too long"],
      },
      {
        slug: "site-inspection",
        name: "Site Inspection & House Check",
        summary: "A full condition check before you buy, rent or renovate.",
        includes: ["Electrical and plumbing check", "Roof and structure check", "Written findings", "Repair cost guidance"],
        problems: ["Buying or renting a property", "Planning a renovation"],
      },
    ],
  },
];

export const allServices = categories.flatMap((c) =>
  c.services.map((s) => ({ ...s, category: c })),
);

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getService(categorySlug: string, serviceSlug: string) {
  return getCategory(categorySlug)?.services.find((s) => s.slug === serviceSlug);
}
