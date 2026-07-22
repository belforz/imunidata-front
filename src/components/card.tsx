import { useState } from "react";
import type { HttpMethod, GetMode } from "../types";
import { Forms } from "./forms";
import { ResponseArea } from "../ui/responseArea";
import { useImuniDataApi } from "../hooks/useImuniDataApi";

interface CardProps {
  httpMethod: HttpMethod;
  getMode?: GetMode;
}

export function Card({ httpMethod, getMode = "id" }: CardProps) {
  const { loading, response, error, search, create, createWithFile, update, deleteData } = useImuniDataApi();
  const [formKey, setFormKey] = useState(0);
  const resetForm = () => setFormKey(k => k + 1);

  function handleSubmit(data: Record<string, unknown>) {
    if (httpMethod === "GET") {
      const { id, page, ...filtros } = data as Record<string, string>;
      search({ id: id || undefined, page: page || undefined, ...filtros });
    } else if (httpMethod === "POST") {
      create(data, resetForm);
    } else if (httpMethod === "PUT") {
      // if payload is only { id } treat as a GET by id to prefill the form
      const keys = Object.keys(data).filter((k) => data[k] !== undefined && data[k] !== "");
      if (keys.length === 1 && keys[0] === "id") {
        search({ id: data.id as string });
        return;
      }
      update(data.id as string, data, resetForm);
    } else if (httpMethod === "DELETE") {
      deleteData(data.id as string);
    }
  }

  return (
    <>
      <section role="region" aria-label="Formulário de operação da API">
        <Forms key={formKey} httpMethod={httpMethod} loading={loading} onSubmit={handleSubmit} onSubmitFile={createWithFile} getMode={getMode} response={response} />
      </section>
      <section role="region" aria-label="Resultado da operação">
        <ResponseArea response={response} loading={loading} error={error} />
      </section>
    </>
  );
}
