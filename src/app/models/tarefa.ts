export interface Tarefa {
  id: string;
  title: string;
  due: string; 
  level: 'low' | 'medium' | 'high';
  desc: string;
  status: 'todo' | 'doing' | 'done';
}
