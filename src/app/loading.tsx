export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-accent animate-bounce [animation-delay:0s]" />
        <span className="h-2 w-2 rounded-full bg-accent animate-bounce [animation-delay:0.15s]" />
        <span className="h-2 w-2 rounded-full bg-accent animate-bounce [animation-delay:0.3s]" />
      </div>
    </div>
  );
}
