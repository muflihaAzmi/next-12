"use client";

// import { useParams } from "next/navigation";

// export default async function Docs() {
//   const params = useParams();
//   console.log("-----------------", params)
//   return <h1>Docs home page ===</h1>;
// }
export default async function Docs({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  if (slug?.length == 2) {
    return (
      <h1>
        cat {slug[0]}hy{slug[1]}
      </h1>
    );
  } else if (slug?.length == 1) {
    return <h1>cat {slug[0]}</h1>;
  }

  return <h1>=====</h1>;
}
