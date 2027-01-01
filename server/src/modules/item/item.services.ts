import { randomBytes } from 'node:crypto';
import ItemModel, { type ItemType } from './item.models.js';

type CreateItemPayload = Omit<ItemType, 'managekey'>;

const createItem = async (payload: CreateItemPayload) => {
  const item = await ItemModel.create({
    ...payload,
    managekey: randomBytes(32).toString('hex'),
  });

  const { managekey: _managekey, ...data } = item.toObject();
  return data;
};

export const itemService = {
  createItem,
};
