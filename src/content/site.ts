// Brand and contact details shown across the site. Edit values here only.
export const site = {
  name: "Sweet Tallinn",
  location: "Tallinn, Estonia",
  instagramHandle: "sweetallinn",
  instagramUrl: "https://www.instagram.com/sweetallinn/",
  // International format, digits only (e.g. "3725551234"). null hides the link until it is provided.
  whatsappNumber: null as string | null,
  // null hides the link until it is provided.
  email: null as string | null,
};

export const whatsappUrl = site.whatsappNumber ? `https://wa.me/${site.whatsappNumber}` : null;
export const emailUrl = site.email ? `mailto:${site.email}` : null;
