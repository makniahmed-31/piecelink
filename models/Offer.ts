import { Schema, model, models, Types } from 'mongoose';

const OfferSchema = new Schema(
  {
    partId: { type: Types.ObjectId, ref: 'Part', required: true },
    partTitle: { type: String, required: true },
    buyerId: { type: String, required: true },
    buyerName: { type: String, required: true },
    buyerEmail: { type: String, required: true },
    buyerPhone: { type: String, required: true },
    amount: { type: Number, required: true },
    sellerPhone: { type: String, required: true },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

const Offer = models.Offer || model('Offer', OfferSchema);
export default Offer;
