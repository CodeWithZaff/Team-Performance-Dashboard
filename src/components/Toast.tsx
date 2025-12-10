export default function Toast({ message }: { message: string | null }) {
  if (!message) return null;

  return (
    <div className="fixed top-6 right-6 z-50">
      <div className="bg-black/80 text-white px-4 py-2 rounded-lg shadow-lg">
        {message}
      </div>
    </div>
  );
}
