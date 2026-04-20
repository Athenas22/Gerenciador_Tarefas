import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common'; // <-- A MÁGICA QUE FALTAVA AQUI
import { Tarefas} from '../../services/tarefas';

@Component({
  selector: 'app-form-modal',
  standalone: true,
  imports: [CommonModule], // <-- E AQUI!
  template: `
    <div *ngIf="isOpen()" class="fixed inset-0 z-40 flex items-center justify-center">
      <div class="absolute inset-0 bg-black/40" (click)="fechar()"></div>
      <div class="relative bg-white rounded-lg shadow-lg w-full max-w-2xl mx-4 p-6 z-50">
        
        <div class="flex items-start justify-between mb-4">
          <h3 class="text-lg font-semibold">Nova tarefa</h3>
          <button (click)="fechar()" class="text-slate-500 hover:text-slate-800 text-xl cursor-pointer">✕</button>
        </div>

        <form (submit)="salvar(titulo.value, due.value, level.value, desc.value, $event)" class="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
          <div>
            <label class="text-sm text-slate-700">Título</label>
            <input #titulo required class="w-full mt-1 p-2 border rounded" />
          </div>
          <div>
            <label class="text-sm text-slate-700">Data término</label>
            <input #due type="date" required class="w-full mt-1 p-2 border rounded" />
          </div>
          <div>
            <label class="text-sm text-slate-700">Nível</label>
            <select #level class="w-full mt-1 p-2 border rounded">
              <option value="low">Baixo</option>
              <option value="medium">Médio</option>
              <option value="high">Alto</option>
            </select>
          </div>
          <div class="md:col-span-3">
            <label class="text-sm text-slate-700">Descrição (breve)</label>
            <textarea #desc rows="2" class="w-full mt-1 p-2 border rounded"></textarea>
          </div>
          <div class="md:col-span-3 text-right">
            <button type="submit" class="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 cursor-pointer">Salvar tarefa</button>
          </div>
        </form>

      </div>
    </div>
  `
})
export class FormModalComponent {
  tarefas= inject(Tarefas);
  
  isOpen = signal(false);

  abrir() { this.isOpen.set(true); }
  fechar() { this.isOpen.set(false); }

  salvar(titulo: string, due: string, level: any, desc: string, event: Event) {
    event.preventDefault(); 
    if (!titulo || !due) return;
    
    this.tarefas.adicionarTarefa(titulo, due, level, desc);
    this.fechar();
  }
}