import { Optional } from "sequelize";

export interface UserAttributes {
  id: number;

  name: string;

  email: string;

  password: string;

  roleId?: number;

  isVerified: boolean;

  profileImage?: string | null;

  bio?: string | null;

  gender?: string | null;

  dob?: Date | null;

  address?: string | null;
}

export interface UserCreationAttributes
  extends Optional<
    UserAttributes,
    | "id"
    | "roleId"
    | "isVerified"
    | "profileImage"
    | "bio"
    | "gender"
    | "dob"
    | "address"
  > {}