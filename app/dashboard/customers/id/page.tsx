// export default function Page() {
//   return <p>customer id</p>;
// }
import { Suspense } from "react";

// function SlowComponent() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve(<div className="text-green-600 font-bold">✅ Data Loaded!</div>);
//     }, 2000);
//   });
// }

// export default function HomePage() {
//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-4">Next.js Suspense Example</h1>

     
//       <Suspense fallback={<div className="text-gray-500">Loading...</div>}>
//         {/* @ts-expect-error Async Server Component */}
//         <SlowComponent />
//       </Suspense>
//     </div>
//   );
// }
// app/page.tsx



  async function SlowComponent() {
  await new Promise((res) => setTimeout(res, 12000)); 
  return <div className="text-green-600 font-bold">✅ Data Loaded!</div>;
}

  export default function HomePage() {
  //  new Promise((res) => setTimeout(res, 12000)); 
  return (
    <div className="p-6">
      {/* <h1 className="text-2xl font-bold mb-4">Next.js Suspense Example</h1> */}

{/* {<Suspense fallback={<div className="text-gray-500">Loading...</div>}> */}
       {/* <Suspense> */}
        <SlowComponent />
      {/* </Suspense> */}
    </div>
  );
}
      