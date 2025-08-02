import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type WebsiteSectionDocument = WebsiteSection & Document;

@Schema({ timestamps: true })
export class WebsiteSection {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  content: string;

  @Prop({ required: true })
  websiteIdea: string;
}

export const WebsiteSectionSchema = SchemaFactory.createForClass(WebsiteSection); 