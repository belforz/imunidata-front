import { imunidataApi } from "../api/axios-config";
import { Notifications } from "../components/notifications";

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

// POST /para csv ou json de uma vez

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
                
                // Tratar data para remover a hora, caso venha completa (para LocalDate do backend)
                if (payload.dataRegistro && typeof payload.dataRegistro === 'string') {
                    payload.dataRegistro = payload.dataRegistro.split('T')[0];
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

// GET /vacinacao  |  GET /vacinacao?vacina=BCG  |  GET /vacinacao?estado=SP

export const getVacinacaoData = async (params: { id?: string; vacina?: string; estado?: string } = {}) => {
    try {
        const id = params?.id ?? undefined;
        const vacina = params?.vacina ?? undefined;
        const estado = params?.estado ?? undefined;

        const hasId = id !== undefined && String(id).trim() !== "";
        const hasVacina = vacina !== undefined && String(vacina).trim() !== "";
        const hasEstado = estado !== undefined && String(estado).trim() !== "";

        // com id
        if (hasId) {
            const response = await imunidataApi.get(`/vacinacao/${encodeURIComponent(String(id))}`);
            const payload = Array.isArray(response.data) ? (response.data.length ? response.data[0] : null) : response.data;
            return { data: payload, status: response.status };
        }

        // sem filtro, get all
        if (!hasVacina && !hasEstado) {
            const response = await imunidataApi.get("/vacinacao");
            return { data: response.data, status: response.status };
        }

        // com filtros opcionais (vacina, estado ou ambos) — sempre construir um único query
        const query: Record<string, string> = {};
        if (hasVacina) query.vacina = String(vacina);
        if (hasEstado) query.estado = String(estado);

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

