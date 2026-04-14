import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IUrl extends Document {
  originalUrl: string;
  shortCode: string;
  clicks: number;
  expiryDate?: Date;
  createdAt: Date;
}

const UrlSchema = new Schema<IUrl>({
  originalUrl: { type: String, required: true },
  shortCode: { type: String, required: true, unique: true },
  clicks: { type: Number, default: 0 },
  expiryDate: { type: Date },
  createdAt: { type: Date, default: Date.now },
});

const Url = models.Url || model<IUrl>("Url", UrlSchema);

export default Url;