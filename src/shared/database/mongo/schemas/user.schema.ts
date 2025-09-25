import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { UserStatus } from 'src/common/enumus/user.enum';

@Schema({ timestamps: true })
export class User {
  _id: Types.ObjectId; // 👈 Thêm dòng này

  @Prop()
  name: string;

  @Prop({ required: true })
  email: string;

  @Prop()
  password: string;

  @Prop({ enum: UserStatus, default: UserStatus.ACTIVE })
  status: UserStatus;
}

export type UserDocument = User & Document;
export const UserSchema = SchemaFactory.createForClass(User);
