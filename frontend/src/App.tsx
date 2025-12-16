import { QueryClientProvider } from '@tanstack/react-query';
import { routeTree } from './routeTree.gen';
import { RouterProvider, createRouter } from '@tanstack/react-router'
import { Toaster } from 'sonner';
import { queryClient } from './api/clients';


const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

export const App = () => {
  return (
    <QueryClientProvider client={ queryClient }>
      <Toaster />
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}

