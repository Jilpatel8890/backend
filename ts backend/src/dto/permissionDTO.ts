export class CreatePermissionDto {
  roleId!: number;
  moduleId!: number;
  canRead!: boolean;
  canWrite!: boolean;
}

export class UpdatePermissionDto {
  canRead?: boolean;
  canWrite?: boolean;
}
