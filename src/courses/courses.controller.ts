import { Body, Controller, Get, HttpCode, Param, Post, Res } from '@nestjs/common';

@Controller('courses')
export class CoursesController {

    @Get('list')
    findAll(@Res() response): string {
        return response.status(200).json({
            message: 'This action returns all courses'
        });
    }

    @Get(':id')
    findOne(@Param('id') id: string): string {
        return `This action returns a course with ID: ${id}`;
    }

    //@HttpCode(204)
    @Post()
    create(@Body() body) {
        return body;
    }
}
