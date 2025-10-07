// import { useParams } from 'next/navigation';

// export default function IdPage() {
//   const params = useParams();
//   const id = params.id;

//   return <h1>Dashboard → ID: {id}</h1>;
// }

export default function IdPage({ params }: { params: { id: string } }) {
  const id = params.id;

  return <h1>Dashboard → ID: {id}</h1>;
}
