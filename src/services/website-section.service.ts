import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { WebsiteSection, WebsiteSectionDocument } from '../schemas/website-section.schema';

@Injectable()
export class WebsiteSectionService {
  constructor(
    @InjectModel(WebsiteSection.name)
    private websiteSectionModel: Model<WebsiteSectionDocument>,
  ) {}

  async createDummySections(websiteIdea: string): Promise<WebsiteSection[]> {
    const dummySections = [
      {
        title: 'Hero',
        content: `Welcome to ${websiteIdea}! We provide exceptional services and products to meet your needs.`,
        websiteIdea,
      },
      {
        title: 'About',
        content: `Learn more about ${websiteIdea} and our mission to deliver quality and excellence in everything we do.`,
        websiteIdea,
      },
      {
        title: 'Contact',
        content: `Get in touch with ${websiteIdea}. We're here to help and answer any questions you may have.`,
        websiteIdea,
      },
    ];

    const createdSections = await this.websiteSectionModel.insertMany(dummySections);
    return createdSections;
  }

  async getSectionsByWebsiteIdea(websiteIdea: string): Promise<WebsiteSection[]> {
    return this.websiteSectionModel.find({ websiteIdea }).exec();
  }

  async getAllSections(): Promise<WebsiteSection[]> {
    return this.websiteSectionModel.find().exec();
  }

  async getAllUniqueWebsiteIdeas(): Promise<string[]> {
    return this.websiteSectionModel.distinct('websiteIdea').exec();
  }

  async updateWebsiteIdea(oldIdea: string, newIdea: string): Promise<WebsiteSection[]> {
    const result = await this.websiteSectionModel.updateMany(
      { websiteIdea: oldIdea },
      { websiteIdea: newIdea }
    ).exec();
    
    return this.websiteSectionModel.find({ websiteIdea: newIdea }).exec();
  }

  async deleteWebsiteIdea(websiteIdea: string): Promise<void> {
    await this.websiteSectionModel.deleteMany({ websiteIdea }).exec();
  }
} 