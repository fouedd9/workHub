import { useParams } from "react-router";

function EmployeeDetailsPage() {
  const { id } = useParams();

  return <h1>Employee ID: {id}</h1>;
}

export default EmployeeDetailsPage;
