import ItemModel, { type ItemType } from './item.models.js';

const createItem = async (payload: ItemType) => {
  const item = await ItemModel.create(payload);
  const { managekey, ...data } = item.toObject();
  return { ...data, managekey };
};


export const itemService = {
  createItem,
};
