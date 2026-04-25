import { v4 as uuidv4 } from 'uuid';

export const LABELS = [
  { id: 'design', name: 'Design', color: '#6366f1' },
  { id: 'dev', name: 'Development', color: '#0ea5e9' },
  { id: 'bug', name: 'Bug', color: '#ef4444' },
  { id: 'feature', name: 'Feature', color: '#10b981' },
  { id: 'research', name: 'Research', color: '#f59e0b' },
  { id: 'review', name: 'Review', color: '#8b5cf6' },
];

export const PRIORITIES = [
  { id: 'low', name: 'Low', color: '#10b981' },
  { id: 'medium', name: 'Medium', color: '#f59e0b' },
  { id: 'high', name: 'High', color: '#ef4444' },
];

const today = new Date();
const addDays = (d, n) => {
  const r = new Date(d);
  r.setDate(r.getDate() + n);
  return r.toISOString().split('T')[0];
};

export const getInitialData = () => ({
  columns: {
    'col-1': {
      id: 'col-1',
      title: 'Backlog',
      icon: '📋',
      taskIds: ['task-1', 'task-2', 'task-3'],
    },
    'col-2': {
      id: 'col-2',
      title: 'In Progress',
      icon: '⚡',
      taskIds: ['task-4', 'task-5'],
    },
    'col-3': {
      id: 'col-3',
      title: 'In Review',
      icon: '🔍',
      taskIds: ['task-6'],
    },
    'col-4': {
      id: 'col-4',
      title: 'Done',
      icon: '✅',
      taskIds: ['task-7'],
    },
  },
  columnOrder: ['col-1', 'col-2', 'col-3', 'col-4'],
  tasks: {
    'task-1': {
      id: 'task-1',
      title: 'Design new onboarding flow',
      description: 'Redesign the user onboarding experience to improve activation rates. Focus on reducing friction in the first 3 steps.',
      labels: ['design', 'research'],
      priority: 'high',
      dueDate: addDays(today, 3),
      assignee: 'Sarah K.',
      attachments: 2,
      comments: 4,
      createdAt: new Date().toISOString(),
    },
    'task-2': {
      id: 'task-2',
      title: 'Fix authentication bug on mobile',
      description: 'Users on iOS Safari are being logged out randomly. Investigate and fix the session persistence issue.',
      labels: ['bug', 'dev'],
      priority: 'high',
      dueDate: addDays(today, 1),
      assignee: 'Mike R.',
      attachments: 0,
      comments: 6,
      createdAt: new Date().toISOString(),
    },
    'task-3': {
      id: 'task-3',
      title: 'Add export to CSV feature',
      description: 'Allow users to export their data in CSV format from the dashboard.',
      labels: ['feature', 'dev'],
      priority: 'medium',
      dueDate: addDays(today, 10),
      assignee: 'Alex T.',
      attachments: 1,
      comments: 2,
      createdAt: new Date().toISOString(),
    },
    'task-4': {
      id: 'task-4',
      title: 'Build notification system',
      description: 'Implement real-time push notifications for task assignments and due date reminders.',
      labels: ['feature', 'dev'],
      priority: 'high',
      dueDate: addDays(today, 5),
      assignee: 'Sarah K.',
      attachments: 3,
      comments: 8,
      createdAt: new Date().toISOString(),
    },
    'task-5': {
      id: 'task-5',
      title: 'Write API documentation',
      description: 'Document all REST API endpoints with request/response examples using OpenAPI spec.',
      labels: ['dev', 'review'],
      priority: 'medium',
      dueDate: addDays(today, 7),
      assignee: 'Mike R.',
      attachments: 0,
      comments: 1,
      createdAt: new Date().toISOString(),
    },
    'task-6': {
      id: 'task-6',
      title: 'Dashboard analytics revamp',
      description: 'Update the analytics dashboard with new chart types and improved data visualization.',
      labels: ['design', 'dev'],
      priority: 'medium',
      dueDate: addDays(today, 2),
      assignee: 'Alex T.',
      attachments: 5,
      comments: 12,
      createdAt: new Date().toISOString(),
    },
    'task-7': {
      id: 'task-7',
      title: 'Set up CI/CD pipeline',
      description: 'Configure GitHub Actions for automated testing and deployment to staging environment.',
      labels: ['dev'],
      priority: 'low',
      dueDate: addDays(today, -2),
      assignee: 'Sarah K.',
      attachments: 1,
      comments: 3,
      createdAt: new Date().toISOString(),
    },
  },
});
