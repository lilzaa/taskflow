import { useState, useEffect, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { getInitialData } from '../data/initialData';
import { saveToStorage, loadFromStorage } from '../utils/storage';

export const useBoardState = () => {
  const [boardData, setBoardData] = useState(() => {
    return loadFromStorage() || getInitialData();
  });

  useEffect(() => {
    saveToStorage(boardData);
  }, [boardData]);

  const addTask = useCallback((columnId, taskData) => {
    const newTask = {
      id: `task-${uuidv4()}`,
      title: taskData.title,
      description: taskData.description || '',
      labels: taskData.labels || [],
      priority: taskData.priority || 'medium',
      dueDate: taskData.dueDate || '',
      assignee: taskData.assignee || '',
      attachments: 0,
      comments: 0,
      createdAt: new Date().toISOString(),
    };

    setBoardData((prev) => ({
      ...prev,
      tasks: { ...prev.tasks, [newTask.id]: newTask },
      columns: {
        ...prev.columns,
        [columnId]: {
          ...prev.columns[columnId],
          taskIds: [newTask.id, ...prev.columns[columnId].taskIds],
        },
      },
    }));
  }, []);

  const updateTask = useCallback((taskId, updates) => {
    setBoardData((prev) => ({
      ...prev,
      tasks: {
        ...prev.tasks,
        [taskId]: { ...prev.tasks[taskId], ...updates },
      },
    }));
  }, []);

  const deleteTask = useCallback((taskId, columnId) => {
    setBoardData((prev) => {
      const newTasks = { ...prev.tasks };
      delete newTasks[taskId];
      return {
        ...prev,
        tasks: newTasks,
        columns: {
          ...prev.columns,
          [columnId]: {
            ...prev.columns[columnId],
            taskIds: prev.columns[columnId].taskIds.filter((id) => id !== taskId),
          },
        },
      };
    });
  }, []);

  const onDragEnd = useCallback((result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    setBoardData((prev) => {
      const sourceCol = prev.columns[source.droppableId];
      const destCol = prev.columns[destination.droppableId];
      const newSourceIds = Array.from(sourceCol.taskIds);
      newSourceIds.splice(source.index, 1);

      if (source.droppableId === destination.droppableId) {
        newSourceIds.splice(destination.index, 0, draggableId);
        return {
          ...prev,
          columns: {
            ...prev.columns,
            [sourceCol.id]: { ...sourceCol, taskIds: newSourceIds },
          },
        };
      }

      const newDestIds = Array.from(destCol.taskIds);
      newDestIds.splice(destination.index, 0, draggableId);

      return {
        ...prev,
        columns: {
          ...prev.columns,
          [sourceCol.id]: { ...sourceCol, taskIds: newSourceIds },
          [destCol.id]: { ...destCol, taskIds: newDestIds },
        },
      };
    });
  }, []);

  const addColumn = useCallback((title) => {
    const id = `col-${uuidv4()}`;
    setBoardData((prev) => ({
      ...prev,
      columns: {
        ...prev.columns,
        [id]: { id, title, icon: '📁', taskIds: [] },
      },
      columnOrder: [...prev.columnOrder, id],
    }));
  }, []);

  const deleteColumn = useCallback((columnId) => {
    setBoardData((prev) => {
      const col = prev.columns[columnId];
      const newTasks = { ...prev.tasks };
      col.taskIds.forEach((tid) => delete newTasks[tid]);
      const newColumns = { ...prev.columns };
      delete newColumns[columnId];
      return {
        ...prev,
        tasks: newTasks,
        columns: newColumns,
        columnOrder: prev.columnOrder.filter((id) => id !== columnId),
      };
    });
  }, []);

  const resetBoard = useCallback(() => {
    setBoardData(getInitialData());
  }, []);

  return {
    boardData,
    addTask,
    updateTask,
    deleteTask,
    onDragEnd,
    addColumn,
    deleteColumn,
    resetBoard,
  };
};
