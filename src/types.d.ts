/// <reference types="react/client" />


export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'
export type GetMode = 'id' | 'todos' | 'filtros'

export type ImuniData = {
    id: string;
    coDocumento: string;
    coPaciente: string;
    sexo: string;
    racaCor: string;
    municipio: string;
    estado: string;
    idade: number;
    estabelecimento: string;
    vacina: string;
    dataVacina: string;
    dose: string;
    localAplicacao: string;
    viaAdministracao: string;
    loteVacina: string;
    fabricante: string;
    estrategia: string;
    origemRegistro: string;
}

export type PaginatedResponse = {
    data: ImuniData[];
    page: number;
    limit: number;
    total?: number;
}

export type VacinacaoParams = {
    id?: string;
    page?: string | number;
    coDocumento?: string;
    coPaciente?: string;
    sexo?: string;
    racaCor?: string;
    municipio?: string;
    estado?: string;
    idade?: string;
    estabelecimento?: string;
    vacina?: string;
    dataVacina?: string;
    dose?: string;
    localAplicacao?: string;
    viaAdministracao?: string;
    loteVacina?: string;
    fabricante?: string;
    estrategia?: string;
    origemRegistro?: string;
}
