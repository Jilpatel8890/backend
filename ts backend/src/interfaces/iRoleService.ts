import Role from "../models/roleModels";

import { PaginationDto } from "../dto/paginationDTO";
import { CreateRoleDto, UpdateRoleDto } from "../dto/roleDTO";

export interface IRoleService {
  createRole(data: CreateRoleDto): Promise<Role>;

  getRoles(
    pagination: Required<PaginationDto>
  ): Promise<{
    message: string;
    data: Role[];
    pagination: any;
  }>;

  getRoleById(roleId: number): Promise<Role>;

  updateRole(
    roleId: number,
    data: UpdateRoleDto
  ): Promise<Role>;

  deleteRole(
    roleId: number
  ): Promise<{
    message: string;
  }>;
}