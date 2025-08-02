import { Controller, Post, Get, Body, Param, HttpException, HttpStatus, Put, Delete } from '@nestjs/common';
import { WebsiteSectionService } from '../services/website-section.service';
import { WebsiteSection } from '../schemas/website-section.schema';

@Controller('website-sections')
export class WebsiteSectionController {
  constructor(private readonly websiteSectionService: WebsiteSectionService) {}

  @Post('generate')
  async generateSections(@Body() body: { websiteIdea: string }): Promise<WebsiteSection[]> {
    try {
      if (!body.websiteIdea || body.websiteIdea.trim() === '') {
        throw new HttpException('Website idea is required', HttpStatus.BAD_REQUEST);
      }
      
      return await this.websiteSectionService.createDummySections(body.websiteIdea);
    } catch (error) {
      throw new HttpException(
        'Failed to generate sections',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('idea/:websiteIdea')
  async getSectionsByIdea(@Param('websiteIdea') websiteIdea: string): Promise<WebsiteSection[]> {
    try {
      return await this.websiteSectionService.getSectionsByWebsiteIdea(websiteIdea);
    } catch (error) {
      throw new HttpException(
        'Failed to fetch sections',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get()
  async getAllSections(): Promise<WebsiteSection[]> {
    try {
      return await this.websiteSectionService.getAllSections();
    } catch (error) {
      throw new HttpException(
        'Failed to fetch sections',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('ideas')
  async getAllIdeas(): Promise<string[]> {
    try {
      return await this.websiteSectionService.getAllUniqueWebsiteIdeas();
    } catch (error) {
      throw new HttpException(
        'Failed to fetch website ideas',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Put('idea/:oldIdea')
  async updateIdea(
    @Param('oldIdea') oldIdea: string,
    @Body() body: { newIdea: string }
  ): Promise<WebsiteSection[]> {
    try {
      if (!body.newIdea || body.newIdea.trim() === '') {
        throw new HttpException('New website idea is required', HttpStatus.BAD_REQUEST);
      }
      
      return await this.websiteSectionService.updateWebsiteIdea(oldIdea, body.newIdea);
    } catch (error) {
      throw new HttpException(
        'Failed to update website idea',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Delete('idea/:websiteIdea')
  async deleteIdea(@Param('websiteIdea') websiteIdea: string): Promise<{ message: string }> {
    try {
      await this.websiteSectionService.deleteWebsiteIdea(websiteIdea);
      return { message: 'Website idea deleted successfully' };
    } catch (error) {
      throw new HttpException(
        'Failed to delete website idea',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
} 