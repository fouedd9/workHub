import { Button } from "@workhub/ui";

function App() {
  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">WorkHub Design System</h1>

      <div className="flex flex-wrap gap-4">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
      </div>

      <div className="flex items-center gap-4">
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </div>

      <div className="flex gap-4">
        <Button isLoading>Save</Button>
        <Button disabled>Disabled</Button>
        <Button className="bg-orange-500">Custom</Button>
      </div>
    </div>
  );
}

export default App;
