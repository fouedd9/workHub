export type EmployeeType = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
};

export type EmployeesResponse = {
  users: EmployeeType[];
  total: number;
  skip: number;
  limit: number;
};

export type EmployeesParams = {
  search: string;
  page: number;
  limit: number;
};
