export class CreateUserDto {
  name!: string;
  email!: string;
  password!: string;
  roleId!: number;
}

export class UpdateUserDto {
  name?: string;
  email?: string;
  password?: string;
  roleId?: number;
}
