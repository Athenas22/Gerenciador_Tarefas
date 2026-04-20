import { Injectable, signal, computed } from '@angular/core';
import { Tarefa } from '../models/tarefa';

@Injectable({
  providedIn: 'root'
})
export class Tarefas{

  tarefas = signal<Tarefa[]>(this.gerarTarefasIniciais());

  tarefasTodo = computed(() => this.tarefas().filter(t => t.status === 'todo'));
  tarefasDoing = computed(() => this.tarefas().filter(t => t.status === 'doing'));
  tarefasDone = computed(() => this.tarefas().filter(t => t.status === 'done'));

  constructor() {}

  adicionarTarefa(titulo: string, due: string, level: 'low' | 'medium' | 'high', desc: string) {
    const novaTarefa: Tarefa = {
      id: this.gerarId(),
      title: titulo,
      due: due,
      level: level,
      desc: desc,
      status: 'todo' 
    };
    
    this.tarefas.update(lista => [...lista, novaTarefa]);
  }

  excluirTarefa(id: string) {
    this.tarefas.update(lista => lista.filter(t => t.id !== id));
  }

  moverTarefa(id: string, novoStatus: 'todo' | 'doing' | 'done') {
    this.tarefas.update(lista => 
      lista.map(t => t.id === id ? { ...t, status: novoStatus } : t)
    );
  }

  private gerarTarefasIniciais(): Tarefa[] {
    return [
      { id: this.gerarId(), title: 'Ler capítulo 3 de Algoritmos', due: this.adicionarDias(2), level: 'high', desc: 'Priorizar exercícios 3.1-3.5', status: 'todo' },
      { id: this.gerarId(), title: 'Resolver lista de TS', due: this.adicionarDias(5), level: 'medium', desc: 'Atenção a generics', status: 'doing' },
      { id: this.gerarId(), title: 'Revisão rápida: HTML/CSS', due: this.adicionarDias(10), level: 'low', desc: '30 minutos', status: 'done' }
    ];
  }

  private gerarId(): string {
    return Date.now().toString(36) + Math.random().toString(36).slice(2,7);
  }

  private adicionarDias(dias: number): string {
    const d = new Date();
    d.setDate(d.getDate() + dias);
    return d.toISOString().slice(0,10);
  }
}
