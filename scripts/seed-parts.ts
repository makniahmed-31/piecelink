import mongoose from "mongoose";
import { config } from "dotenv";

config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI!;

const PartSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    type: String,
    category: String,
    condition: String,
    year: Number,
    carBrand: String,
    carModel: String,
    askingPrice: Number,
    minimumPrice: Number,
    images: [String],
    contact: { name: String, phone: String, email: String, address: String },
    status: { type: String, default: "active" },
  },
  { timestamps: true },
);

const Part = mongoose.models.Part || mongoose.model("Part", PartSchema);

const PARTS = [
  {
    title: "Alternator",
    description:
      "Original alternator in good working condition. Removed from a BMW F30 2015. Fully tested and guaranteed.",
    type: "electrical",
    category: "Electrical",
    condition: "used",
    year: 2015,
    carBrand: "BMW",
    carModel: "Série 3",
    askingPrice: 18000,
    minimumPrice: 14000,
    images: [
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600",
    ],
    contact: {
      name: "Karim Benali",
      phone: "+213551234567",
      email: "karim@example.com",
      address: "Alger Centre, Alger",
    },
  },
  {
    title: "Headlight Right",
    description:
      "Brand new headlight assembly for Mercedes C-Class. Original OEM part, never installed.",
    type: "electrical",
    category: "Lighting",
    condition: "new",
    year: 2019,
    carBrand: "Mercedes-Benz",
    carModel: "Classe C",
    askingPrice: 32000,
    minimumPrice: 27000,
    images: [
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600",
    ],
    contact: {
      name: "Salim Djebbar",
      phone: "+213661234567",
      email: "salim@example.com",
      address: "Oran, Algérie",
    },
  },
  {
    title: "Starter Motor",
    description:
      "Used starter motor in perfect working condition. Removed during engine overhaul. Tested.",
    type: "electrical",
    category: "Electrical",
    condition: "used",
    year: 2018,
    carBrand: "Toyota",
    carModel: "Corolla",
    askingPrice: 9500,
    minimumPrice: 7500,
    images: [
      "https://images.unsplash.com/photo-1486006396193-471034e3e404?w=600",
    ],
    contact: {
      name: "Youcef Hadj",
      phone: "+213771234567",
      email: "youcef@example.com",
      address: "Constantine, Algérie",
    },
  },
  {
    title: "AC Compressor",
    description:
      "Refurbished AC compressor for Honda Civic. Comes with 3 month warranty.",
    type: "mechanical",
    category: "AC",
    condition: "refurbished",
    year: 2019,
    carBrand: "Honda",
    carModel: "Civic",
    askingPrice: 22000,
    minimumPrice: 18000,
    images: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600",
    ],
    contact: {
      name: "Mohamed Amrani",
      phone: "+213551111222",
      email: "amrani@example.com",
      address: "Sétif, Algérie",
    },
  },
  {
    title: "Brake Caliper Front",
    description:
      "Front brake caliper set for Toyota Camry. Original parts, lightly used, in excellent condition.",
    type: "mechanical",
    category: "Brakes",
    condition: "used",
    year: 2017,
    carBrand: "Toyota",
    carModel: "Camry",
    askingPrice: 11000,
    minimumPrice: 8500,
    images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600"],
    contact: {
      name: "Fares Boudissa",
      phone: "+213661555333",
      email: "fares@example.com",
      address: "Annaba, Algérie",
    },
  },
  {
    title: "Air Filter Box",
    description:
      "Complete air filter housing for Audi A4. Good condition, fits 2016-2020 models.",
    type: "mechanical",
    category: "Engine",
    condition: "used",
    year: 2018,
    carBrand: "Audi",
    carModel: "A4",
    askingPrice: 6500,
    minimumPrice: 5000,
    images: [
      "https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?w=600",
    ],
    contact: {
      name: "Rachid Meziani",
      phone: "+213551888444",
      email: "rachid@example.com",
      address: "Blida, Algérie",
    },
  },
  {
    title: "Door Mirror Left",
    description:
      "Left side door mirror for Ford Focus with heating and folding function. Tested working.",
    type: "electrical",
    category: "Body",
    condition: "used",
    year: 2018,
    carBrand: "Ford",
    carModel: "Focus",
    askingPrice: 7500,
    minimumPrice: 6000,
    images: [
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600",
    ],
    contact: {
      name: "Anis Khelif",
      phone: "+213771222555",
      email: "anis@example.com",
      address: "Tlemcen, Algérie",
    },
  },
  {
    title: "Radiator",
    description:
      "New aftermarket radiator for Renault Clio IV. High quality aluminium core, direct fit.",
    type: "mechanical",
    category: "Cooling",
    condition: "new",
    year: 2016,
    carBrand: "Renault",
    carModel: "Clio",
    askingPrice: 14000,
    minimumPrice: 11500,
    images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600"],
    contact: {
      name: "Omar Ziani",
      phone: "+213661777888",
      email: "omar@example.com",
      address: "Bejaia, Algérie",
    },
  },
  {
    title: "Transmission Gearbox",
    description:
      "Manual 6-speed gearbox for Volkswagen Golf VII. Low mileage, pulled from accident car. Good condition.",
    type: "mechanical",
    category: "Transmission",
    condition: "used",
    year: 2017,
    carBrand: "Volkswagen",
    carModel: "Golf",
    askingPrice: 85000,
    minimumPrice: 70000,
    images: [
      "https://images.unsplash.com/photo-1486006396193-471034e3e404?w=600",
    ],
    contact: {
      name: "Nassim Boukhari",
      phone: "+213551333666",
      email: "nassim@example.com",
      address: "Alger, Algérie",
    },
  },
  {
    title: "Fuel Injector Set",
    description:
      "Set of 4 fuel injectors for Peugeot 308. Cleaned and calibrated. Ready to install.",
    type: "mechanical",
    category: "Fuel System",
    condition: "refurbished",
    year: 2015,
    carBrand: "Peugeot",
    carModel: "308",
    askingPrice: 19000,
    minimumPrice: 15000,
    images: [
      "https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?w=600",
    ],
    contact: {
      name: "Bilal Cherif",
      phone: "+213771444777",
      email: "bilal@example.com",
      address: "Tiaret, Algérie",
    },
  },
  {
    title: "Suspension Strut Front Right",
    description:
      "Front right suspension strut for Hyundai Tucson. Original part, good condition.",
    type: "mechanical",
    category: "Suspension",
    condition: "used",
    year: 2020,
    carBrand: "Hyundai",
    carModel: "Tucson",
    askingPrice: 13500,
    minimumPrice: 11000,
    images: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600",
    ],
    contact: {
      name: "Sofiane Belhadj",
      phone: "+213661999000",
      email: "sofiane@example.com",
      address: "Djelfa, Algérie",
    },
  },
  {
    title: "Power Steering Pump",
    description:
      "Hydraulic power steering pump for Citroen C4 Picasso. Tested, no leaks.",
    type: "mechanical",
    category: "Steering",
    condition: "used",
    year: 2014,
    carBrand: "Citroen",
    carModel: "Picasso",
    askingPrice: 16000,
    minimumPrice: 13000,
    images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600"],
    contact: {
      name: "Hamza Touati",
      phone: "+213551000111",
      email: "hamza@example.com",
      address: "Mascara, Algérie",
    },
  },
  {
    title: "Engine ECU",
    description:
      "Original engine control unit for Kia Sportage 2.0. Plug and play. VIN can be adapted.",
    type: "electrical",
    category: "Electrical",
    condition: "used",
    year: 2019,
    carBrand: "Kia",
    carModel: "Sportage",
    askingPrice: 28000,
    minimumPrice: 23000,
    images: [
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600",
    ],
    contact: {
      name: "Adel Gueddim",
      phone: "+213661222333",
      email: "adel@example.com",
      address: "Sidi Bel Abbès, Algérie",
    },
  },
  {
    title: "Exhaust Manifold",
    description:
      "Steel exhaust manifold for Mercedes Classe E. No cracks, gasket included.",
    type: "mechanical",
    category: "Exhaust",
    condition: "used",
    year: 2016,
    carBrand: "Mercedes-Benz",
    carModel: "Classe E",
    askingPrice: 21000,
    minimumPrice: 17000,
    images: [
      "https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?w=600",
    ],
    contact: {
      name: "Larbi Sahraoui",
      phone: "+213771555888",
      email: "larbi@example.com",
      address: "Ouargla, Algérie",
    },
  },
  {
    title: "Tail Light Assembly Left",
    description:
      "Left tail light complete assembly for Dacia Duster. No cracks or yellowing.",
    type: "electrical",
    category: "Lighting",
    condition: "used",
    year: 2021,
    carBrand: "Dacia",
    carModel: "Duster",
    askingPrice: 8500,
    minimumPrice: 7000,
    images: [
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600",
    ],
    contact: {
      name: "Walid Benkaci",
      phone: "+213551444555",
      email: "walid@example.com",
      address: "Biskra, Algérie",
    },
  },
  {
    title: "Timing Belt Kit",
    description:
      "Complete timing belt kit for Seat Leon 1.6 TDI. Gates brand. New old stock.",
    type: "mechanical",
    category: "Engine",
    condition: "new",
    year: 2017,
    carBrand: "Seat",
    carModel: "Leon",
    askingPrice: 12000,
    minimumPrice: 9500,
    images: [
      "https://images.unsplash.com/photo-1486006396193-471034e3e404?w=600",
    ],
    contact: {
      name: "Nabil Bensaid",
      phone: "+213661333444",
      email: "nabil@example.com",
      address: "Mostaganem, Algérie",
    },
  },
  {
    title: "Window Regulator Rear Left",
    description:
      "Electric window regulator with motor for Opel Astra J. Tested, works perfectly.",
    type: "electrical",
    category: "Electrical",
    condition: "used",
    year: 2013,
    carBrand: "Opel",
    carModel: "Astra",
    askingPrice: 5500,
    minimumPrice: 4000,
    images: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600",
    ],
    contact: {
      name: "Djamel Fergani",
      phone: "+213771666999",
      email: "djamel@example.com",
      address: "Jijel, Algérie",
    },
  },
  {
    title: "Clutch Kit",
    description:
      "Complete clutch kit (disc + pressure plate + bearing) for Skoda Octavia 1.9 TDI. LUK brand.",
    type: "mechanical",
    category: "Transmission",
    condition: "new",
    year: 2015,
    carBrand: "Skoda",
    carModel: "Octavia",
    askingPrice: 24000,
    minimumPrice: 20000,
    images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600"],
    contact: {
      name: "Tarek Belouizdad",
      phone: "+213551777888",
      email: "tarek@example.com",
      address: "Khenchela, Algérie",
    },
  },
  {
    title: "Bumper Front",
    description:
      "Front bumper for Nissan Qashqai 2018. Minor scuff on the left side, otherwise good.",
    type: "mechanical",
    category: "Body",
    condition: "used",
    year: 2018,
    carBrand: "Nissan",
    carModel: "Qashqai",
    askingPrice: 17000,
    minimumPrice: 13500,
    images: [
      "https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?w=600",
    ],
    contact: {
      name: "Mourad Zidane",
      phone: "+213661888999",
      email: "mourad@example.com",
      address: "Tizi Ouzou, Algérie",
    },
  },
  {
    title: "Turbocharger",
    description:
      "Garrett turbocharger for Renault Megane 1.5 dCi. Low mileage, no play in shaft.",
    type: "mechanical",
    category: "Engine",
    condition: "used",
    year: 2016,
    carBrand: "Renault",
    carModel: "Megane",
    askingPrice: 45000,
    minimumPrice: 38000,
    images: [
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600",
    ],
    contact: {
      name: "Amine Haddar",
      phone: "+213551999000",
      email: "amine@example.com",
      address: "Batna, Algérie",
    },
  },
];

async function seed() {
  console.log("Connecting to MongoDB...");
  await mongoose.connect(MONGODB_URI);
  console.log("Connected. Seeding parts...");

  let created = 0;

  for (const part of PARTS) {
    await Part.create(part);
    console.log(`✓ ${part.title} — ${part.carBrand} ${part.carModel}`);
    created++;
  }

  console.log(`\nDone. Created: ${created} parts`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
