import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type CreateFileRequest, type UpdateFileRequest } from "@shared/routes";

export function useFiles() {
  return useQuery({
    queryKey: [api.files.list.path],
    queryFn: async () => {
      const res = await fetch(api.files.list.path, { credentials: "include" });
      if (!res.ok) throw new Error('Failed to fetch files');
      return api.files.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateFile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateFileRequest) => {
      const validated = api.files.create.input.parse(data);
      const res = await fetch(api.files.create.path, {
        method: api.files.create.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.files.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error('Failed to create file');
      }
      return api.files.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.files.list.path] }),
  });
}

export function useUpdateFile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number } & UpdateFileRequest) => {
      const validated = api.files.update.input.parse(updates);
      const url = buildUrl(api.files.update.path, { id });
      const res = await fetch(url, {
        method: api.files.update.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      if (!res.ok) {
        if (res.status === 404) throw new Error('File not found');
        throw new Error('Failed to update file');
      }
      return api.files.update.responses[200].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.files.list.path] }),
  });
}

export function useDeleteFile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.files.delete.path, { id });
      const res = await fetch(url, { 
        method: api.files.delete.method, 
        credentials: "include" 
      });
      if (res.status === 404) throw new Error('File not found');
      if (!res.ok) throw new Error('Failed to delete file');
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.files.list.path] }),
  });
}
