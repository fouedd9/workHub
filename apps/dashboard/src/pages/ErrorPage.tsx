import { isRouteErrorResponse, useRouteError } from "react-router";

export default function ErrorPage() {
  const error = useRouteError();

  let message = "An unexpected error occurred.";

  if (isRouteErrorResponse(error)) {
    message = `dddd${error.status} ${error.statusText}`;
  } else if (error instanceof Error) {
    message = error.message;
  }

  console.log({ message });
  return (
    <div className="flex flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-3xl font-bold text-red-600">Something went wrong</h1>

      <p>{message}</p>
    </div>
  );
}
