import { Injectable } from '@nestjs/common';
import { UpdateCategoryDto } from './dtos/updateCategory.dto';
import { Observable } from 'rxjs';
import { CreateCategoryDto } from './dtos/createCategory.dto';
import { ClientProxyGameRanking } from '../proxyrmq/client-proxy';

@Injectable()
export class CategoriesService {
    private clientAdminBackend;

    constructor(private clientProxyGameRanking: ClientProxyGameRanking) {
        this.clientAdminBackend =
            this.clientProxyGameRanking.getClientProxyAdminBackendInstance();
    }

    createCategory(createCategoryDto: CreateCategoryDto) {
        // por usar o emit do broker, não há necessidade de usar return na função
        this.clientAdminBackend.emit('criar-categoria', createCategoryDto);
    }

    async findCategories(_id: string): Promise<any> {
        // send espera um retorno o um objeto categoria ou um array<Categorias>
        return await this.clientAdminBackend.send(
            'consultar-categorias',
            _id ? _id : '',
        );
    }

    updateCategory(updateCategoryDto: UpdateCategoryDto, _id: string) {
        this.clientAdminBackend.emit('atualizar-categoria', {
            id: _id,
            updateCategory: updateCategoryDto,
        });
    }
}
