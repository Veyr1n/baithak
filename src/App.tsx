import { useRoutes } from 'react-router-dom';

import { appRoutes } from '@/routes/route-config';

export default function App() {
  return useRoutes(appRoutes);
}
