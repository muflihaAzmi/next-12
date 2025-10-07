'use client'

export default function slug({ params }: { params: { slug: string } }) {
  const slug = params.slug;
  console.log("===========", params);
  return <h1 className="bg-red-500 sm:bg-slate-400">Dashboard → ID: {slug}</h1>;
}
