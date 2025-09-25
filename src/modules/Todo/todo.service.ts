import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Todo, TodoDocument, TodoStatus } from '../../shared/database/mongo/schemas/todo.schema';
import { CreateTodoDto, UpdateTodoDto, QueryTodoDto } from './dto/todo.dto';

@Injectable()
export class TodoService {
  constructor(
    @InjectModel(Todo.name) private readonly todoModel: Model<TodoDocument>,
  ) {}

  async create(createDto: CreateTodoDto): Promise<Todo> {
    const todo = new this.todoModel(createDto);
    return todo.save();
  }

  async findAll(query: QueryTodoDto) {
    const { search, status, limit = 10, offset = 0 } = query;

    const filter: any = {};
    if (status) filter.status = status;
    if (search) {
      filter.$or = [
        { title: new RegExp(search, 'i') },
        { content: new RegExp(search, 'i') },
      ];
    }

    const [items, total] = await Promise.all([
      this.todoModel.find(filter).skip(Number(offset)).limit(Number(limit)).exec(),
      this.todoModel.countDocuments(filter),
    ]);

    return {
      statusCode: 200,
      data: {
        items,
        meta: {
          limit: Number(limit),
          offset: Number(offset),
          total,
          totalPages: Math.ceil(total / Number(limit)) || null,
        },
      },
    };
  }

  async findById(id: string): Promise<Todo> {
    const todo = await this.todoModel.findById(id).exec();
    if (!todo) throw new NotFoundException(`Todo with id ${id} not found`);
    return todo;
  }

  async update(id: string, updateDto: UpdateTodoDto): Promise<Todo> {
    const todo = await this.todoModel.findByIdAndUpdate(id, updateDto, {
      new: true,
    });
    if (!todo) throw new NotFoundException(`Todo with id ${id} not found`);
    return todo;
  }

  async delete(id: string): Promise<void> {
    const result = await this.todoModel.findByIdAndDelete(id);
    if (!result) throw new NotFoundException(`Todo with id ${id} not found`);
  }

  async updateStatus(id: string, status: TodoStatus): Promise<Todo> {
    const todo = await this.todoModel.findByIdAndUpdate(id, { status }, { new: true });
    if (!todo) throw new NotFoundException(`Todo with id ${id} not found`);
    return todo;
  }
}
