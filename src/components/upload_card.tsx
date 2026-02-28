import type { ChangeEvent, DragEvent } from "react";
import { useRef, useState } from "react";
import UploadIcon from "../icons/upload_icon";
import { toast } from "react-toastify";
import { cn } from "../lib/utils";
import axios from "axios";

type UploadCardProps = {
    onNext?: () => void;
};

export default function Upload_card({ onNext }: UploadCardProps) {
    const hiddenFileInput = useRef<HTMLInputElement | null>(null);
    const [file, setFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [isUploaded, setIsUploaded] = useState(false);


    const handleSubmitFile = async () => {
        if (!file || isUploading) return;

        setIsUploading(true);
        try {
            const formData = new FormData();
            formData.append("file", file);

            const response = await axios.post(
                "http://127.0.0.1:8000/index",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            if (response.status === 200) {
                localStorage.setItem("job_id", response.data["job_id"]);
                localStorage.setItem("collection", response.data["collection"]);
                toast.success("File uploaded successfully");
                setIsUploaded(true);
            } else {
                toast.error("Some error occurred");
                setIsUploaded(false);
            }
        } catch (error) {
            console.error(error);
            toast.error("Failed to upload file. Please try again.");
        } finally {
            setIsUploading(false);
        }
    };

    const formatBytes = (bytes: number) => {
        if (bytes < 1024) return `${bytes} B`;
        const kb = bytes / 1024;
        if (kb < 1024) return `${kb.toFixed(0)} KB`;
        const mb = kb / 1024;
        return `${mb.toFixed(2)} MB`;
    };

    const validateFile = (selectedFile: File) => {
        if (selectedFile.size > 15 * 1024 * 1024) {
            toast.warn("PDF up to 15MB is allowed");
            return false;
        }

        if (selectedFile.type !== "application/pdf") {
            toast.warn("Only PDFs are allowed");
            return false;
        }

        return true;
    };

    const handleFile = (selectedFile: File) => {
        if (validateFile(selectedFile)) {
            setFile(selectedFile);
            setIsUploaded(false);
        }
    };


    const handleClick = () => {
        hiddenFileInput.current?.click();
    };

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const fileUploaded = event.target.files?.[0];
        if (fileUploaded) {
            handleFile(fileUploaded);
        }
        // Allow re-selecting the same file again (some browsers won't fire change otherwise)
        event.target.value = "";
    }

    const handleDrop = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);

        const droppedFile = e.dataTransfer.files[0];
        if (droppedFile) {
            handleFile(droppedFile);
        }

    }

    const handleRemoveFile = () => {
        setFile(null);
        setIsUploaded(false);
        if (hiddenFileInput.current) hiddenFileInput.current.value = "";
    };

    return file ? (
        <div className="w-full max-w-3xl z-2 px-4 sm:px-0">
            <div className="rounded-lg border border-lime-50/50 bg-gray-100 px-3 sm:px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <div className="min-w-0">
                    <p className="text-white text-sm sm:text-base truncate">{file.name}</p>
                    <p className="text-gray-150 text-xs sm:text-sm">{formatBytes(file.size)}</p>
                </div>
                <div className="shrink-0 flex items-center gap-2 sm:self-auto self-end">
                    {isUploading ? (
                        <div className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-100 text-gray-150">
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-lime-50" />
                        </div>
                    ) : isUploaded ? (
                        <button
                            type="button"
                            onClick={onNext}
                            className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-lime-50/50 bg-lime-50/10 px-4 text-xs sm:text-sm text-lime-50 hover:bg-lime-50/20 transition-colors"
                        >
                            Next
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={handleSubmitFile}
                            className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-gray-100 px-3 text-xs sm:text-sm text-gray-150 hover:text-white hover:border-lime-50/50 transition-colors"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-4 w-4"
                                aria-hidden="true"
                            >
                                <path d="M12 3v12" />
                                <path d="M7 8l5-5 5 5" />
                                <path d="M5 21h14" />
                            </svg>
                            Upload
                        </button>
                    )}
                    <button
                        type="button"
                        onClick={handleRemoveFile}
                        disabled={isUploading}
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-100 text-gray-150 hover:text-white hover:border-lime-50/50 transition-colors ${isUploading ? "opacity-60 cursor-not-allowed" : ""
                            }`}
                        aria-label="Remove file"
                    >
                        ×
                    </button>
                </div>
                <input
                    type="file"
                    ref={hiddenFileInput}
                    onChange={handleChange}
                    accept="application/pdf"
                    className="hidden"
                />
            </div>
        </div>
    ) : (
        <div
            onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={cn(
                "group border-2 border-dashed rounded-lg w-full max-w-3xl min-h-[40vh] px-4 py-8 sm:px-8 sm:py-10 z-2 flex flex-col gap-3 sm:gap-4 justify-center-safe items-center-safe bg-gray-100",
                "hover:transition-all hover:duration-500 hover:ease-in hover:border-lime-50 hover:border-solid hover:cursor-pointer",
                isDragging ? "border-lime-50 bg-gray-100/70" : "border-gray-50",
            )}
        >
            <div className="h-21 group-hover:-translate-y-5 transition-all duration-900 ease-out">
                <UploadIcon></UploadIcon>
            </div>
            <div>
                <h3 className="text-xl sm:text-2xl text-white text-center">
                    Drag & drop files or{" "}
                    <label
                        onClick={handleClick}
                        className="text-lime-50 underline cursor-pointer"
                    >
                        browse
                    </label>
                </h3>
                <input
                    type="file"
                    ref={hiddenFileInput}
                    onChange={handleChange}
                    accept="application/pdf"
                    className="hidden"
                />
            </div>
            <div>
                <p className="text-sm sm:text-base text-gray-50 text-center">Supports PDFs up to 15MB</p>
            </div>
        </div>
    );
}