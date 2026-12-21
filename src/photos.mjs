// Placeholder photography: Unsplash License (free commercial use, hotlinking allowed).
// Replace with the client's real photos before launch. Credits are kept here and in README.md.
// url: base image URL (size params are added by the build). w/h: intrinsic aspect for layout (prevents CLS).
const U = "https://images.unsplash.com/";
const PORTRAIT = { w: 1200, h: 1500 };
const LANDSCAPE = { w: 1600, h: 1067 };

const ingrid = {
  url: U + "photo-1573497019940-1c28c88b4f3e", ...PORTRAIT, pos: "50% 30%",
  alt: "Ingrid Halvorsen, Enrolled Agent",
  credit: "Christina @ wocintechchat.com, https://unsplash.com/photos/SJvDxw0azqw",
};

export const PHOTOS = {
  ingrid,
  // Same person as the headshot, reading through a client file: used where Ingrid's expertise is the point.
  ingridReading: {
    url: U + "photo-1573497490850-f4178bb9e133", ...PORTRAIT, pos: "50% 35%",
    alt: "Ingrid Halvorsen reading through a client's file",
    credit: "Christina @ wocintechchat.com, https://unsplash.com/@wocintechchat",
  },
  // Hands working through a Form 1040: the tax preparation service.
  taxForms: {
    url: U + "photo-1772588627342-5ec373e236d8", ...LANDSCAPE,
    alt: "Working through a Form 1040 with a calculator at hand",
    credit: "Kelly Sikkema, https://unsplash.com/photos/8XrYtOYQDRU",
  },
  // Two cafe owners in front of their counter: the small employers payroll serves.
  // A small team in staff shirts: used for the payroll service.
  staff: {
    url: U + "photo-1641122669951-3e2aff778d3b", ...LANDSCAPE, pos: "65% 50%",
    alt: "Employees in staff shirts at a small business",
    credit: "Joao Viegas, https://unsplash.com/photos/IYLL5obdJhY",
  },
  // Someone reading a letter that just arrived: used for IRS tax resolution.
  irsLetter: {
    url: U + "photo-1758522487431-59d9a990dd5f", ...LANDSCAPE,
    alt: "A woman reading a letter at her kitchen table",
    credit: "Vitaly Gariev, https://unsplash.com/photos/JQvD_NvgPCA",
  },
  cafeOwners: {
    url: U + "photo-1753351052617-62818ffc9173", ...LANDSCAPE, pos: "50% 30%",
    alt: "Two cafe owners standing in front of their counter",
    credit: "Vitaly Gariev, https://unsplash.com/photos/dU3KJqyYlO0",
  },
  // An advisor walking a client through her numbers: used for the "why choose us" section.
  advising: {
    url: U + "photo-1551836022-4c4c79ecde51", ...LANDSCAPE,
    alt: "Walking a business owner through her monthly reports on a tablet",
    credit: "Amy Hirschi, https://unsplash.com/photos/K0c8ko3e6AA",
  },
  marcus: {
    url: U + "photo-1771898343647-bd979ad8cca5", ...PORTRAIT, crop: "crop=faces,top",
    alt: "Marcus Delgado, Senior Bookkeeper",
    credit: "Diego Suarez, https://unsplash.com/photos/smiling-man-in-white-shirt-with-arms-crossed-VkdH0Eemwqs",
  },
  priya: {
    url: U + "photo-1768221677463-191fc4e15690", ...PORTRAIT, crop: "crop=faces,top", pos: "50% 0%",
    alt: "Priya Raman, Payroll and Client Services Manager",
    credit: "IMANA, https://unsplash.com/photos/a-young-woman-with-dark-wavy-hair-smiles-brightly-smiling-HVbaH3p9B8k",
  },
  team: {
    url: U + "photo-1758518727613-00192aed759b", ...LANDSCAPE,
    alt: "The Halvorsen team reviewing a client's documents at the conference table",
    credit: "Vitaly Gariev, https://unsplash.com/photos/three-professionals-discussing-documents-at-a-table-Qzw2nMdXMMQ",
  },
  team2: {
    url: U + "photo-1758518727613-00192aed759b", ...LANDSCAPE, crop: "crop=entropy",
    alt: "Priya and the team going over a payroll schedule",
    credit: "Vitaly Gariev, https://unsplash.com/photos/three-professionals-discussing-documents-at-a-table-Qzw2nMdXMMQ",
  },
  office: {
    url: U + "photo-1542089363-bba089ffaa25", ...LANDSCAPE,
    alt: "Bright conference room in the Fort Collins office",
    credit: "S O C I A L . C U T, https://unsplash.com/photos/rectangular-brown-wooden-table-with-chairs-EwQhB7yNGOU",
  },
  jobsite: {
    url: U + "photo-1581092446327-9b52bd1570c2", ...LANDSCAPE,
    alt: "Reviewing plans with a contractor client in a site office",
    credit: "ThisisEngineering, https://unsplash.com/photos/df7erzy97sg",
  },
  desk: {
    url: U + "photo-1554224155-1696413565d3", ...LANDSCAPE,
    alt: "Receipts and tax forms sorted on a desk for monthly bookkeeping",
    credit: "Kelly Sikkema, https://unsplash.com/photos/stack-of-papers-flat-lay-photography-tQQ4BwN_UFs",
  },
  mountains: {
    url: U + "photo-1658419654761-a5dc9905ba00", ...LANDSCAPE,
    alt: "View west from Horsetooth Mountain toward the Front Range",
    credit: "Kristian Ranstrom, https://unsplash.com/photos/a-landscape-with-hills-and-mountains-in-the-background-ES0ZyjH9ons",
  },
  horsetooth: {
    url: U + "photo-1673817949631-7bea734cfd91", ...LANDSCAPE,
    alt: "Horsetooth Rock above Fort Collins on a clear day",
    credit: "Ivan Evans, https://unsplash.com/photos/a-large-mountain-with-trees-on-the-side-of-it-_b9ysdT7zvo",
  },
};
