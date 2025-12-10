import { ModeToggle } from './components/mode-toggle';
import { Button } from './components/ui/button';

function App() {
  return (
    <div className="p-4 flex items-center justify-between">
      <Button variant={'default'}>Click me</Button>
      <ModeToggle />
    </div>
  );
}

export default App;
