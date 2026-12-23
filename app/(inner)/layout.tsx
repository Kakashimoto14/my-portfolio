export default function InnerLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="page fit:min-h-0 fit:pb-6 flex flex-1 flex-col pt-6 pb-10 lg:pt-5">{children}</div>;
}
