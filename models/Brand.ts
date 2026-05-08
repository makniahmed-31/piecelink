import { Schema, model, models } from 'mongoose';

const BrandSchema = new Schema({
  name: { type: String, required: true, unique: true },
  models: [{ type: String }],
  logo: { type: String, default: '' },
});

const Brand = models.Brand || model('Brand', BrandSchema);
export default Brand;
