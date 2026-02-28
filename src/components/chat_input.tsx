import { type FormEvent, useState } from "react";
import SendIcon from "../icons/send_icon";

type ChatInputProps = {
    onSend?: (message: string) => Promise<void> | void;
    disabled?: boolean;
};

export default function ChatInput({ onSend, disabled }: ChatInputProps) {
    const [value, setValue] = useState("");

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (disabled) return;
        const trimmed = value.trim();
        if (!trimmed) return;
        if (onSend) {
            await onSend(trimmed);
        }
        setValue("");
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="border-t border-zinc-800 bg-zinc-900/60 px-4 sm:px-6 py-4 shrink-0"
        >
            <div className="mx-auto max-w-2xl flex items-center gap-2 rounded-2xl border border-zinc-700 bg-zinc-800/50 px-4 py-2.5 focus-within:border-lime-500/40 focus-within:ring-1 focus-within:ring-lime-500/20 transition-colors">
                <input
                    className="flex-1 bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 outline-none border-none"
                    placeholder="Ask a question..."
                    value={value}
                    onChange={(event) => setValue(event.target.value)}
                    disabled={disabled}
                />
                <button
                    type="submit"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime-50 text-zinc-900 hover:bg-lime-50/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Send message"
                    disabled={disabled}
                >
                    <SendIcon className="size-4" />
                </button>
            </div>
        </form>
    );
}

