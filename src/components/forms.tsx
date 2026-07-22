import { useState, useEffect, useId } from "react";
import { LucideSave, Search } from "lucide-react";
import { Button } from "../ui/button";
import { Field } from "../ui/field";
import { SectionTitle } from "../ui/sectionTitle";
import type { HttpMethod, GetMode } from "../types";
import { WarnBox } from "../ui/warnBox";
import { InfoBox} from "../ui/infoBox";

interface FormsProps {
  httpMethod: HttpMethod;
  loading: boolean;
  onSubmit: (data: Record<string, unknown>) => void;
  onSubmitFile?: (file: File) => void;
  response?: unknown;
  getMode?: GetMode;
}

export function Forms({ httpMethod, loading, onSubmit, onSubmitFile, response, getMode = "id" }: FormsProps) {
  const uploadInputId = useId();
  // GET
  const [getId, setGetId] = useState("");
  const [getPage, setGetPage] = useState("1");
  const [fCoDocumento, setFCoDocumento] = useState("");
  const [fCoPaciente, setFCoPaciente] = useState("");
  const [fSexo, setFSexo] = useState("");
  const [fRacaCor, setFRacaCor] = useState("");
  const [fMunicipio, setFMunicipio] = useState("");
  const [fEstado, setFEstado] = useState("");
  const [fIdade, setFIdade] = useState("");
  const [fEstabelecimento, setFEstabelecimento] = useState("");
  const [fVacina, setFVacina] = useState("");
  const [fDataVacina, setFDataVacina] = useState("");
  const [fDose, setFDose] = useState("");
  const [fLocalAplicacao, setFLocalAplicacao] = useState("");
  const [fViaAdministracao, setFViaAdministracao] = useState("");
  const [fLoteVacina, setFLoteVacina] = useState("");
  const [fFabricante, setFFabricante] = useState("");
  const [fEstrategia, setFEstrategia] = useState("");
  const [fOrigemRegistro, setFOrigemRegistro] = useState("");

  // POST
  const [coDocumento, setCoDocumento] = useState("");
  const [coPaciente, setCoPaciente] = useState("");
  const [sexo, setSexo] = useState("");
  const [racaCor, setRacaCor] = useState("");
  const [municipio, setMunicipio] = useState("");
  const [estado, setEstado] = useState("");
  const [idade, setIdade] = useState("");
  const [estabelecimento, setEstabelecimento] = useState("");
  const [vacina, setVacina] = useState("");
  const [dataVacina, setDataVacina] = useState("");
  const [dose, setDose] = useState("");
  const [localAplicacao, setLocalAplicacao] = useState("");
  const [viaAdministracao, setViaAdministracao] = useState("");
  const [loteVacina, setLoteVacina] = useState("");
  const [fabricante, setFabricante] = useState("");
  const [estrategia, setEstrategia] = useState("");
  const [origemRegistro, setOrigemRegistro] = useState("");

  // PUT
  const [putId, setPutId] = useState("");
  const [putCoDocumento, setPutCoDocumento] = useState("");
  const [putCoPaciente, setPutCoPaciente] = useState("");
  const [putSexo, setPutSexo] = useState("");
  const [putRacaCor, setPutRacaCor] = useState("");
  const [putMunicipio, setPutMunicipio] = useState("");
  const [putEstado, setPutEstado] = useState("");
  const [putIdade, setPutIdade] = useState("");
  const [putEstabelecimento, setPutEstabelecimento] = useState("");
  const [putVacina, setPutVacina] = useState("");
  const [putDataVacina, setPutDataVacina] = useState("");
  const [putDose, setPutDose] = useState("");
  const [putLocalAplicacao, setPutLocalAplicacao] = useState("");
  const [putViaAdministracao, setPutViaAdministracao] = useState("");
  const [putLoteVacina, setPutLoteVacina] = useState("");
  const [putFabricante, setPutFabricante] = useState("");
  const [putEstrategia, setPutEstrategia] = useState("");
  const [putOrigemRegistro, setPutOrigemRegistro] = useState("");

  // DELETE
  const [deleteId, setDeleteId] = useState("");
  const [motivo, setMotivo] = useState("");
  const [confirmar, setConfirmar] = useState("");

  // validadores
  const isInteger = (v: string) => /^[0-9]+$/.test(v || "");
  const isNonEmpty = (v: string) => typeof v === "string" && v.trim().length > 0;
  const safeParseInt = (v: string) => {
    const n = parseInt(v as string, 10);
    return Number.isNaN(n) ? undefined : n;
  };

  // when parent performs GET by id, `response` will contain payload; populate PUT fields
  useEffect(() => {
    if (httpMethod !== "PUT") return;
    const res: any = response as any;
    if (!res) return;
    const payload = res.data ?? res;
    if (!payload) return;
    setPutId(payload.id ? String(payload.id) : "");
    setPutCoDocumento(payload.coDocumento ?? "");
    setPutCoPaciente(payload.coPaciente ?? "");
    setPutSexo(payload.sexo ?? "");
    setPutRacaCor(payload.racaCor ?? "");
    setPutMunicipio(payload.municipio ?? "");
    setPutEstado(payload.estado ?? "");
    setPutIdade(payload.idade !== undefined ? String(payload.idade) : "");
    setPutEstabelecimento(payload.estabelecimento ?? "");
    setPutVacina(payload.vacina ?? "");
    setPutDataVacina(payload.dataVacina ?? "");
    setPutDose(payload.dose ?? "");
    setPutLocalAplicacao(payload.localAplicacao ?? "");
    setPutViaAdministracao(payload.viaAdministracao ?? "");
    setPutLoteVacina(payload.loteVacina ?? "");
    setPutFabricante(payload.fabricante ?? "");
    setPutEstrategia(payload.estrategia ?? "");
    setPutOrigemRegistro(payload.origemRegistro ?? "");
  }, [response]);

  return (
    <>
      {httpMethod === "GET" && (
        <section className="flex flex-col gap-5" role="form" aria-label="Formulário de busca" aria-busy={loading}>
          <SectionTitle>Parametros de Busca</SectionTitle>
          <InfoBox>
            {getMode === "id" && <>O campo Id da Vacinação é obrigatório. Informe o valor e pressione Buscar.</>}
            {getMode === "todos" && <>Busca todas as vacinações com paginação. Informe a página desejada (padrão: 1).</>}
            {getMode === "filtros" && <>Informe um ou mais campos para filtrar. Todos os campos são opcionais.</>}
          </InfoBox>

          {getMode === "id" && (
            <div className="flex gap-2.5 mb-6" role="group" aria-label="Busca por ID da vacinação">
              <Field
                label="Id da Vacinação"
                placeholder="Número inteiro"
                className="flex-1"
                value={getId}
                onChange={setGetId}
                required
              />
              <div className="flex items-end">
                <Button
                  label="Buscar"
                  colorClass="bg-green-700 hover:bg-green-800"
                  onClick={() => onSubmit({ id: getId })}
                  icon={Search}
                  disabled={loading || !isInteger(getId)}
                />
              </div>
            </div>
          )}

          {getMode === "todos" && (
            <div className="flex gap-2.5 mb-6" role="group" aria-label="Busca paginada de vacinações">
              <Field
                label="Página"
                placeholder="1"
                type="number"
                className="flex-1"
                value={getPage}
                onChange={setGetPage}
              />
              <div className="flex items-end">
                <Button
                  label="Buscar"
                  colorClass="bg-green-700 hover:bg-green-800"
                  onClick={() => onSubmit({ page: getPage || "1", limit: "10" })}
                  icon={Search}
                  disabled={loading}
                />
              </div>
            </div>
          )}

          {getMode === "filtros" && (
            <section role="group" aria-label="Busca por filtros opcionais">
              <div className="grid grid-cols-2 gap-2.5 mb-4">
                <Field label="Nº Documento" placeholder="String" value={fCoDocumento} onChange={setFCoDocumento} />
                <Field label="Cód. Paciente" placeholder="String" value={fCoPaciente} onChange={setFCoPaciente} />
                <Field label="Sexo" placeholder="String" value={fSexo} onChange={setFSexo} />
                <Field label="Raça/Cor" placeholder="String" value={fRacaCor} onChange={setFRacaCor} />
                <Field label="Município" placeholder="String" value={fMunicipio} onChange={setFMunicipio} />
                <Field label="Estado" placeholder="String" value={fEstado} onChange={setFEstado} />
                <Field label="Idade" placeholder="Número inteiro" type="number" value={fIdade} onChange={setFIdade} />
                <Field label="Estabelecimento" placeholder="String" value={fEstabelecimento} onChange={setFEstabelecimento} />
                <Field label="Vacina" placeholder="String" value={fVacina} onChange={setFVacina} />
                <Field label="Data da Vacina" placeholder="YYYY-MM-DD" type="date" value={fDataVacina} onChange={setFDataVacina} />
                <Field label="Dose" placeholder="String" value={fDose} onChange={setFDose} />
                <Field label="Local de Aplicação" placeholder="String" value={fLocalAplicacao} onChange={setFLocalAplicacao} />
                <Field label="Via de Administração" placeholder="String" value={fViaAdministracao} onChange={setFViaAdministracao} />
                <Field label="Lote da Vacina" placeholder="String" value={fLoteVacina} onChange={setFLoteVacina} />
                <Field label="Fabricante" placeholder="String" value={fFabricante} onChange={setFFabricante} />
                <Field label="Estratégia" placeholder="String" value={fEstrategia} onChange={setFEstrategia} />
                <Field label="Origem do Registro" placeholder="String" value={fOrigemRegistro} onChange={setFOrigemRegistro} />
              </div>
              <div className="flex justify-end mb-6">
                <Button
                  label="Buscar"
                  colorClass="bg-green-700 hover:bg-green-800"
                  onClick={() => onSubmit({
                    coDocumento: fCoDocumento || undefined,
                    coPaciente: fCoPaciente || undefined,
                    sexo: fSexo || undefined,
                    racaCor: fRacaCor || undefined,
                    municipio: fMunicipio || undefined,
                    estado: fEstado || undefined,
                    idade: fIdade || undefined,
                    estabelecimento: fEstabelecimento || undefined,
                    vacina: fVacina || undefined,
                    dataVacina: fDataVacina || undefined,
                    dose: fDose || undefined,
                    localAplicacao: fLocalAplicacao || undefined,
                    viaAdministracao: fViaAdministracao || undefined,
                    loteVacina: fLoteVacina || undefined,
                    fabricante: fFabricante || undefined,
                    estrategia: fEstrategia || undefined,
                    origemRegistro: fOrigemRegistro || undefined,
                  })}
                  icon={Search}
                  disabled={loading}
                />
              </div>
            </section>
          )}
        </section>
      )}

      {httpMethod === "POST" && (
        <section role="form" aria-label="Formulário de cadastro de vacinação" aria-busy={loading}>
          <SectionTitle>Adicionar Nova Vacinação</SectionTitle>

          <p className="text-[12px] text-slate-600 mb-4">
            Os campos marcados com <span className="text-red-700 font-bold" aria-hidden="true">*</span> são obrigatórios.
          </p>

          {/* Modo manual */}
          <div className="grid grid-cols-2 gap-3.5 mb-4">
            <Field label="Nº Documento" placeholder="String" value={coDocumento} onChange={setCoDocumento} required />
            <Field label="Cód. Paciente" placeholder="String" value={coPaciente} onChange={setCoPaciente} required />
            <Field label="Sexo" placeholder="String" value={sexo} onChange={setSexo} />
            <Field label="Raça/Cor" placeholder="String" value={racaCor} onChange={setRacaCor} />
            <Field label="Município" placeholder="String" value={municipio} onChange={setMunicipio} />
            <Field label="Estado" placeholder="String" value={estado} onChange={setEstado} />
            <Field label="Idade" placeholder="Número inteiro" type="number" value={idade} onChange={setIdade} />
            <Field label="Estabelecimento" placeholder="String" value={estabelecimento} onChange={setEstabelecimento} />
            <Field label="Vacina" placeholder="String" value={vacina} onChange={setVacina} required />
            <Field label="Data da Vacina" placeholder="YYYY-MM-DD" type="date" value={dataVacina} onChange={setDataVacina} required />
            <Field label="Dose" placeholder="String" value={dose} onChange={setDose} required />
            <Field label="Local de Aplicação" placeholder="String" value={localAplicacao} onChange={setLocalAplicacao} />
            <Field label="Via de Administração" placeholder="String" value={viaAdministracao} onChange={setViaAdministracao} />
            <Field label="Lote da Vacina" placeholder="String" value={loteVacina} onChange={setLoteVacina} />
            <Field label="Fabricante" placeholder="String" value={fabricante} onChange={setFabricante} />
            <Field label="Estratégia" placeholder="String" value={estrategia} onChange={setEstrategia} />
            <Field label="Origem do Registro" placeholder="String" value={origemRegistro} onChange={setOrigemRegistro} />
          </div>
          <div className="flex items-center justify-between mb-5">
            <Button
              label="Cadastrar Vacinação"
              colorClass="bg-blue-800 hover:bg-blue-900"
              onClick={() => onSubmit({
                coDocumento, coPaciente, sexo, racaCor, municipio, estado,
                idade: safeParseInt(idade), estabelecimento, vacina, dataVacina,
                dose, localAplicacao, viaAdministracao, loteVacina, fabricante,
                estrategia, origemRegistro,
              })}
              disabled={loading || !isNonEmpty(coDocumento) || !isNonEmpty(coPaciente) || !isNonEmpty(vacina) || !isNonEmpty(dataVacina) || !isNonEmpty(dose)}
            />
          </div>

          {/* Separador */}
          <div className="flex items-center gap-3 my-2">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-[11px] text-slate-600 uppercase tracking-widest font-medium">ou via arquivo</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          {/* Upload JSON / CSV */}
          <div className="mt-3">
            <label htmlFor={uploadInputId} className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
              Importar arquivo JSON ou CSV
            </label>
            <input
              id={uploadInputId}
              type="file"
              accept=".json,.csv"
              disabled={loading}
              aria-describedby="upload-arquivo-ajuda"
              className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-800 hover:file:bg-blue-100 disabled:opacity-50 disabled:cursor-not-allowed"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) onSubmitFile?.(file);
              }}
            />
            <p id="upload-arquivo-ajuda" className="sr-only">
              Selecione um arquivo no formato JSON ou CSV para importação em lote.
            </p>
          </div>
        </section>
      )}

      {httpMethod === "PUT" && (
        <section role="form" aria-label="Formulário de atualização de vacinação" aria-busy={loading}>
          <SectionTitle>Atualizar Vacinação</SectionTitle>
          <div className="flex gap-2.5 mb-5 items-end">
            <Field
              label="ID da Vacinação"
              placeholder="Número inteiro"
              className="flex-1"
              value={putId}
              onChange={setPutId}
            />
            <Button
              label="Buscar"
              colorClass="bg-amber-700 hover:bg-amber-800"
              onClick={() => onSubmit({ id: putId })}
              icon={Search}
              disabled={loading || !isInteger(putId)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3.5 mb-4">
            <Field label="Nº Documento" placeholder="String" value={putCoDocumento} onChange={setPutCoDocumento} />
            <Field label="Cód. Paciente" placeholder="String" value={putCoPaciente} onChange={setPutCoPaciente} />
            <Field label="Sexo" placeholder="String" value={putSexo} onChange={setPutSexo} />
            <Field label="Raça/Cor" placeholder="String" value={putRacaCor} onChange={setPutRacaCor} />
            <Field label="Município" placeholder="String" value={putMunicipio} onChange={setPutMunicipio} />
            <Field label="Estado" placeholder="String" value={putEstado} onChange={setPutEstado} />
            <Field label="Idade" placeholder="Número inteiro" type="number" value={putIdade} onChange={setPutIdade} />
            <Field label="Estabelecimento" placeholder="String" value={putEstabelecimento} onChange={setPutEstabelecimento} />
            <Field label="Vacina" placeholder="String" value={putVacina} onChange={setPutVacina} />
            <Field label="Data da Vacina" placeholder="YYYY-MM-DD" type="date" value={putDataVacina} onChange={setPutDataVacina} />
            <Field label="Dose" placeholder="String" value={putDose} onChange={setPutDose} />
            <Field label="Local de Aplicação" placeholder="String" value={putLocalAplicacao} onChange={setPutLocalAplicacao} />
            <Field label="Via de Administração" placeholder="String" value={putViaAdministracao} onChange={setPutViaAdministracao} />
            <Field label="Lote da Vacina" placeholder="String" value={putLoteVacina} onChange={setPutLoteVacina} />
            <Field label="Fabricante" placeholder="String" value={putFabricante} onChange={setPutFabricante} />
            <Field label="Estratégia" placeholder="String" value={putEstrategia} onChange={setPutEstrategia} />
            <Field label="Origem do Registro" placeholder="String" value={putOrigemRegistro} onChange={setPutOrigemRegistro} />
          </div>
          <Button
            label="Atualizar Vacinação"
            colorClass="bg-amber-600 hover:bg-amber-700"
            icon={LucideSave}
            onClick={() => onSubmit({
              id: putId, coDocumento: putCoDocumento, coPaciente: putCoPaciente,
              sexo: putSexo, racaCor: putRacaCor, municipio: putMunicipio,
              estado: putEstado, idade: safeParseInt(putIdade), estabelecimento: putEstabelecimento,
              vacina: putVacina, dataVacina: putDataVacina, dose: putDose,
              localAplicacao: putLocalAplicacao, viaAdministracao: putViaAdministracao,
              loteVacina: putLoteVacina, fabricante: putFabricante,
              estrategia: putEstrategia, origemRegistro: putOrigemRegistro,
            })}
            disabled={loading || !isInteger(putId)}
          />
        </section>
      )}

      {httpMethod === "DELETE" && (
        <section role="form" aria-label="Formulário de exclusão de vacinação" aria-busy={loading}>
          <SectionTitle>Excluir Vacinação</SectionTitle>
          <WarnBox>
            Ação irreversível. Este registro será excluído permanentemente do
            sistema SUS. Certifique-se de que não há prontuários ou atendimentos
            vinculados ao paciente antes de continuar.
          </WarnBox>
          <div className="grid grid-cols-2 gap-3.5 mb-4">
            <Field label="ID do Vacinacao" placeholder="Numero inteiro" value={deleteId} onChange={setDeleteId} required />
          </div>
          <Field
            label="Motivo da exclusão"
            options={["Erro na vacinação", "Cadastro duplicado", "Erro de cadastro", "Solicitação judicial"]}
            className="mb-4"
            value={motivo}
            onChange={setMotivo}
            required
          />
          <Field
            label='Digite "CONFIRMAR" para prosseguir'
            placeholder="CONFIRMAR"
            className="mb-5"
            value={confirmar}
            onChange={setConfirmar}
            required
          />
          <Button
            label="Excluir Vacinação"
            colorClass="bg-red-600 hover:bg-red-700"
            onClick={() => onSubmit({ id: deleteId, motivo, confirmar })}
            disabled={loading || confirmar !== "CONFIRMAR" || !isInteger(deleteId)}
          />
        </section>
      )}
    </>
  );
}
