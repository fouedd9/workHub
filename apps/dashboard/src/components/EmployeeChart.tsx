import { Button } from "@workhub/ui";
import { useErrorBoundary } from "react-error-boundary";

export function EmployeeChart() {
  const { showBoundary } = useErrorBoundary();

  function handleClick() {
    try {
      throw new Error("Failed to load chart");
    } catch (error) {
      showBoundary(error);
    }
  }

  return <Button onClick={handleClick}>Show chart</Button>;
}
