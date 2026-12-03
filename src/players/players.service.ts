import { BadRequestException, Logger, Injectable } from '@nestjs/common';
import { ClientProxyGameRanking } from '../proxyrmq/client-proxy';
import { Observable } from 'rxjs';
import { CreatePlayerDto } from './dtos/createPlayer.dto';
import { UpdatePlayerDto } from './dtos/updatePlayer.dto';
import type { File } from '../common/interfaces/file.interface';
import { AwsService } from '../aws/aws.service';

@Injectable()
export class PlayersService {
    private logger = new Logger(PlayersService.name);
    private clientAdminBackend;

    constructor(
        private clientProxyGameRanking: ClientProxyGameRanking,
        private awsServicec: AwsService,
    ) {
        this.clientAdminBackend =
            this.clientProxyGameRanking.getClientProxyAdminBackendInstance();
    }

    async createPlayer(createPlayerDto: CreatePlayerDto) {
        this.logger.log(`criarJogadorDto: ${JSON.stringify(createPlayerDto)}`);

        const category = await this.clientAdminBackend.send(
            'consultar-categorias',
            createPlayerDto.category,
        );

        if (category) {
            await this.clientAdminBackend.emit(
                'criar-jogador',
                createPlayerDto,
            );
        } else {
            throw new BadRequestException(`Categoria não cadastrada!`);
        }
    }

    async uploadFile(file: File, _id: string) {
        // verificar se jogador está cadastrado
        const player = await this.clientAdminBackend.send(
            'consultar-jogadores',
            _id,
        );

        if (!player) {
            throw new BadRequestException(`Jogador não encontrado!`);
        }
        // enviar arquivo para o S3 e recuperal a URL de acesso
        const urlPlayerPhoto = await this.awsServicec.uploadFile(file, _id);

        // Atualizar o atributo URL de Jogador
        const updatePlayerDto: Partial<UpdatePlayerDto> = {};
        updatePlayerDto.urlPhoto = urlPlayerPhoto?.url;

        await this.clientAdminBackend.emit('atualizar-jogador', {
            id: _id,
            updatePlayer: updatePlayerDto,
        });

        // retornar o jogador atualizado para o cliente
        return this.clientAdminBackend.send('consultar-jogadores', _id);
    }

    findPlayers(_id: string): Observable<any> {
        return this.clientAdminBackend.send(
            'consultar-jogadores',
            _id ? _id : '',
        );
    }

    async updatePlayer(updatePlayerDto: UpdatePlayerDto, _id: string) {
        const categoria = await this.clientAdminBackend.send(
            'consultar-categorias',
            updatePlayerDto.category,
        );

        if (categoria) {
            await this.clientAdminBackend.emit('atualizar-jogador', {
                id: _id,
                updatePlayer: updatePlayerDto,
            });
        } else {
            throw new BadRequestException(`Categoria não cadastrada!`);
        }
    }

    async deletePlayer(_id: string) {
        await this.clientAdminBackend.emit('deletar-jogador', { _id });
    }
}
