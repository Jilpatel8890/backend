import { PaginationDto } from "../dto/paginationDTO";
import { PaginationResponse } from "../interfaces/iPaginationResponse";

export class PaginationUtil {
  static getPaginationOptions(
    query: Record<string, unknown>,
    allowedSortFields: string[] = ["id"],
    defaultSortBy: string = "id"
  ): Required<PaginationDto> {
    const pageValue = Number(query.page);
    const limitValue = Number(query.limit);

    let filters = [];

    if (query.filters) {
      try {
        filters =
          typeof query.filters === "string"
            ? JSON.parse(query.filters)
            : [];
      } catch {
        filters = [];
      }
    }

    return {
      page:
        Number.isInteger(pageValue) && pageValue > 0
          ? pageValue
          : 1,

      limit:
        Number.isInteger(limitValue) && limitValue > 0
          ? limitValue
          : 10,

      sortBy:
        typeof query.sortBy === "string" &&
        allowedSortFields.includes(query.sortBy)
          ? query.sortBy
          : defaultSortBy,

      sortOrder:
        query.sortOrder === "DESC"
          ? "DESC"
          : "ASC",

      search:
        typeof query.search === "string"
          ? query.search.trim()
          : "",

      filters,
    };
  }

  static getOffset(
    page: number,
    limit: number
  ): number {
    return (page - 1) * limit;
  }

  static getPaginationResponse(
    page: number,
    limit: number,
    totalRecords: number
  ): PaginationResponse {
    const totalPages = Math.ceil(
      totalRecords / limit
    );

    return {
      currentPage: page,
      limit,
      totalRecords,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    };
  }
}