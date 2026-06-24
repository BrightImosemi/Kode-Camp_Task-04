import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTodoDto } from './create-todo.dto';

@Injectable()
export class TodosService {
  private todos: {
    id: number;
    title: string;
    description: string;
    status: 'pending' | 'in-progress' | 'completed';
  }[] = [];
  private idCounter = 1;

  findAll() {
    return this.todos;
  }

  findOne(id: number) {
    const todo = this.todos.find((t) => t.id === id);
    if (!todo) throw new NotFoundException(`Todo with id ${id} not found`);
    return todo;
  }

  create(createTodoDto: CreateTodoDto) {
    const newTodo = { id: this.idCounter++, ...createTodoDto };
    this.todos.push(newTodo);
    return newTodo;
  }

  update(id: number, updateData: Partial<CreateTodoDto>) {
    const todo = this.findOne(id);
    Object.assign(todo, updateData);
    return todo;
  }

  remove(id: number) {
    const index = this.todos.findIndex((t) => t.id === id);
    if (index === -1)
      throw new NotFoundException(`Todo with id ${id} not found`);
    const deleted = this.todos.splice(index, 1);
    return deleted[0];
  }
}
