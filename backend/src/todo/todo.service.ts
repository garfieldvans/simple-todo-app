import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Todo } from './schemas/todo.schema';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Injectable()
export class TodoService {
  constructor(@InjectModel(Todo.name) private todoModel: Model<Todo>) {}

  async create(createTodoDto: CreateTodoDto): Promise<Todo> {
    const createdTodo = new this.todoModel(createTodoDto);
    console.log('Creating Todo:', createdTodo);
    return createdTodo.save();
  }

  async findAll(): Promise<Todo[]> {
    return this.todoModel.find().sort({ createdAt: -1 });
  }

  async findById(id: string): Promise<Todo> {
    console.log('Finding Todo by ID:', id);
    return this.todoModel.findById(id);
  }

  async update(id: string, updateTodoDto: UpdateTodoDto): Promise<Todo> {
    return this.todoModel.findByIdAndUpdate(id, updateTodoDto, { new: true });
  }

  async delete(id: string): Promise<Todo> {
    return this.todoModel.findByIdAndDelete(id);
  }

  async findByStatus(completed: boolean): Promise<Todo[]> {
    return this.todoModel.find({ completed }).sort({ createdAt: -1 });
  }

  async toggleComplete(id: string): Promise<Todo> {
    const todo = await this.todoModel.findById(id);
    if (!todo) {
      return null;
    }
    todo.completed = !todo.completed;
    return todo.save();
  }
}
