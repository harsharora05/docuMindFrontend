import { useState } from "react";
import Upload_card from "../components/upload_card";
import { cn } from "../lib/utils";
import Indexing from "./indexing";

type UploadProps = {
    onIndexingFinished?: () => void;
};

function Upload({ onIndexingFinished }: UploadProps) {
    const [step, setStep] = useState<"upload" | "indexing">("upload");

    if (step === "indexing") {
        return <Indexing onFinished={onIndexingFinished} />;
    }

    return (
        <div className="relative flex flex-col min-h-screen gap-6 w-full items-center justify-center px-4 sm:px-6 lg:px-8 bg-white dark:bg-black">
            <div
                className={cn(
                    "absolute inset-0",
                    "[background-size:40px_40px]",
                    "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
                    "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
                )}
            />
            <div className="text-left w-full max-w-3xl z-2">
                <p className="text-lime-50 text-lg sm:text-xl md:text-2xl mb-3 sm:mb-4">
                    &bull; Document Upload
                </p>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white max-w-xl sm:max-w-2xl">
                    Drop your <span className="text-lime-50">files</span> here.
                </h1>
            </div>
            <Upload_card onNext={() => setStep("indexing")} />
        </div>
    );
}

export default Upload;