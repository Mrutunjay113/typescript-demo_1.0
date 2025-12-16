type ButtonProps= {
    backgroundColor: string;
    fontSize: number;
}



export default function Button( {
    backgroundColor,
    fontSize,
}: ButtonProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
     <button className="bg-blue-500 text-white rounded px-4 py-2 ">
      Click me
     </button>
    </div>
  );
}