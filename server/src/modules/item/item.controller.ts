import type { Request, Response } from 'express';
import { itemService } from './item.services.js';

const createItem = async (req: Request, res: Response) => {
  const response = await itemService.createItem(req.body);
  res.send(response);
};


export const itemController = {
  createItem,
};
