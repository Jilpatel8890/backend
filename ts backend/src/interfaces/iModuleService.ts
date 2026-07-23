import { PaginationDto } from "../dto/paginationDTO";
import { CreateModuleDto, UpdateModuleDto } from "../dto/moduleDTO";
import Module from "../models/moduleModel";

export interface IModuleService {
  createModule(data: CreateModuleDto): Promise<Module>;

  getModules(
    pagination: Required<PaginationDto>
  ): Promise<{
    message: string;
    data: Module[];
    pagination: any;
  }>;

  getModuleById(moduleId: number): Promise<Module>;

  updateModule(
    moduleId: number,
    data: UpdateModuleDto
  ): Promise<Module>;

  deleteModule(
    moduleId: number
  ): Promise<{
    message: string;
  }>;
}