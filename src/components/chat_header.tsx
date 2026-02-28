export default function ChatHeader() {
    return (
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-zinc-800 bg-zinc-900/80 backdrop-blur-md shrink-0">
            <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-lime-50 shadow-[0_0_8px_rgba(0,229,113,0.5)]" />
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-zinc-300">
                    RAG Chat
                </p>
            </div>
            <p className="text-xs text-zinc-500">
                docuMind
            </p>
        </div>
    );
}

