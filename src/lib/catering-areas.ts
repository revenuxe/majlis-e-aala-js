export type CateringArea = {
  name: string;
  slug: string;
  headline: string;
  intro: string;
  planning: string;
  menu: string;
  checklist: readonly [string, string][];
  nearby: readonly string[];
};

export const cateringAreas: readonly CateringArea[] = [
  {
    name: "HBR Layout",
    slug: "hbr-layout",
    headline: "A clear plan for a gathering close to home.",
    intro:
      "Plan Halal catering in HBR Layout for a Nikah meal, Walima, Aqiqah or company gathering. Majlis E Aala is based at 575, 8th Main Road, HBR Layout 5th Block. Begin with a package menu and an expected guest count, then discuss your event with the team.",
    planning:
      "For an HBR Layout enquiry, include the block, main road, full venue address and meal time. A home lunch, an apartment function and a hall reception can need different serving arrangements even with the same guest count. Tell us which spaces are available for receiving food, setting up and serving guests.",
    menu: "For a family celebration, compare the biryani or main course, starters, accompaniments and desserts together. Mention dishes your family wants to retain before requesting extras. Each current package has its own included guest range; the team will confirm changes and the final quote for your HBR Layout event.",
    checklist: [
      [
        "Block & main road",
        "Include the exact HBR Layout block and a venue pin so the team can review the event location.",
      ],
      [
        "Home or hall?",
        "Share whether the meal is at home, in a community space or at a separate venue, with any access restrictions.",
      ],
      [
        "Serving arrangements",
        "Let us know whether guests eat together or in groups, and which setup and staff you need quoted.",
      ],
    ],
    nearby: ["hrbr-layout", "nagavara", "rt-nagar"],
  },
  {
    name: "HRBR Layout",
    slug: "hrbr-layout",
    headline: "Your guest list. Your menu. The details brought together.",
    intro:
      "Explore catering for HRBR Layout celebrations with a menu you can review before enquiring. From wedding-related meals to family lunches, start with your occasion and compare the named dishes, included guest ranges and services in our current catalogue.",
    planning:
      "Include the layout, block, road and venue pin in your HRBR Layout brief. Please use the full event address rather than a broad locality name, especially when the booking contact and venue contact are different people. Share the time food should be ready and the person who can approve setup arrangements on the day.",
    menu: "If you are hosting more than one meal, tell us which guests will attend both. A different starter or dessert can bring variety without changing the entire spread. Discuss vegetarian guests and specific ingredient concerns directly with the team so available arrangements can be confirmed in your quotation.",
    checklist: [
      [
        "Complete venue details",
        "Add the block, road and map pin to distinguish the event address from nearby layouts.",
      ],
      [
        "One event contact",
        "Nominate someone who knows the venue access rules and can confirm the serving window.",
      ],
      [
        "Menu across functions",
        "Share the other meals you are planning so the team can discuss variety and suitable quantities.",
      ],
    ],
    nearby: ["hbr-layout", "nagavara", "hebbal"],
  },
  {
    name: "Nagavara",
    slug: "nagavara",
    headline: "Food for the occasion, planned around your venue.",
    intro:
      "Looking for Halal catering in Nagavara? Compare Majlis E Aala packages for a family function, wedding meal or work gathering. Review the actual menu sections and use your guest count to see a starting estimate before sending a booking request.",
    planning:
      "Your Nagavara venue brief should include the exact entrance, receiving contact and time the meal needs to be served. If guests will be seated in separate groups or arrive over a longer window, explain that early. It helps the team discuss service scope instead of treating the event as a single food delivery.",
    menu: "Choose a main meal that suits the event timing, then consider starters, sides and a dessert. For a shorter lunch, a focused menu may be easier to serve than several similar dishes. Package inclusions, any additional service requirements and the final quantity are confirmed with the catering team.",
    checklist: [
      [
        "Entrance & receiving contact",
        "Tell us where food and equipment should be received and who can coordinate at the venue.",
      ],
      [
        "Guest arrival pattern",
        "Explain whether everyone eats together or whether guests are expected across several serving rounds.",
      ],
      [
        "Written scope",
        "Confirm menu quantities, setup, service and any separately quoted requirements before booking.",
      ],
    ],
    nearby: ["hbr-layout", "hebbal", "rt-nagar"],
  },
  {
    name: "Frazer Town",
    slug: "frazer-town",
    headline: "A family feast with the familiar flavours you want.",
    intro:
      "Plan Muslim wedding and family-event catering in Frazer Town with a package-first approach. Whether you are arranging a Nikah meal, Walima reception or Aqiqah gathering, you can compare menu sections and guest-based estimates before speaking with our team.",
    planning:
      "For a Frazer Town event, explain the sequence of the day: ceremony, greetings, photography and the intended meal time. Ask who will tell the catering team if the schedule changes. If some relatives need seated service or guests arrive in stages, include that in the enquiry rather than leaving it to the event day.",
    menu: "Biryani can anchor the menu, with starters and sides chosen to complement it. Share the family favourites you want included and whether the same guests are attending another function. We can discuss the suitable starting package and confirm any changes as part of the final proposal.",
    checklist: [
      [
        "Ceremony & meal schedule",
        "Provide the serving window and who can communicate a change if the ceremony runs later.",
      ],
      [
        "Family requirements",
        "Mention seated guests, children and any dietary concerns that affect the menu or service.",
      ],
      [
        "Venue access",
        "Share the address, entry instructions and space available for buffet setup or food receiving.",
      ],
    ],
    nearby: ["shivajinagar", "rt-nagar", "indiranagar"],
  },
  {
    name: "Shivajinagar",
    slug: "shivajinagar",
    headline: "A considered menu for the celebration you are hosting.",
    intro:
      "Explore Halal catering in Shivajinagar for wedding functions, family meals and private celebrations. Our package catalogue shows dishes and included guest ranges so your enquiry starts with a clear menu instead of an unspecified per-person promise.",
    planning:
      "When planning a Shivajinagar gathering, give us the full venue address and details of food receiving, loading access and serving space. For a smaller venue, explain where the buffet could be placed and whether equipment can be brought in before guests arrive. The team can review these requirements with your chosen menu.",
    menu: "A generous spread does not need multiple dishes that serve the same purpose. Compare the main meal, accompaniments and dessert first, then discuss extras that add a useful choice for your guests. Tell the team about any family-table arrangements and confirm their scope separately if needed.",
    checklist: [
      [
        "Receiving space",
        "Identify a clear place for food to be received and the person responsible for checking it.",
      ],
      [
        "Setup before guests arrive",
        "Share the earliest access time and any restrictions on equipment or outside catering.",
      ],
      [
        "A complete menu",
        "Review named dishes and included services together rather than comparing only the headline price.",
      ],
    ],
    nearby: ["frazer-town", "rt-nagar", "jayanagar"],
  },
  {
    name: "Indiranagar",
    slug: "indiranagar",
    headline: "A menu that fits your gathering and its rhythm.",
    intro:
      "Arrange catering in Indiranagar for a family celebration, reception or company event with Majlis E Aala. Start with the date, guest count and meal format, then use our current packages to compare the menu and an estimated amount.",
    planning:
      "For an Indiranagar event, explain whether you are hosting a seated meal, a buffet or a gathering with guests arriving at different times. Share venue access, setup space and the planned serving window. Confirm what the event requires before assuming all equipment or service staff are included.",
    menu: "For an evening gathering, discuss how starters, the main meal and dessert should be timed. Include vegetarian guests in the brief so they can have a considered meal rather than relying on sides. Ask the team to confirm suitable options and ingredient requirements for the package you choose.",
    checklist: [
      [
        "Meal format",
        "Tell us how guests will eat and whether the food service needs to follow an event schedule.",
      ],
      [
        "Dietary brief",
        "Collect vegetarian and ingredient requirements early and discuss them with the catering team.",
      ],
      [
        "Venue service scope",
        "Review tableware, setup space and staffing against the actual package inclusions.",
      ],
    ],
    nearby: ["koramangala", "frazer-town", "whitefield"],
  },
  {
    name: "Koramangala",
    slug: "koramangala",
    headline: "From a team lunch to a celebration with friends.",
    intro:
      "Find a starting menu for catering in Koramangala, from a company meal to a wedding-related gathering. Majlis E Aala lets you review packages, set a guest count and send your event details for a confirmed quotation.",
    planning:
      "For an office event in Koramangala, start with the agenda and the time available for lunch or dinner. For a private celebration, tell us the expected arrival window and serving format. Include the venue floor, lift or loading instructions and the coordinator who will receive the catering team.",
    menu: "A time-limited lunch benefits from a clear serving plan. Compare the complete meal in each package and discuss whether the proposed menu suits the available break. If your gathering is more relaxed, tell the team about any starters or refreshments you want considered in the quotation.",
    checklist: [
      ["Agenda & meal time", "Share a practical food-ready time and the length of the meal break."],
      [
        "Office or private venue",
        "Include access permissions, the floor and any loading or lift instructions.",
      ],
      [
        "Approval process",
        "For company events, mention invoicing or purchase-order needs for the team to review.",
      ],
    ],
    nearby: ["hsr-layout", "indiranagar", "electronic-city"],
  },
  {
    name: "HSR Layout",
    slug: "hsr-layout",
    headline: "Make the meal an easy part of your event plan.",
    intro:
      "Plan catering in HSR Layout for a home function, apartment gathering or work celebration. Begin with an approximate guest count and explore our package menus, then discuss the venue, serving arrangements and final quote with the team.",
    planning:
      "Include the sector, full address and entry instructions for your HSR Layout venue. If you are hosting in an apartment or shared community space, ask about outside-catering access, permitted setup times and where food may be served. Share these details before confirming the catering arrangements.",
    menu: "For a home celebration, start with the main meal and a manageable selection of sides and desserts. For a community gathering, explain how many guests may eat at once. The chosen package gives a starting point; the final menu, portions and service requirements are agreed with the team.",
    checklist: [
      [
        "Sector & entry instructions",
        "Send the complete event address, entrance and the contact who can arrange access.",
      ],
      [
        "Community-space permissions",
        "Check food-service and setup rules with the building or venue coordinator.",
      ],
      [
        "Serving in groups",
        "Tell us whether guests will eat together or whether the meal needs to be served in rounds.",
      ],
    ],
    nearby: ["koramangala", "electronic-city", "indiranagar"],
  },
  {
    name: "Whitefield",
    slug: "whitefield",
    headline: "A clear event brief, from the gate to the guest table.",
    intro:
      "Explore catering packages for Whitefield events with menus you can review in advance. From a family celebration to an office gathering, share the date, guest count and venue details so our team can confirm availability and a suitable catering proposal.",
    planning:
      "Use the full venue address and a map pin for a Whitefield enquiry, not just the locality name. If the location has a visitor gate, loading area or a separate event entrance, include the relevant instructions. Ask the venue about the earliest setup access and agree on a realistic food-ready time with the catering team.",
    menu: "Your menu should match the length and format of the event. A meeting lunch and a family reception may use different service windows even at the same headcount. Compare package inclusions and explain whether refreshments, setup equipment or staffing need to be reviewed as part of the quote.",
    checklist: [
      [
        "Precise venue pin",
        "Identify the correct entrance, receiving point and coordinator for the event.",
      ],
      [
        "Setup & food-ready times",
        "Share when the team can access the space and when guests are expected to eat.",
      ],
      [
        "Complete cost review",
        "Ask the team to confirm venue-related logistics and any additional charges in the quotation.",
      ],
    ],
    nearby: ["indiranagar", "hsr-layout", "koramangala"],
  },
  {
    name: "Hebbal",
    slug: "hebbal",
    headline: "Wedding meals and work gatherings, planned with care.",
    intro:
      "Discuss catering in Hebbal for a family function, reception or corporate event. Review the current Majlis E Aala packages and see how the estimated amount changes with your guest count before sending a request.",
    planning:
      "For a Hebbal event, include the venue entrance, serving floor and available setup space in the brief. A reception hall, company venue and home function need different practical arrangements. Tell us who is coordinating at the venue and which access or security rules the team should review.",
    menu: "If your event has several guest groups, explain the expected meal timings for each. Discuss a menu that can be served within those windows and confirm quantities across the complete meal. Package serving ranges are a useful reference, while the team confirms the final menu and any service changes.",
    checklist: [
      [
        "Venue type & serving floor",
        "Identify where guests will eat and how food or equipment can reach that space.",
      ],
      [
        "Event coordinator",
        "Share a contact who can help with access and approve the agreed setup.",
      ],
      [
        "Guest groups",
        "Mention separate serving rounds or schedules before the final quantity is confirmed.",
      ],
    ],
    nearby: ["nagavara", "yelahanka", "rt-nagar"],
  },
  {
    name: "Jayanagar",
    slug: "jayanagar",
    headline: "A family menu with a place for every guest.",
    intro:
      "Plan catering in Jayanagar with a clear view of the menu and guest count. Whether you are hosting a wedding meal or a family celebration, our package listings help you begin a conversation about the dishes and service your event needs.",
    planning:
      "For a Jayanagar home or hall gathering, share the full address, floor and receiving arrangements. Let us know whether there is a designated buffet space or whether seated guests need a different serving plan. Discuss venue permissions and the available setup window before accepting the proposal.",
    menu: "Give vegetarian guests and guests with ingredient concerns a clear place in the menu conversation. Compare proposed dishes rather than assuming one package covers every requirement. A balanced main meal, suitable sides and a dessert provide a useful starting point for discussion with the catering team.",
    checklist: [
      [
        "A complete dietary brief",
        "Tell the team about vegetarian guests and specific ingredient concerns before finalising dishes.",
      ],
      [
        "Buffet or seated guests",
        "Explain how your venue is arranged and whether any guests need seated service.",
      ],
      [
        "Home or hall access",
        "Include floor access, receiving contact and any rules for outside catering.",
      ],
    ],
    nearby: ["banashankari", "koramangala", "hsr-layout"],
  },
  {
    name: "Banashankari",
    slug: "banashankari",
    headline: "Thoughtful portions and a menu for your celebration.",
    intro:
      "Explore catering for Banashankari family meals, Aqiqah gatherings and wedding functions. Choose a starting package, enter an approximate guest count and share your event details for our team to review.",
    planning:
      "A Banashankari enquiry should include the full venue address, stage or locality details, meal time and serving arrangements. If the gathering is at home, tell us where food can be received and whether service is planned indoors, in a common area or at a separate venue. We confirm the practical scope with your quote.",
    menu: "Begin with the number of people you expect to eat and any family favourites you want considered. A focused package may suit a smaller meal, while a larger invitation may need a different quantity or serving plan. Confirm the complete menu and service requirements rather than estimating only the main dish.",
    checklist: [
      ["Exact address", "Include the locality or stage details and a venue pin with your enquiry."],
      [
        "Guest attendance",
        "Use expected attendance as a starting point and tell us if separate meal groups are planned.",
      ],
      [
        "Food receiving & service",
        "Confirm available space and the serving requirements you want included in the quotation.",
      ],
    ],
    nearby: ["jayanagar", "hsr-layout", "koramangala"],
  },
  {
    name: "Electronic City",
    slug: "electronic-city",
    headline: "Catering that starts with the event agenda.",
    intro:
      "Arrange a catering enquiry for Electronic City office events, team meals and private celebrations. Compare current package menus, adjust the headcount and let our team review your date, location and serving needs.",
    planning:
      "For a company event in Electronic City, share the office or venue name, entry instructions and food-ready time. Mention visitor registration, vehicle access and any purchase-order requirements in advance. The person approving the meal and the person coordinating at the site should have the same agreed event brief.",
    menu: "A working lunch needs a menu and serving format that fit the break. For an evening gathering, there may be more time for starters and a main meal. Tell the team about vegetarian options, ingredient concerns and the number of people who will eat at once so the proposal can be reviewed properly.",
    checklist: [
      [
        "Office entry requirements",
        "Share visitor approval and vehicle or loading instructions with the event coordinator.",
      ],
      [
        "Meal break & headcount",
        "Provide the serving window and whether all attendees eat together.",
      ],
      [
        "Company approvals",
        "Mention invoicing details or purchase-order requirements for the team to confirm.",
      ],
    ],
    nearby: ["hsr-layout", "koramangala", "banashankari"],
  },
  {
    name: "Yelahanka",
    slug: "yelahanka",
    headline: "A considered feast for the gathering you have in mind.",
    intro:
      "Plan catering in Yelahanka for a reception, home celebration or company gathering. Use our package menus to explore a starting spread and see an estimate for your expected guests before contacting the team.",
    planning:
      "Share the complete Yelahanka venue address and map pin, along with access and setup times. If your guest count is still changing, explain the current estimate and ask when the final count needs to be agreed. A hall function and a home gathering can require different equipment and service arrangements.",
    menu: "For a longer celebration, consider how the meal fits into the event schedule rather than adding more dishes by default. Review the main meal, accompaniments and dessert as a complete package. Ask which service requirements and venue logistics affect the final quotation.",
    checklist: [
      [
        "Venue pin & access",
        "Provide the exact event location and when food or equipment can be received.",
      ],
      [
        "Guest-count changes",
        "Discuss the final-count deadline and how a revised attendance estimate affects the quote.",
      ],
      [
        "Service scope",
        "Check the included setup and staffing against the requirements of your venue.",
      ],
    ],
    nearby: ["hebbal", "nagavara", "hbr-layout"],
  },
  {
    name: "RT Nagar",
    slug: "rt-nagar",
    headline: "A familiar family meal, with the planning made clearer.",
    intro:
      "Explore Halal catering in RT Nagar for Nikah, Walima, Aqiqah and family gatherings. Compare package menus and included guest ranges, then share your venue and serving requirements for a confirmed proposal.",
    planning:
      "For an RT Nagar home function, tell us where food should be received, which floor guests will use and who is coordinating the meal. For a larger venue, include access and buffet-space details. Ask the team to review setup and service requirements before assuming they are included with the food.",
    menu: "Family preferences are a useful starting point: the main dish everyone expects, suitable sides and a dessert. Mention children, vegetarian guests and any ingredient concerns in your brief. The team will discuss available options and confirm the final menu, quantities and price for your event.",
    checklist: [
      [
        "Home-function layout",
        "Explain the receiving point, serving floor and space available for the meal.",
      ],
      [
        "Family menu preferences",
        "List the dishes and ingredient concerns you want the catering team to review.",
      ],
      [
        "A single coordinator",
        "Share a contact who can confirm the meal timing and agreed arrangements on the day.",
      ],
    ],
    nearby: ["hbr-layout", "hebbal", "frazer-town"],
  },
  {
    name: "Kalyan Nagar",
    slug: "kalyan-nagar",
    headline: "A gathering that feels personal, with a menu to match.",
    intro:
      "Plan Halal catering in Kalyan Nagar for a family celebration, wedding meal or office gathering. Review current Majlis E Aala menus, choose your guest count and share the event details so our team can prepare a clear proposal.",
    planning:
      "For your Kalyan Nagar event, tell us whether the meal is at home, in a shared community space or at a hired venue. Include the complete address, serving floor and access instructions. If the gathering moves between a ceremony and a meal, explain the sequence so the team can review setup and serving times together.",
    menu: "Begin with the main dish your guests will look forward to, then compare starters, accompaniments and desserts across the available packages. For a mixed guest list, discuss vegetarian requirements and ingredient concerns early. Confirm the complete menu, quantities and included service scope before agreeing to the final quotation.",
    checklist: [
      [
        "The setting for your meal",
        "Share whether guests will eat at home, in a common area or at a separate venue, along with the available serving space.",
      ],
      [
        "The order of the day",
        "Explain when guests arrive, when the meal should be ready and who can approve a timing change.",
      ],
      [
        "A menu for everyone",
        "Collect family preferences, vegetarian requirements and ingredient concerns before the dishes are finalised.",
      ],
    ],
    nearby: ["hrbr-layout", "hbr-layout", "nagavara"],
  },
];

export const areaPath = (area: Pick<CateringArea, "slug">) => `/catering-in/${area.slug}`;
export const findCateringArea = (slug: string) => cateringAreas.find((area) => area.slug === slug);

export function areaFAQs(area: CateringArea): [string, string][] {
  return [
    [
      `How do I request catering in ${area.name}?`,
      `Choose a package, add your date and expected guests, then send a booking request. For a ${area.name} event, include the full venue address and serving time. Our team confirms availability, the menu and the final quotation before the booking is agreed.`,
    ],
    [`What details should I share about my ${area.name} venue?`, area.planning],
    [
      `How much does catering in ${area.name} cost?`,
      `Your estimate depends on the chosen package and guest count. Review its included serving range, dishes and listed services. Our team confirms any venue-related requirements, additional charges and the final quote for your ${area.name} event.`,
    ],
    [
      `Where is Majlis E Aala based?`,
      `Our business address is 575, 8th Main Rd, HBR Layout 5th Block, HRBR Layout, Nagavara, Bengaluru, Karnataka 560043. Share your ${area.name} venue details so our team can confirm the event arrangements.`,
    ],
  ];
}
