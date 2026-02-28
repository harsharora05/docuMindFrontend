import { useState } from "react";
import axios from "axios";
import ChatHeader from "../components/chat_header";
import ChatEmptyState from "../components/chat_empty_state";
import ChatInput from "../components/chat_input";

type Message = {
    id: string;
    role: "user" | "assistant";
    content: string;
};

function Chat() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    async function poll(jobId: string) {
        try {

            const response = await axios.get(`http://127.0.0.1:8000/result?job_id=${jobId}`);
            const res = response.data?.result;

            if (res && res.ok === true) {
                const assistantMessage: Message = {
                    id: Date.now() + "-assistant",
                    role: "assistant",
                    content: res.data,
                };
                setMessages(prev => [...prev, assistantMessage]);
                setIsLoading(false);

                return;
            }

            setTimeout(() => poll(jobId), 1500);
        } catch (error) {
            console.error(error);
        }
    }

    const handleSend = async (text: string) => {
        const collection = localStorage.getItem("collection") || "";
        const userMessage: Message = {
            id: Date.now() + "-user",
            role: "user",
            content: text,
        };
        setMessages((prev) => [...prev, userMessage]);

        try {
            setIsLoading(true);
            const startResponse = await axios.post(
                "http://127.0.0.1:8000/chat",
                null,
                {
                    params: {
                        query: text,
                        collection,
                    },
                }
            );
            const jobId: string = startResponse.data?.job_id;
            console.log(jobId);

            if (!jobId) {
                throw new Error("No job_id returned from chat endpoint");
            }
            localStorage.setItem("job_id", jobId);
            poll(jobId);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="relative z-10 flex h-[100vh] w-[100vw] flex-col overflow-hidden bg-zinc-950 border border-zinc-800 shadow-2xl">
            <ChatHeader />
            {messages.length === 0 ? (
                <ChatEmptyState />
            ) : (
                <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
                    <div className="mx-auto max-w-2xl space-y-4">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                            >
                                <div
                                    className={`
                                        max-w-[85%] sm:max-w-md rounded-2xl px-4 py-3 text-sm leading-relaxed
                                        ${msg.role === "user"
                                            ? "bg-lime-500/20 text-lime-50 border border-lime-500/30 rounded-br-md"
                                            : "bg-zinc-800/80 text-zinc-100 border border-zinc-700 rounded-bl-md"
                                        }
                                    `}
                                >
                                    {msg.content}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="max-w-[85%] sm:max-w-md rounded-2xl rounded-bl-md px-4 py-3 bg-zinc-800/80 border border-zinc-700">
                                    <span className="inline-flex gap-1.5 items-center text-sm text-zinc-400">
                                        <span className="h-2 w-2 rounded-full bg-lime-50 animate-pulse" />
                                        Thinking...
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
            <ChatInput onSend={handleSend} disabled={isLoading} />
        </div>
    );
}

export default Chat;

