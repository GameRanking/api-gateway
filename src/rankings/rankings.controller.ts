import { Controller, Get, Query } from '@nestjs/common';
import { RankingsService } from './rankings.service';

@Controller('rankings')
export class RankingsController {
    constructor(private rankingsService: RankingsService) {}

    @Get()
    findRankings(
        @Query('idCategoria') idCategory: string,
        @Query('dataRef') dateRef: string,
    ) {
        return this.rankingsService.findRankings(idCategory, dateRef);
    }
}
