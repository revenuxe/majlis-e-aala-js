export const business = {
  name: "Majlis E Aala",
  phone: "+919886285028",
  phoneDisplay: "+91 98862 85028",
  email: "majliseaala@gmail.com",
  streetAddress: "575, 8th Main Rd, HBR Layout 5th Block, HRBR Layout, Nagavara",
  city: "Bengaluru",
  region: "Karnataka",
  postalCode: "560043",
  country: "IN",
  address:
    "575, 8th Main Rd, HBR Layout 5th Block, HRBR Layout, Nagavara, Bengaluru, Karnataka 560043",
  socialProfiles: [
    "https://www.facebook.com/people/Majlis-E-Aala/61594133069424/",
    "https://www.instagram.com/majliseaala/",
  ],
} as const;

export const businessMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${business.name}, ${business.address}`)}`;
