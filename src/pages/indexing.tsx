import { useEffect } from "react";
import axios from "axios";
import { Loader } from "../components/loader";
import { cn } from "../lib/utils";

type IndexingProps = {
    onFinished?: () => void;
};

function Indexing({ onFinished }: IndexingProps) {
    useEffect(() => {
        const interval = setInterval(async () => {
            const job_id = localStorage.getItem("job_id");
            if (job_id) {
                try {
                    const response = await axios.get(`http://127.0.0.1:8000/result?job_id=${job_id}`);
                    const res = response.data?.result;

                    if (res && res.ok === true) {
                        clearInterval(interval);
                        console.log(res.status);
                        if (onFinished) {
                            onFinished();
                        }
                    }
                } catch (error) {
                    console.error("Error while fetching result:", error);
                }
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [onFinished]);

    return (
        <div className="relative flex flex-col min-h-screen w-full items-center justify-center px-4 sm:px-6 lg:px-8 bg-white dark:bg-black">
            <div
                className={cn(
                    "absolute inset-0",
                    "[background-size:40px_40px]",
                    "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
                    "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
                )}
            />

            <Loader text="Indexing data...."></Loader>
        </div>
    );
}

export default Indexing;

