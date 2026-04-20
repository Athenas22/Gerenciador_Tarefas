import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tarefas } from '../../services/tarefas';

@Component({
  selector: 'app-kanban-board',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      
      <div>
        <h2 class="font-semibold mb-2">Para fazer</h2>
        <div class="space-y-3 min-h-[200px] p-3 bg-slate-200/50 rounded shadow-inner"
             (dragover)="onDragOver($event)" (drop)="onDrop($event, 'todo')">
          
          <div *ngFor="let t of tarefas.tarefasTodo()"
               draggable="true" (dragstart)="onDragStart($event, t.id)"
               class="p-3 border rounded bg-white shadow-sm cursor-move hover:border-indigo-400 transition-colors">
               <ng-container *ngTemplateOutlet="cardTemplate; context: { $implicit: t }"></ng-container>
          </div>
        </div>
      </div>

      <div>
        <h2 class="font-semibold mb-2">Em andamento</h2>
        <div class="space-y-3 min-h-[200px] p-3 bg-slate-200/50 rounded shadow-inner"
             (dragover)="onDragOver($event)" (drop)="onDrop($event, 'doing')">
          
          <div *ngFor="let t of tarefas.tarefasDoing()"
               draggable="true" (dragstart)="onDragStart($event, t.id)"
               class="p-3 border rounded bg-white shadow-sm cursor-move hover:border-indigo-400 transition-colors">
               <ng-container *ngTemplateOutlet="cardTemplate; context: { $implicit: t }"></ng-container>
          </div>
        </div>
      </div>

      <div>
        <h2 class="font-semibold mb-2">Concluídas</h2>
        <div class="space-y-3 min-h-[200px] p-3 bg-slate-200/50 rounded shadow-inner"
             (dragover)="onDragOver($event)" (drop)="onDrop($event, 'done')">
          
          <div *ngFor="let t of tarefas.tarefasDone()"
               draggable="true" (dragstart)="onDragStart($event, t.id)"
               class="p-3 border rounded opacity-75 bg-white shadow-sm cursor-move hover:border-indigo-400 transition-colors">
               <ng-container *ngTemplateOutlet="cardTemplate; context: { $implicit: t }"></ng-container>
          </div>
        </div>
      </div>

    </div>

    <ng-template #cardTemplate let-t>
      <div class="flex items-start justify-between gap-2">
        <div class="flex items-center gap-3">
          <span class="w-3 h-3 rounded-full" [ngClass]="proximityColor(t.due)"></span>
          <div>
            <div class="font-semibold text-slate-800">{{ t.title }}</div>
            <div class="text-xs text-slate-500">Término: {{ t.due }} • {{ levelLabel(t.level) }}</div>
          </div>
        </div>
        <button (click)="tarefas.excluirTarefa(t.id)" class="text-xs text-red-500 hover:text-red-700 cursor-pointer">Excluir</button>
      </div>
      <p class="mt-2 text-sm text-slate-600">{{ t.desc }}</p>
    </ng-template>
  `
})
export class KanbanBoardComponent {
  tarefas = inject(Tarefas);

  onDragStart(event: DragEvent, id: string) {
    if (event.dataTransfer) {
      event.dataTransfer.setData('text/plain', id);
    }
  }

  onDragOver(event: DragEvent) {
    event.preventDefault(); 
  }

  onDrop(event: DragEvent, novoStatus: 'todo' | 'doing' | 'done') {
    event.preventDefault();
    const id = event.dataTransfer?.getData('text/plain');
    if (id) {
      this.tarefas.moverTarefa(id, novoStatus);
    }
  }

  proximityColor(dueISO: string) {
    const today = new Date();
    const due = new Date(dueISO);
    const diff = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diff < 0) return 'bg-gray-500';
    if (diff <= 1) return 'bg-red-500';
    if (diff <= 3) return 'bg-orange-400';
    if (diff <= 7) return 'bg-yellow-300';
    return 'bg-green-400';
  }

  levelLabel(l: string) {
    return l === 'high' ? 'Alta' : l === 'medium' ? 'Média' : 'Baixa';
  }
}
