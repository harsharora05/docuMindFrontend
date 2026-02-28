export default function ChatEmptyState() {
    return (
        <div className="flex flex-1 flex-col items-center justify-center text-center px-6 sm:px-8">
            <div className="mb-6 rounded-2xl border border-zinc-700/50 bg-zinc-800/30 p-6">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-lime-500/10 border border-lime-500/20">
                    <svg className="h-7 w-7 text-lime-50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                    </svg>
                </div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-medium text-white mb-2">
                    Ask your documents anything
                </h1>
                <p className="text-sm text-zinc-400 max-w-sm mx-auto">
                    Answers are grounded in your uploaded files. Try a question about your PDF.
                </p>
            </div>
        </div>
    );
}

