import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header';
import { FormModalComponent } from './components/form-modal/form-modal';
import { KanbanBoardComponent } from './components/kanban-board/kanban-board';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, FormModalComponent, KanbanBoardComponent],
  template: `
    <main class="bg-slate-50 min-h-screen p-6">
      <div class="max-w-6xl mx-auto">
        
        <app-header (clickAdd)="modalTarefa.abrir()"></app-header>
        
        <app-kanban-board></app-kanban-board>

        <app-form-modal #modalTarefa></app-form-modal>

      </div>
    </main>
  `
})
export class AppComponent {}