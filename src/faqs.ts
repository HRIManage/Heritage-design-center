// Frequently asked questions, shown on the Contact page and published as FAQPage
// structured data (see app/contact/layout.tsx). Answers are written to stand on
// their own, so search engines and AI assistants can quote any one of them.
export type FaqGroup = "Visiting the Showroom" | "Design & Process" | "Products & Brands" | "Pricing, Trade & Service Area";

export const FAQ_GROUPS: FaqGroup[] = ["Visiting the Showroom", "Design & Process", "Products & Brands", "Pricing, Trade & Service Area"];

export const faqs: { q: string; a: string; group: FaqGroup }[] = [
  // Visiting the showroom
  {
    group: "Visiting the Showroom",
    q: "Where is Heritage Design Center located?",
    a: "Heritage Design Center is a kitchen and bath design showroom at 8695 Martin Way E, Suite 101, Lacey, WA 98516, serving Lacey, Olympia and all of Western Washington.",
  },
  {
    group: "Visiting the Showroom",
    q: "What are the showroom hours?",
    a: "The Heritage Design Center showroom in Lacey is open Monday to Friday, 9:00 AM to 5:30 PM. Saturdays are by appointment only, and the showroom is closed on Sunday.",
  },
  {
    group: "Visiting the Showroom",
    q: "Do I need an appointment to visit the showroom?",
    a: "Walk-ins are welcome Monday to Friday during showroom hours. To sit down with a designer, or to visit on a Saturday, book a free consultation online or call (360) 557-3441 so a designer is ready for you.",
  },
  {
    group: "Visiting the Showroom",
    q: "What can I see in the Heritage showroom?",
    a: "The showroom has full kitchen displays from Lectus, Showplace and KCD cabinetry, a cabinet door wall, a countertop sample library, tile and flooring walls, shower and tub displays, bath vanities, and a hardware wall in every finish, so you can see and touch materials before you choose.",
  },
  {
    group: "Visiting the Showroom",
    q: "Is the design consultation free?",
    a: "Yes. Your first consultation at Heritage Design Center is free. It usually takes 30 to 60 minutes and covers your space, your style, your budget and your timeline.",
  },
  {
    group: "Visiting the Showroom",
    q: "What should I bring to my first consultation?",
    a: "Bring rough room measurements, photos of the space, and any inspiration images you like. If you have plans from an architect or builder, bring those too. If you don't have any of this yet, that's fine: we can start from a conversation.",
  },

  // Design & process
  {
    group: "Design & Process",
    q: "How does the Heritage design process work?",
    a: "There are four steps: a free consultation, a guided visit to the showroom to choose materials, a full design package from our team, and coordinated delivery of every material to your job site. One team handles design and supply from start to finish.",
  },
  {
    group: "Design & Process",
    q: "Do I need a contractor before my first visit?",
    a: "No. Many of our clients visit Heritage before they have hired a contractor. We handle the design and full material specification first, then you bring that package to your builder. We can also connect you with trusted local contractors who are familiar with our process.",
  },
  {
    group: "Design & Process",
    q: "How long does a kitchen or bath project take?",
    a: "Most projects move from the first consultation to material delivery in 8 to 12 weeks. Cabinetry typically carries a 4 to 6 week lead time after order confirmation. Countertops and tile are usually 1 to 3 weeks depending on in-stock availability. We give you specific lead times during the design phase.",
  },
  {
    group: "Design & Process",
    q: "What is included in the design package?",
    a: "Every Heritage project gets a builder-ready package: a dimensioned floor plan and layout, wall elevation drawings for every cabinet run, a material specification sheet listing every product by SKU, finish and quantity, a 3D layout visualization, an in-showroom sample board, and a delivery schedule tied to your contractor's timeline.",
  },
  {
    group: "Design & Process",
    q: "Do you produce 3D renderings of the finished space?",
    a: "Yes. As part of the design deliverables we produce 3D layout visualizations so you can see the space before anything is ordered. Changes on screen cost nothing. Changes after delivery cost significantly more.",
  },
  {
    group: "Design & Process",
    q: "Do you design bathrooms as well as kitchens?",
    a: "Yes. Heritage designs full bathrooms the same way as kitchens: shower layout, tile, vanity, plumbing fixtures and every finish, delivered as one complete, ready-to-install specification for your contractor.",
  },
  {
    group: "Design & Process",
    q: "What if I am already working with my own interior designer?",
    a: "We work alongside other designers regularly. If your designer has a concept or a material board, we can source and supply those materials, or we can provide detailed drawings and specifications that complement their work. We are flexible and happy to play whatever role is most useful.",
  },
  {
    group: "Design & Process",
    q: "How does delivery work?",
    a: "We coordinate delivery directly with your contractor to the job site. We manage all logistics and build the delivery schedule around your project timeline, so the right materials arrive in the right sequence without staging delays.",
  },

  // Products & brands
  {
    group: "Products & Brands",
    q: "What cabinet brands does Heritage Design Center carry?",
    a: "Heritage carries four cabinet lines at different price points and lead times: KCD Cabinetry (stock to semi-custom), Lectus Cabinetry (semi-custom with fast lead times), Merit Cabinetry (custom and fully custom) and Showplace Cabinetry (premium custom).",
  },
  {
    group: "Products & Brands",
    q: "What countertop materials and brands do you offer?",
    a: "We offer quartz, marble, quartzite, granite and butcher block from MSI Surfaces, Cambria, Caesarstone, Vicostone and Jaaron Wood Countertops. Samples are in the showroom so you can see each material in real light.",
  },
  {
    group: "Products & Brands",
    q: "Do you sell tile and flooring?",
    a: "Yes. Heritage supplies backsplash, floor, wall and shower tile from MSI Surfaces, from small mosaics to large-format porcelain slab, and luxury vinyl and wood-look flooring including Everlife and Wayne Parc Reserve. Key collections are on display in the showroom.",
  },
  {
    group: "Products & Brands",
    q: "What cabinet hardware brands do you carry?",
    a: "We carry the full Top Knobs catalog and Jeffrey Alexander decorative hardware: thousands of pulls, knobs and bar pulls in finishes like brushed gold, matte black, polished chrome, satin nickel and unlacquered brass, shown side by side on our hardware wall.",
  },
  {
    group: "Products & Brands",
    q: "Can I purchase materials without going through the design process?",
    a: "Yes. If you already have a designer or a complete spec sheet, we can supply any of the materials we carry. Just bring your measurements, SKUs or material list and we will quote and order from there.",
  },

  // Pricing, trade & service area
  {
    group: "Pricing, Trade & Service Area",
    q: "What areas does Heritage Design Center serve?",
    a: "Heritage serves homeowners, builders and designers across Western Washington, from Olympia and Lacey to Tacoma and Seattle, with materials delivered directly to the job site.",
  },
  {
    group: "Pricing, Trade & Service Area",
    q: "Do you work with builders, contractors and interior designers?",
    a: "Yes. Our trade partner program is for builders, remodeling contractors, custom home builders and interior designers. Partners get trade pricing, reliable lead times and a dedicated rep. You bring the client, we handle design and supply, and you keep the project and the billing.",
  },
  {
    group: "Pricing, Trade & Service Area",
    q: "How do I become a Heritage trade partner?",
    a: "Visit the Trade page on our website or call (360) 557-3441. We'll set up a time to walk you through the showroom, explain trade pricing, and introduce you to your dedicated rep.",
  },
  {
    group: "Pricing, Trade & Service Area",
    q: "How much does a kitchen remodel cost?",
    a: "Cost depends on the size of the space, the cabinet line, and the countertop and tile you choose. Because Heritage carries cabinetry from stock to fully custom, we can design to a range of budgets. Bring your budget to the free consultation and we'll show you options that fit it.",
  },
  {
    group: "Pricing, Trade & Service Area",
    q: "How do I contact Heritage Design Center?",
    a: "Call (360) 557-3441, email showroom@heritagedesignctr.com, book a free consultation online, or visit the showroom at 8695 Martin Way E, Suite 101, Lacey, WA 98516.",
  },
];
