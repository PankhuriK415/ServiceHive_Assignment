import mongoose, { Schema } from 'mongoose';
import { ILeadDocument } from '../types/leads.types';

const LeadSchema = new Schema<ILeadDocument>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Qualified', 'Lost'],
      required: true,
      default: 'New',
      index: true,
    },
    source: {
      type: String,
      enum: ['Website', 'Instagram', 'Referral'],
      required: true,
      index: true,
    },
    assignedTo: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: false,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compounded index for compound filter sorting performance
LeadSchema.index({ status: 1, source: 1, createdAt: -1 });
LeadSchema.index({ name: 'text', email: 'text' }); // optional search text index

export const LeadModel = mongoose.model<ILeadDocument>('Lead', LeadSchema);
export default LeadModel;
