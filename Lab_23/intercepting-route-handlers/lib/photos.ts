export interface PhotoItem {
  id: string;
  title: string;
  description: string;
  color: string;
}

export const PHOTOS: PhotoItem[] = [
  {
    id: "1",
    title: "App Router Architecture",
    description: "Server Components, nested layouts, and streaming.",
    color: "bg-blue-600",
  },
  {
    id: "2",
    title: "Intercepting Routes",
    description: "Show a modal on soft navigation while keeping a shareable URL.",
    color: "bg-emerald-600",
  },
  {
    id: "3",
    title: "REST Route Handlers",
    description: "Handle GET, POST, PUT, DELETE requests in app/api/*/route.ts.",
    color: "bg-violet-600",
  },
];
