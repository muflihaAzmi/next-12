 
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full w-full p-10 bg-slate-200">
        {children}
    </div>
  );
}