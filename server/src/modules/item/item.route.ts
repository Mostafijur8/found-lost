import { Router } from "express";
import { itemController } from "./item.controller.js";


const itemRouter = Router();

itemRouter.post('/',itemController.createItem);
itemRouter.get('/',itemController.getItems);


export default itemRouter;
