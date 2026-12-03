import {
    BadRequestException,
    Body,
    Controller,
    Delete,
    Get,
    Logger,
    Param,
    Post,
    Put,
    Query,
    UploadedFile,
    UseInterceptors,
    UsePipes,
    ValidationPipe,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { CreatePlayerDto } from './dtos/createPlayer.dto';
import { UpdatePlayerDto } from './dtos/updatePlayer.dto';
import { ValidationParamsPipe } from '../common/pipes/validation-params.pipe';
import { FileInterceptor } from '@nestjs/platform-express';
import type { File } from '../common/interfaces/file.interface';
import { PlayersService } from './players.service';

@Controller('jogadores')
export class PlayersController {
    private logger = new Logger(PlayersController.name);

    constructor(private playersService: PlayersService) {}

    @Post()
    @UsePipes(ValidationPipe)
    async createPlayer(@Body() createPlayerDto: CreatePlayerDto) {
        this.logger.log(`criarJogadorDto: ${JSON.stringify(createPlayerDto)}`);

        await this.playersService.createPlayer(createPlayerDto);
    }

    @Post('/:_id/upload')
    @UseInterceptors(FileInterceptor('file'))
    async uploadFile(@UploadedFile() file: File, @Param('_id') _id: string) {
        return await this.playersService.uploadFile(file, _id);
    }

    @Get()
    findPlayers(@Query('idJogador') _id: string): Observable<any> {
        return this.playersService.findPlayers(_id);
    }

    @Put('/:_id')
    @UsePipes(ValidationPipe)
    async updatePlayer(
        @Body() updatePlayerDto: UpdatePlayerDto,
        @Param('_id', ValidationParamsPipe) _id: string,
    ) {
        await this.playersService.updatePlayer(updatePlayerDto, _id);
    }

    @Delete('/:_id')
    async deletePlayer(@Param('_id', ValidationParamsPipe) _id: string) {
        await this.playersService.deletePlayer(_id);
    }
}
