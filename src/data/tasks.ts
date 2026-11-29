export type Task = {
  id: number;
  title: string;
  date: string;
  place: string;
  room: string;
};

export const tasks: Task[] = [
  { id: 1, title: 'Group project PM', date: '2026-12-05', place: 'KBTU', room: '367'},
  { id: 2, title: 'Group project II', date: '2026-12-05', place: 'KBTU', room: '420'},
  { id: 3, title: 'Military department', date: '2026-12-01', place: 'Satbaev University', room: '407'},
];