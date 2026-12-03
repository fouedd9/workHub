import type { components } from "./schema";

export type EmployeeType = components["schemas"]["Employee"];

export type EmployeesResponse = components["schemas"]["EmployeesResponse"];

export type DeletedEmployee = components["schemas"]["DeletedEmployee"];

export { getEmployees, getEmployeeById, deleteEmployee } from "./employees";

export type { EmployeesParams } from "./employees";
