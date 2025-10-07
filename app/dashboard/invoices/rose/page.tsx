"use client"

import { useParams } from 'next/navigation';

export default function IdPage() {
  const params = useParams();
  const rose = params.rose; 

  return <h1>Dashboard → ID: {rose}</h1>;
}