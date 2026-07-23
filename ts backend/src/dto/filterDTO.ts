export interface FilterDto {
  field: string;

  operator:
    | "eq"
    | "neq"
    | "contains"
    | "startsWith"
    | "endsWith"
    | "in"
    | "gt"
    | "gte"
    | "lt"
    | "lte"
    | "between";

  value: any;
}