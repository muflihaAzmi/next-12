"use client";

import { ErrorBoundary } from "react-error-boundary";
import React, { useEffect, useState } from "react";

function BuggyComponent() {
  const [throwError, setThrowError] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setThrowError(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (throwError) {
    throw new Error("Oops! Error happened!");
  }

  return <p> Everything fine</p>;
}

// export default BuggyComponent;

function pages() {
  return (
    <ErrorBoundary fallback={<p>some thing went wrong</p>}>
      <BuggyComponent /> 
    </ErrorBoundary>
  );
}

export default pages;
