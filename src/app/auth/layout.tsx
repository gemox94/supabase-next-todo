interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="w-full h-screen flex justify-center items-center">
      <div className="w-full max-w-[85vw] md:max-w-[450px]">{children}</div>
    </main>
  );
}
