"use client";

export default function Top({children}:{ children: React.ReactNode } ) {
  console.log("================ Page compoent");
  return (
    <div>
      <h1>Hello World</h1>
        {children}
    </div>
  );
}