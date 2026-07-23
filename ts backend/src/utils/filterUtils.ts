import { Op, WhereOptions } from "sequelize";
import { FilterDto } from "../dto/filterDTO";

export class FilterUtil {
  static build(
    filters: FilterDto[] = []
  ): WhereOptions {
    const where: WhereOptions = {};

    for (const filter of filters) {
      switch (filter.operator) {
        case "eq":
          where[filter.field] = filter.value;
          break;

        case "neq":
          where[filter.field] = {
            [Op.ne]: filter.value,
          };
          break;

        case "contains":
          where[filter.field] = {
            [Op.iLike]: `%${filter.value}%`,
          };
          break;

        case "startsWith":
          where[filter.field] = {
            [Op.iLike]: `${filter.value}%`,
          };
          break;

        case "endsWith":
          where[filter.field] = {
            [Op.iLike]: `%${filter.value}`,
          };
          break;

        case "in":
          where[filter.field] = {
            [Op.in]: filter.value,
          };
          break;

        case "gt":
          where[filter.field] = {
            [Op.gt]: filter.value,
          };
          break;

        case "gte":
          where[filter.field] = {
            [Op.gte]: filter.value,
          };
          break;

        case "lt":
          where[filter.field] = {
            [Op.lt]: filter.value,
          };
          break;

        case "lte":
          where[filter.field] = {
            [Op.lte]: filter.value,
          };
          break;

        case "between":
          where[filter.field] = {
            [Op.between]: filter.value,
          };
          break;
      }
    }

    return where;
  }
}