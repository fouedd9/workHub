import { useSearchParams } from "react-router";
import { ErrorBoundary } from "react-error-boundary";
import ChartErrorFallback from "../components/ChartErrorFallback";
import { EmployeeChart } from "../components/EmployeeChart";
import { useQuery } from "@tanstack/react-query";
import { getEmployees } from "../api/employees";
import { Button } from "@workhub/ui";
import { useDebounce } from "../hooks/useDebounce";

function EmployeesPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("search") ?? "";
  const status = searchParams.get("status") ?? "all";
  const debouncedSearch = useDebounce(search, 500);
  const page = Number(searchParams.get("page") ?? "1");

  const limit = 10;
  const {
    data: employees,
    isError,
    isPending,
    isFetching,
    error,
    refetch,
  } = useQuery({
    queryKey: ["employees", debouncedSearch, page, limit],
    queryFn: () => getEmployees({ search: debouncedSearch, page, limit }),
    staleTime: 30 * 1000,
    gcTime: 60 * 1000,
    refetchOnWindowFocus: true,
  });
  const totalPages = Math.ceil((employees?.total ?? 0) / limit);
  if (!isPending) console.log({ employees });
  function updateParam(key: "search" | "status" | "page", value: string) {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set(key, value);
      return params;
    });
  }
  console.log({ employees });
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
          disabled={page >= totalPages}
          onClick={() => updateParam("page", String(page + 1))}
        >
          Next
        </Button>
      </div>
    </div>
  );
}

export default EmployeesPage;
