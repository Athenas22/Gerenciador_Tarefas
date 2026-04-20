import { Component, inject, Output, EventEmitter } from '@angular/core';
import { Tarefas} from '../../services/tarefas';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="mb-6">
      <h1 class="text-3xl font-bold text-slate-800">Gerenciador de Tarefas - Estudos</h1>
      <p class="text-slate-600 mt-1">Cards em 3 colunas: Para fazer, Em andamento, Concluídas.</p>
    </header>

    <div class="mb-6 flex items-center justify-between">
      <div>
        <p class="text-slate-600">Adicione novas tarefas pelo botão <span class="font-semibold">+</span>.</p>
      </div>
      <div>
        <button (click)="clickAdd.emit()" id="open-form-btn" aria-label="Adicionar tarefa" class="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center text-2xl hover:bg-indigo-700 shadow-sm cursor-pointer">
          +
        </button>
      </div>
    </div>
  `
})
export class HeaderComponent {
  tarefas = inject(Tarefas);
  
  @Output() clickAdd = new EventEmitter<void>(); 
}
