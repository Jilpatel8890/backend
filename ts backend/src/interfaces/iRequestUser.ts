import { Request } from "express";
import { ICurrentUser } from "./iCurrentUser";

export interface IRequestUser extends Request {
  user: ICurrentUser;
}
