import Permission from "../models/permissionModel";

import { PaginationDto } from "../dto/paginationDTO";
import {
  CreatePermissionDto,
  UpdatePermissionDto,
} from "../dto/permissionDTO";

export interface IPermissionService {
  createPermission(data: CreatePermissionDto): Promise<Permission>;

  getPermissions(
    pagination: Required<PaginationDto>
  ): Promise<{
    message: string;
    data: Permission[];
    pagination: any;
  }>;

  getPermissionById(permissionId: number): Promise<Permission>;

  updatePermission(
    permissionId: number,
    data: UpdatePermissionDto
  ): Promise<Permission>;

  deletePermission(
    permissionId: number
  ): Promise<{
    message: string;
  }>;
}