import {
    Body,
    Controller,
    Get,
    Logger,
    Param,
    Post,
    Put,
    Query,
    UsePipes,
    ValidationPipe,
} from '@nestjs/common';

import { CreateCategoryDto } from './dtos/createCategory.dto';
import { UpdateCategoryDto } from './dtos/updateCategory.dto';
import { CategoriesService } from './categories.service';

@Controller('categorias')
export class CategoriesController {
    private logger = new Logger(CategoriesController.name);

    constructor(private categoriesService: CategoriesService) {}

    @Post()
    @UsePipes(ValidationPipe)
    createCategory(@Body() createCategoryDto: CreateCategoryDto) {
        this.categoriesService.createCategory(createCategoryDto);
    }

    @Get()
    async findCategories(@Query('idCatedoria') _id: string) {
        return await this.categoriesService.findCategories(_id);
    }
    @Put('/:_id')
    @UsePipes(ValidationPipe)
    async updateCategory(
        @Param('_id') _id: string,
        @Body() updateCategoryDto: UpdateCategoryDto,
    ) {
        this.categoriesService.updateCategory(updateCategoryDto, _id);
    }
}
