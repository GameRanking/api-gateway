import { Controller, Get, Query } from '@nestjs/common';
import { RankingsService } from './rankings.service';

@Controller('rankings')
export class RankingsController {
    constructor(private rankingsService: RankingsService) {}

    @Get()
    async findRankings(
        @Query('idCategoria') idCategory: string,
        @Query('dataRef') dateRef: string,
    ) {
        return await this.rankingsService.findRankings(idCategory, dateRef);
    }
}
