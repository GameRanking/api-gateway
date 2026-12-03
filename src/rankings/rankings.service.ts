import { BadRequestException, Injectable } from '@nestjs/common';
import { ClientProxyGameRanking } from '../proxyrmq/client-proxy';

@Injectable()
export class RankingsService {
    private clientRankingsBackend;
    constructor(private clientProxyGameRanking: ClientProxyGameRanking) {
        this.clientRankingsBackend =
            this.clientProxyGameRanking.getClientProxyRankingsInstance();
    }

    findRankings(idCategory: string, dateRef: string) {
        if (!idCategory) {
            throw new BadRequestException('o id da categoria é obrigatório');
        }

        return this.clientRankingsBackend.send('consultar-rankings', {
            idCategory: idCategory,
            dateRef: dateRef ? dateRef : '',
        });
    }
}
