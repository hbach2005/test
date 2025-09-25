import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TodoDocument = Todo & Document;

export enum TodoStatus {
  PENDING = 'Chưa Làm',
  IN_PROGRESS = 'Đang Làm',
  DONE = 'Xong',
}

@Schema({ timestamps: true })
export class Todo {
  @Prop({ required: true })
  title: string;

  @Prop()
  content: string;

  @Prop({ enum: TodoStatus, default: TodoStatus.PENDING })
  status: TodoStatus;
}

export const TodoSchema = SchemaFactory.createForClass(Todo);
