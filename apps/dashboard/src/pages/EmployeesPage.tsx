import { useSearchParams } from "react-router";
import { ErrorBoundary } from "react-error-boundary";
import ChartErrorFallback from "../components/ChartErrorFallback";
import { EmployeeChart } from "../components/EmployeeChart";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getEmployees } from "../api/employees";
import { Button } from "@workhub/ui";
import { useDebounce } from "../hooks/useDebounce";
import { useMutation } from "@tanstack/react-query";
import { deleteEmployee } from "../api/employees";
import { queryClient } from "../lib/queryClient";
import type { EmployeesResponse } from "../types/employee";

function EmployeesPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("search") ?? "";
  const status = searchParams.get("status") ?? "all";
  const debouncedSearch = useDebounce(search, 500);
  const rawPage = Number(searchParams.get("page") ?? "1");
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const limit = 10;
  // GET EMPLOYEES
  const {
    data: employees,
    isError,
    isPending,
    isFetching,
    error,
    isPlaceholderData,
    refetch,
  } = useQuery({
    queryKey: ["employees", debouncedSearch, page, limit],
    queryFn: () => getEmployees({ search: debouncedSearch, page, limit }),
    staleTime: 30 * 1000,
    gcTime: 60 * 1000,
    // refetchOnWindowFocus: true,
    placeholderData: keepPreviousData,
  });
  const totalPages = Math.ceil((employees?.total ?? 0) / limit);
  if (!isPending) console.log({ employees });
  function updateParam(key: "search" | "status" | "page", value: string) {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      if (key === "search") {
        params.set("page", "1");
      }
      params.set(key, value);
      return params;
    });
  }

  // DELETE EMPLOYEES BY ID

  const deleteMutation = useMutation({
    mutationFn: deleteEmployee,

    onMutate: async (id) => {
      const queryKey = ["employees", debouncedSearch, page, limit];

      // 1. Cancel ongoing queries
      await queryClient.cancelQueries({
        queryKey: ["employees"],
      });

      // 2. Save previous data
      const previousEmployees =
        queryClient.getQueryData<EmployeesResponse>(queryKey);

      // 3. Optimistic update
      queryClient.setQueryData<EmployeesResponse>(queryKey, (oldData) => {
        if (!oldData) return oldData;

        const users = oldData.users.filter((user) => user.id !== id);

        return {
          ...oldData,
          users,
          total: oldData.total - (oldData.users.length - users.length),
        };
      });

      // 4. Return rollback data
      return { previousEmployees, queryKey };
    },

    onSuccess: (data) => {
      console.log("Employee deleted", data);
      alert("Employee deleted");
    },

    onError: (error, _id, onMutateResult) => {
      // 5. Rollback
      if (onMutateResult) {
        queryClient.setQueryData<EmployeesResponse>(
          onMutateResult.queryKey,
          onMutateResult.previousEmployees,
        );
      }

      console.error("Deletion failed", error.message);
      alert("Deletion failed for the userID :" + _id);
    },

    // 6. Synchronize with the backend
    onSettled: () =>
      queryClient.invalidateQueries({
        queryKey: ["employees"],
      }),
  });
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <h1 className="text-2xl font-bold">Employees</h1>
        <Button
          onClick={() => refetch()}
          disabled={isFetching}
          variant={"outline"}
          isLoading={isFetching}
        >
          {" "}
          {isFetching ? "Refreshing..." : "Refresh"}
        </Button>
      </div>
      <input
        type="text"
        value={search}
        placeholder="Search employees..."
        onChange={(e) => updateParam("search", e.target.value)}
        className="rounded-md border bg-white px-4 py-2"
      />

      <select
        value={status}
        onChange={(e) => updateParam("status", e.target.value)}
        className="rounded-md border bg-white px-4 py-2"
      >
        <option value="all">All</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>
      <ErrorBoundary FallbackComponent={ChartErrorFallback}>
        <EmployeeChart />
      </ErrorBoundary>
      {isPending ? (
        <span>loaddding .... </span>
      ) : isError ? (
        <span>{error.message} </span>
      ) : (
        <table className="table-auto md:table-fixed">
          <thead>
            <tr>
              <th className="w-2">Avatar</th>
              <th className="w-3xs">Employee</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {employees.users.map((el) => {
              return (
                <tr key={el.id}>
                  <td>
                    <img
                      className="inline-block h-12 w-12 rounded-full ring-2 ring-white"
                      src={el.image}
                      alt={`${el.firstName} ${el.lastName}`}
                    />
                  </td>
                  <td>
                    <span>
                      {el.firstName} {el.lastName}
                    </span>
                  </td>
                  <td>
                    <span>{el.email}</span>
                  </td>
                  <td>
                    <td>
                      <Button
                        variant="danger"
                        disabled={deleteMutation.isPending}
                        isLoading={
                          deleteMutation.isPending &&
                          deleteMutation.variables === el.id
                        }
                        onClick={() => deleteMutation.mutate(el.id)}
                      >
                        Delete
                      </Button>
                    </td>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          disabled={page <= 1}
          onClick={() => updateParam("page", String(page - 1))}
        >
          Previous
        </Button>

        <span>
          Page {totalPages === 0 ? 0 : page} of {totalPages}
        </span>

        <Button
          variant="outline"
          disabled={page >= totalPages || isPlaceholderData}
          onClick={() => updateParam("page", String(page + 1))}
        >
          Next
        </Button>
      </div>
    </div>
  );
}

export default EmployeesPage;
