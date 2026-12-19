import { useState } from 'react';
import Header from './components/Header';
import TaskCard from './components/TaskCard';

const App = () => {
  const [completed, setCompleted] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header title="Bootcamp Project" />
      <main className="mx-auto max-w-2xl p-6">
        <TaskCard
          title="مراجعة مكونات React الأساسية"
          status={completed ? 'مكتمل' : 'قيد التنفيذ'}
          onToggle={() => setCompleted((prev) => !prev)}
        />
      </main>
    </div>
  );
};

export default App;
