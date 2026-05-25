import { imunidataApi } from "../api/axios-config";
import { Notifications } from "../components/notifications";
import type { VacinacaoParams } from "../types";

export const checkChatHealth = async() =>{
    try {
    const response = await imunidataApi.get('/healthz');
    return { data: response.data, status: response.status };
    } catch(error: any){
        console.error("API fora do ar:", error)
        Notifications("error", "API fora do ar", error.message);
        throw error;
    }
}

// POST normal para enviar o body da requisição, sem arquivo

export const postBodyRequest = async( body: any) => {
    try {
        const response = await imunidataApi.post('/vacinacao', body);
        return { data: response.data, status: response.status };
    }
    catch(error: any){
        console.error("Erro ao enviar a requisição:", error);
        Notifications("error", "Erro ao enviar a requisição", error.message);
        throw error;
    }
}

// POST /vacinacao/file para enviar um arquivo CSV com múltiplos registros de vacinação de uma vez só
export const postBodyCSVFileRequest = async(file: File) => {
    try {
        const uploadFile = new FormData();
        uploadFile.append('file', file);

        const response = await imunidataApi.post('/vacinacao/upload', uploadFile, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return { data: response.data, status: response.status };
    } catch(error: any){
        console.error("Erro ao enviar o arquivo CSV:", error);
        Notifications("error", "Erro ao enviar o arquivo CSV", error.message);
        throw error;
    }
}

// POST /para json de uma vez

export const postBodyFileRequest = async(file: File) => {
    try {
        const fileContent = await readFileAsText(file);
        let registros: any[] = [];

        if (file.name.endsWith('.json')) {
            const parsed = JSON.parse(fileContent);
            registros = Array.isArray(parsed) ? parsed : [parsed];
        } else if (file.name.endsWith('.csv')) {
            registros = parseCSV(fileContent);
        } else {
            throw new Error("Formato de arquivo não suportado. Use apenas .json ou .csv");
        }

        if (registros.length === 0) {
            throw new Error("Nenhum registro encontrado no arquivo.");
        }

        let sucessos = 0;
        let erros = 0;

        // Envia registro por registro sequencialmente (ou use Promise.all se o backend aguentar concorrência)
        for (const registro of registros) {
            try {
                // Ajustes finos de mapeamento vindos do arquivo, se necessário:
                // Ex: Garantir que 'município' com acento vire 'municipio' se o arquivo vier errado
                const payload = { ...registro };
                if (payload.hasOwnProperty('município')) {
                    payload.municipio = payload['município'];
                    delete payload['município'];
                }
                
                // Tratar data para garantir formato YYYY-MM-DD (LocalDate do backend)
                if (payload.dataVacina && typeof payload.dataVacina === 'string') {
                    payload.dataVacina = payload.dataVacina.split('T')[0];
                }

                await postBodyRequest(payload);
                sucessos++;
            } catch (err) {
                console.error("Erro ao processar registro individual:", registro, err);
                erros++;
            }
        }

        Notifications("success", "Processamento de arquivo concluído", `Sucesso: ${sucessos}, Erros: ${erros}`);
        return { data: { sucessos, erros }, status: erros === 0 ? 200 : 207 };

    } catch(error: any){
        console.error("Erro ao processar e enviar o arquivo:", error);
        Notifications("error", "Erro ao processar arquivo", error.message);
        throw error;
    }
}

// Auxiliar para ler o arquivo como texto usando FileReader API
const readFileAsText = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = () => reject(reader.error);
        reader.readAsText(file);
    });
};

// Auxiliar simples para parsear CSV (assume primeira linha como cabeçalho)
const parseCSV = (text: string): any[] => {
    const lines = text.split(/\r?\n/).filter(line => line.trim() !== "");
    if (lines.length < 2) return [];

    // Detecta o separador mais provável (vírgula ou ponto e vírgula)
    const headerLine = lines[0];
    const separator = headerLine.includes(';') ? ';' : ',';
    
    // Limpa e formata os cabeçalhos (removendo aspas extras se houver)
    const headers = headerLine.split(separator).map(h => h.trim().replace(/^["']|["']$/g, ''));

    return lines.slice(1).map(line => {
        const values = line.split(separator).map(v => v.trim().replace(/^["']|["']$/g, ''));
        const obj: Record<string, any> = {};
        headers.forEach((header, index) => {
            obj[header] = values[index] || "";
        });
        return obj;
    });
};

// GET /vacinacao/{id}  |  GET /vacinacao?page=N  |  GET /vacinacao?campo=valor...


export const getVacinacaoData = async (params: VacinacaoParams = {}) => {
    try {
        const { id, page, ...filtros } = params;

        // por id
        if (id !== undefined && String(id).trim() !== "") {
            const response = await imunidataApi.get(`/vacinacao/${encodeURIComponent(String(id))}`);
            const payload = Array.isArray(response.data)
                ? (response.data.length ? response.data[0] : null)
                : response.data;
            return { data: payload, status: response.status };
        }

        // paginado ou filtrado
        const query: Record<string, string> = {};
        if (page !== undefined && String(page).trim() !== "") query.page = String(page);
        Object.entries(filtros).forEach(([k, v]) => {
            if (v !== undefined && String(v).trim() !== "") query[k] = String(v);
        });

        const queryString = new URLSearchParams(query).toString();
        const url = queryString ? `/vacinacao?${queryString}` : `/vacinacao`;

        const response = await imunidataApi.get(url);
        return { data: response.data, status: response.status };
    } catch (error: any) {
        console.error("Erro ao buscar os dados de vacinação:", error);
        Notifications("error", "Erro ao buscar os dados de vacinação", error.message);
        throw error;
    }
};

// PUT /vacinacao?$id para atualizar os dados de vacinação

export const putVacinacaoData = async(id: string, body: any) => {
    try {
        const response = await imunidataApi.put(`/vacinacao/${encodeURIComponent(String(id))}`, body);
        return { data: response.data, status: response.status };
    }
    catch(error: any){
        console.error("Erro ao atualizar os dados de vacinação:", error);
        Notifications("error", "Erro ao atualizar os dados de vacinação", error.message);
        throw error;
    }
}

// DELETE /vacinacao?$id para deletar os dados de vacinação

export const deleteVacinacaoData = async(id: string) => {
    try {
        const response = await imunidataApi.delete(`/vacinacao/${encodeURIComponent(String(id))}`);
        return { data: response.data, status: response.status };
    }
    catch(error: any){
        console.error("Erro ao deletar os dados de vacinação:", error);
        Notifications("error", "Erro ao deletar os dados de vacinação", error.message);
        throw error;
    }
}

