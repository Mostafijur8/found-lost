import mongoose, { Schema, type InferSchemaType, type InferSchemaType } from 'mongoose';

const itemSchema = new Schema(
  {
    type: {
      type: String,
      required: true,
      enum: ['lost', 'found'],
    },
    title: {
      type: String,
      required: true,
      trim: true,
      minLength: [3, 'Title must be at least 3 characters long'],
      maxLength: [100, 'Title must be at most 100 characters long'],
    },
    description: {
      type: String,
      trim: true,
      maxLength: [500, 'Description must be at most 500 characters long'],
    },
    category: {
      type: String,
      enum: ['electronics', 'id-card', 'clothing', 'accessories', 'documents', 'others'],
      default: 'others',
      index: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    date: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ['open', 'returned'],
      default: 'open',
    },
    managekey: {
      type: String,
      required: true,
      unique: true,
      immutable: true,
      select: false, // Exclude from query results by default
    },
  },
  {
    timestamps: true,
  },
);


export type ItemType = InferSchemaType<typeof itemSchema>;
const ItemModel = mongoose.model('items', itemSchema);

export default ItemModel;

