import { useState } from 'react';
import Header from './components/Header';
import Board from './components/Board';
import StatsBar from './components/StatsBar';
import Toast from './components/Toast';
import { useBoardState } from './hooks/useBoardState';
import { showToast } from './components/Toast';
import './App.css';

function App() {
  const {
    boardData,
    addTask,
    updateTask,
    deleteTask,
    onDragEnd,
    addColumn,
    deleteColumn,
    resetBoard,
  } = useBoardState();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterPriority, setFilterPriority] = useState('all');

  const totalTasks = Object.keys(boardData.tasks).length;

  const handleReset = () => {
    if (window.confirm('Reset board to demo data? This will clear all your changes.')) {
      resetBoard();
      showToast('Board reset to demo data', 'info');
    }
  };

  return (
    <div className="app">
      <Header
        totalTasks={totalTasks}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        filterPriority={filterPriority}
        setFilterPriority={setFilterPriority}
        onReset={handleReset}
      />
      <StatsBar boardData={boardData} />
      <main className="app-main">
        <Board
          boardData={boardData}
          onDragEnd={onDragEnd}
          addTask={addTask}
          updateTask={updateTask}
          deleteTask={deleteTask}
          addColumn={addColumn}
          deleteColumn={deleteColumn}
          searchQuery={searchQuery}
          filterPriority={filterPriority}
        />
      </main>
      <Toast />
    </div>
  );
}

export default App;
