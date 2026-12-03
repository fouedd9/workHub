import type { EmployeesParams, EmployeesResponse } from "../types/employee";

export const getEmployees = async ({
  search,
  page,
  limit,
}: EmployeesParams): Promise<EmployeesResponse> => {
  const skip = (page - 1) * limit;
  const response = await fetch(
    `https://dummyjson.com/users/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`,
    // `https://dummyjson.com/users/search?q=${encodeURIComponent(search)}`,
  );

  if (!response.ok) {
    throw new Error("failed to fetch employee");
  }
  const data = await response.json();
  console.log({ request: data });

  return await data;
};
