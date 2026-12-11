// Business details used across the site. Edit here once and every page updates.
export const SITE = {
  name: "Mikems Hair",
  phoneDisplay: "0813 507 9396",
  phoneTel: "+2348135079396",
  whatsapp: "2348135079396",
  facebook: "https://www.facebook.com/Mikemshair",
  facebookHandle: "Mikemshair",
  address: "Maris Junction, 273 Ikenegbu Layout, Owerri 460112, Imo State, Nigeria",
  plusCode: "G22R+PP Owerri",
  closing: "7:00 PM",
};

export const GENERAL_MSG =
  "Hello Mikems Hair, I am interested in your hair extensions. Please can you share your available collections and prices?";

export const waLink = (message = GENERAL_MSG) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
