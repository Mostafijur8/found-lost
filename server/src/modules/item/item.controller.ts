import type { NextFunction, Request, Response } from 'express';
import { itemService } from './item.services.js';

// create
const createItem = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const response = await itemService.createItem(req.body);
    res.status(201).json(response);
  } catch (error) {
    next(error);
  }
};

// get all items
const getItems = async (req: Request, res: Response) => {
  try {
    const response = await itemService.getItems();
    res.send({ message: 'Items fetched successfully', response });
  } catch (error) {
    res.send({ message: 'Error while fetching items', error });
  }
};



export const itemController = {
  createItem,
  getItems,
};
