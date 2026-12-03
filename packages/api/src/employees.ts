import { client } from "./client";

export type EmployeesParams = {
  search: string;
  page: number;
  limit: number;
};

export async function getEmployees({ search, page, limit }: EmployeesParams) {
  const skip = (page - 1) * limit;

  const { data, response } = await client.GET("/users/search", {
    params: {
      query: {
        q: search,
        limit,
        skip,
      },
    },
  });

  if (!response.ok || !data) {
    throw new Error("Failed to fetch employees");
  }

  return data;
}
export async function getEmployeeById(id: number) {
  const { data, response } = await client.GET("/users/{id}", {
    params: {
      path: {
        id,
      },
    },
  });

  if (!response.ok || !data) {
    throw new Error("Failed to fetch employee");
  }

  return data;
}

export async function deleteEmployee(id: number) {
  const { data, response } = await client.DELETE("/users/{id}", {
    params: {
      path: {
        id,
      },
    },
  });

  if (!response.ok || !data) {
    throw new Error("Failed to delete employee");
  }

  return data;
}
