// components/previews/component-preview.tsx
import { CodeBlock } from "./code-block";

export function ComponentPreview({
  children,
  code,
}: {
  children: React.ReactNode;
  code: string;
}) {
  return (
    <div className="rounded-lg border">
      <div className="flex justify-center p-6 bg-white">{children}</div>
      <CodeBlock code={code} />
    </div>
  );
}
