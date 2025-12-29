import { getAllMaterials } from '@/lib/markdown';
import HomePage from './page-client';

export default async function Page() {
  const materials = getAllMaterials();
  
  return <HomePage materials={materials} />;
}

