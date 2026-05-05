import { Schema, model, models } from 'mongoose';

const PartSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    type: { type: String, enum: ['electrical', 'mechanical'], required: true },
    category: { type: String, required: true },
    condition: { type: String, enum: ['new', 'used', 'refurbished'], required: true },
    year: { type: Number, required: true },
    carBrand: { type: String, required: true },
    carModel: { type: String, required: true },
    askingPrice: { type: Number, required: true },
    minimumPrice: { type: Number, required: true, select: false },
    images: [{ type: String }],
    contact: {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      email: { type: String, required: true },
      address: { type: String, required: true },
    },
    status: { type: String, enum: ['active', 'sold'], default: 'active' },
  },
  { timestamps: true }
);

const Part = models.Part || model('Part', PartSchema);
export default Part;
