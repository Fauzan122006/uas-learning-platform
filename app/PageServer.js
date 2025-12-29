import HomePage from './HomeClient';
import { getAllMaterials } from '@/lib/markdown';

export default async function Page() {
  const materials = getAllMaterials();
  
  return <HomePage materials={materials} />;
}
