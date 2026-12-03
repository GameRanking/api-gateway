import {
    Controller,
    Post,
    UsePipes,
    ValidationPipe,
    Body,
    Get,
    Query,
    Put,
    Param,
    Delete,
    Logger,
} from '@nestjs/common';
import { CreateChallengeDto } from './dtos/create-challenge.dto';
import { ChallengeStatusValidationPipe } from './pipes/challenge-status-validation.pipe';
import { LinkChallengeMatchDto } from './dtos/link-challenge-match.dto';
import { UpdateChallengeDto } from './dtos/update-challenge.dto';
import { ChallengesService } from './challenges.service';

@Controller('desafios')
export class ChallengesController {
    private readonly logger = new Logger(ChallengesController.name);

    constructor(private challengesService: ChallengesService) {}

    @Post()
    @UsePipes(ValidationPipe)
    async createChallenge(@Body() createChallengeDto: CreateChallengeDto) {
        this.logger.log(
            `criarDesafioDto: ${JSON.stringify(createChallengeDto)}`,
        );

        await this.challengesService.createChallenge(createChallengeDto);
    }

    @Get()
    async findChallenges(@Query('idJogador') idPlayer: string): Promise<any> {
        return await this.challengesService.findChallenges(idPlayer);
    }

    @Put('/:desafio')
    async updateChallenge(
        @Body(ChallengeStatusValidationPipe)
        UpdateChallengeDto: UpdateChallengeDto,
        @Param('desafio') _id: string,
    ) {
        this.challengesService.updateChallenge(UpdateChallengeDto, _id);
    }

    @Post('/:desafio/partida/')
    async linkChallengeToMatch(
        @Body(ValidationPipe) linkChallengeMatchDto: LinkChallengeMatchDto,
        @Param('desafio') _id: string,
    ) {
        await this.challengesService.linkChallengeToMatch(
            linkChallengeMatchDto,
            _id,
        );
    }

    @Delete('/:_id')
    async deleteChallenge(@Param('_id') _id: string) {
        await this.challengesService.deleteChallenge(_id);
    }
}
