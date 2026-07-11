import mongoose from "mongoose";
import { config } from "dotenv";

config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI!;

const BrandSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  models: [{ type: String }],
});

const Brand = mongoose.models.Brand || mongoose.model("Brand", BrandSchema);

const BRANDS = [
  {
    name: "Toyota",
    models: [
      "Corolla",
      "Camry",
      "RAV4",
      "Hilux",
      "Land Cruiser",
      "Yaris",
      "Prado",
    ],
  },
  {
    name: "Volkswagen",
    models: ["Golf", "Polo", "Passat", "Tiguan", "Touareg", "Caddy"],
  },
  {
    name: "Renault",
    models: [
      "Clio",
      "Symbol",
      "Megane",
      "Duster",
      "Logan",
      "Sandero",
      "Kadjar",
    ],
  },
  {
    name: "Peugeot",
    models: ["206", "207", "208", "301", "308", "3008", "5008", "508"],
  },
  {
    name: "Citroen",
    models: ["C3", "C4", "C5", "Berlingo", "Picasso", "DS3", "DS5"],
  },
  {
    name: "Hyundai",
    models: ["i10", "i20", "i30", "Elantra", "Tucson", "Santa Fe", "Accent"],
  },
  {
    name: "Kia",
    models: ["Picanto", "Rio", "Cerato", "Sportage", "Sorento", "Stonic"],
  },
  {
    name: "BMW",
    models: [
      "Série 1",
      "Série 3",
      "Série 5",
      "Série 7",
      "X1",
      "X3",
      "X5",
      "X6",
    ],
  },
  {
    name: "Mercedes-Benz",
    models: [
      "Classe A",
      "Classe C",
      "Classe E",
      "Classe S",
      "GLA",
      "GLC",
      "GLE",
      "Vito",
    ],
  },
  { name: "Audi", models: ["A1", "A3", "A4", "A6", "Q3", "Q5", "Q7", "TT"] },
  {
    name: "Ford",
    models: [
      "Fiesta",
      "Focus",
      "Mondeo",
      "Kuga",
      "Ranger",
      "Transit",
      "Mustang",
    ],
  },
  {
    name: "Fiat",
    models: ["Punto", "Tipo", "500", "Bravo", "Doblo", "Ducato"],
  },
  {
    name: "Seat",
    models: ["Ibiza", "Leon", "Ateca", "Arona", "Toledo", "Alhambra"],
  },
  { name: "Skoda", models: ["Fabia", "Octavia", "Superb", "Karoq", "Kodiaq"] },
  {
    name: "Nissan",
    models: [
      "Micra",
      "Juke",
      "Qashqai",
      "X-Trail",
      "Navara",
      "Patrol",
      "Altima",
    ],
  },
  {
    name: "Honda",
    models: ["Civic", "Accord", "CR-V", "HR-V", "Jazz", "City"],
  },
  {
    name: "Chevrolet",
    models: ["Aveo", "Cruze", "Spark", "Malibu", "Trax", "Captiva"],
  },
  {
    name: "Opel",
    models: ["Astra", "Corsa", "Insignia", "Mokka", "Grandland", "Zafira"],
  },
  { name: "Dacia", models: ["Sandero", "Logan", "Duster", "Dokker", "Lodgy"] },
  {
    name: "Mitsubishi",
    models: ["Lancer", "Outlander", "ASX", "Pajero", "L200", "Eclipse Cross"],
  },
];

async function seed() {
  console.log("Connecting to MongoDB...");
  await mongoose.connect(MONGODB_URI);
  console.log("Connected. Seeding brands...");

  let created = 0;
  let skipped = 0;

  for (const brand of BRANDS) {
    try {
      await Brand.create(brand);
      console.log(`✓ ${brand.name}`);
      created++;
    } catch (err: any) {
      if (err.code === 11000) {
        console.log(`- ${brand.name} (already exists)`);
        skipped++;
      } else {
        throw err;
      }
    }
  }

  console.log(`\nDone. Created: ${created}, Skipped: ${skipped}`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
