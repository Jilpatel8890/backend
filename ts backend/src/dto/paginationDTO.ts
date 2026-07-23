import { FilterDto } from "./filterDTO";"./filterDTO";

export interface PaginationDto {
    page?: number;
    limit?: number;

    sortBy?: string;
    sortOrder?: "ASC" | "DESC";

    search?: string;

    filters?: FilterDto[];
}