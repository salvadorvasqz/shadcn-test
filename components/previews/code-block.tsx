export function CodeBlock({ code }: Readonly<{ code: string }>) {
  return (
    <pre className="overflow-x-auto bg-black text-white text-sm p-4 rounded-b-lg">
      <code>{code}</code>
    </pre>
  );
}
