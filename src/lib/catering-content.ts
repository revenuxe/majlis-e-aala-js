export type CateringOccasion = "nikah" | "walima" | "aqiqah" | "corporate";

export const cateringGuides = {
  nikah: {
    name: "Nikah",
    path: "/nikah",
    title: "A wedding menu with room for family favourites.",
    summary: "Traditional menus and practical planning for your Nikah feast.",
    intro:
      "Begin with the meal your family wants to share. A Nikah menu works best when the ceremony schedule, guests and venue are considered together. Compare the package menu before adding more dishes, and tell our team which parts of the celebration matter most to you.",
    cards: [
      [
        "Build around the main meal",
        "If biryani is the centre of the feast, choose starters, sides and desserts that complement it. Review the actual dishes in each package rather than comparing menu length alone.",
      ],
      [
        "Plan for your whole guest list",
        "Share the approximate number of adults and children, vegetarian requirements and any ingredient concerns. Ask the team what arrangements can be confirmed for your gathering.",
      ],
      [
        "Match service to the ceremony",
        "Let us know when the ceremony is expected to finish and when guests should eat. Venue access, buffet space and the family contact for the day belong in the catering brief.",
      ],
    ],
    quote:
      "For your Nikah quote, share the date, venue area, expected guests and chosen package. Mention family-table arrangements or menu requests before accepting the final proposal.",
  },
  walima: {
    name: "Walima",
    path: "/walima",
    title: "A reception spread that feels generous, not complicated.",
    summary: "Reception menus, serving plans and guest-focused guidance.",
    intro:
      "Your Walima can have its own character without repeating every dish from the Nikah. Start with your reception time and guest count, then choose a package with a balanced main meal. Discuss extra dishes and serving arrangements with the team before finalising the menu.",
    cards: [
      [
        "Give the menu its own identity",
        "Keep a family favourite and introduce variety through a different starter, main or dessert. A few thoughtful choices are easier to compare than a long list of similar dishes.",
      ],
      [
        "Consider the arrival window",
        "Reception guests may arrive at different times. Share the expected serving window so the team can discuss buffet flow, replenishment and the service scope for your venue.",
      ],
      [
        "Check the complete package",
        "Look beyond the headline price. Review the included guest range, menu sections and listed services, then confirm which venue or service requirements need a separate quote.",
      ],
    ],
    quote:
      "Send your Walima date, venue area, estimated guests and reception timing. If the same guests will attend your Nikah, tell us which dishes you would like to vary.",
  },
  aqiqah: {
    name: "Aqiqah",
    path: "/aqiqah",
    title: "A thoughtful meal for a special family gathering.",
    summary: "Thoughtful family menus for intimate and larger gatherings.",
    intro:
      "An Aqiqah gathering can be a close family meal or a larger invitation. Begin with the number of people you will host and where they will eat. Our catering conversation focuses on the menu and service; discuss any specific preparation or religious arrangements directly with the team before confirmation.",
    cards: [
      [
        "Choose the right size of spread",
        "A focused main meal, suitable sides and a dessert can make a complete family menu. Share your preferences rather than assuming every gathering needs a wedding-sized selection.",
      ],
      [
        "Think about the setting",
        "For a home or smaller venue, explain the space available for serving and where food can be received. For a hall, include access times and any venue catering rules.",
      ],
      [
        "Make requirements clear early",
        "Tell us about children, milder food preferences and ingredient concerns. Confirm dishes, quantities and service arrangements in writing so the family knows what to expect.",
      ],
    ],
    quote:
      "Share your Aqiqah date, location, guest count and the kind of meal you have in mind. Our team will confirm available menu and service options for your gathering.",
  },
  corporate: {
    name: "Corporate events",
    path: "/corporate-events",
    title: "Food that fits the agenda, as well as the guest list.",
    summary: "Office meals and service that fits your event schedule.",
    intro:
      "Corporate catering starts with a clear event brief. A team lunch, meeting meal and evening celebration can require different timings and serving formats. Tell us the schedule, headcount and office or venue restrictions so the catering proposal fits the day.",
    cards: [
      [
        "Start with the serving window",
        "Share when the meal must be ready and how much time guests have to eat. Discuss the serving format and available space before deciding on extra menu items.",
      ],
      [
        "Plan for different preferences",
        "Ask attendees about dietary requirements early and include them in your brief. Confirm the proposed dishes, labelling and any specific ingredient concerns with the team.",
      ],
      [
        "Include office logistics",
        "Mention loading access, security clearance, lift availability and the on-site coordinator. Ask which setup, staffing and equipment are included in the written quotation.",
      ],
    ],
    quote:
      "Send the event date, office area, headcount, meal time and preferred format. Include any purchase-order, invoicing or access requirements for the team to review.",
  },
} as const;
