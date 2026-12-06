import { findResourceEntry, MockRecord } from "./mockData";

export interface FetchResult<T> {
  source: "mockapi.io" | "local-mock";
  endpoint: string;
  data: T | null;
}

export async function getAllFromMockApi(
  resource: string
): Promise<FetchResult<MockRecord[]>> {
  const baseUrl = process.env.MOCKAPI_BASE_URL?.trim().replace(/\/+$/, "");

  if (baseUrl) {
    const endpoint = `${baseUrl}/${resource}`;
    const res = await fetch(endpoint, { cache: "no-store" });
    if (res.ok) {
      const data = (await res.json()) as MockRecord[];
      return { source: "mockapi.io", endpoint, data };
    }
  }

  const entry = findResourceEntry(resource);
  return {
    source: "local-mock",
    endpoint: `/api/mock/${resource}`,
    data: entry ? entry.records : null,
  };
}

export async function getByIdFromMockApi(
  resource: string,
  id: string
): Promise<FetchResult<MockRecord>> {
  const baseUrl = process.env.MOCKAPI_BASE_URL?.trim().replace(/\/+$/, "");

  if (baseUrl) {
    const endpoint = `${baseUrl}/${resource}/${id}`;
    const res = await fetch(endpoint, { cache: "no-store" });
    if (res.ok) {
      const data = (await res.json()) as MockRecord;
      return { source: "mockapi.io", endpoint, data };
    }
  }

  const entry = findResourceEntry(resource);
  const record = entry?.records.find((item) => String(item.id) === String(id)) ?? null;
  return {
    source: "local-mock",
    endpoint: `/api/mock/${resource}/${id}`,
    data: record,
  };
}
