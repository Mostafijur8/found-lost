import mongoose, { Schema, type InferSchemaType } from 'mongoose';

const itemSchema = new Schema(
  {
    type: {
      type: String,
      required: [true, 'Item type is required'],
      enum: {
        values: ['lost', 'found'],
        message: 'Item type must be either lost or found',
      },
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters long'],
      maxlength: [100, 'Title must be at most 100 characters long'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description must be at most 500 characters long'],
    },
    category: {
      type: String,
      enum: {
        values: ['electronics', 'id-card', 'clothing', 'accessories', 'documents', 'others'],
        message: 'Category must be one of the allowed values',
      },
      default: 'others',
      index: true,
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    
    date: {
      type: Date,
      validate: {
        validator: function (value: Date) {
          return value <= new Date();
        },
        message: 'Date must be in the past or present',
      },
      required: [true, 'Date is required'],
    },


    status: {
      type: String,
      enum: {
        values: ['open', 'returned'],
        message: 'Status must be either open or returned',
      },
      default: 'open',
    },
    managekey: {
      type: String,
      required: [true, 'Manage key is required'],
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

