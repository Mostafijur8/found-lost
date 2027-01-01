import type { NextFunction, Request, Response } from 'express';
import { itemService } from './item.services.js';

const createItem = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const response = await itemService.createItem(req.body);
    res.status(201).json(response);
  } catch (error) {
    next(error);
  }
};


export const itemController = {
  createItem,
};





