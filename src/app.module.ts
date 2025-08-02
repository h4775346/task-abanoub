import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { WebsiteSection, WebsiteSectionSchema } from './schemas/website-section.schema';
import { WebsiteSectionService } from './services/website-section.service';
import { WebsiteSectionController } from './controllers/website-section.controller';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/website-generator'),
    MongooseModule.forFeature([
      { name: WebsiteSection.name, schema: WebsiteSectionSchema },
    ]),
  ],
  controllers: [AppController, WebsiteSectionController],
  providers: [AppService, WebsiteSectionService],
})
export class AppModule {}
