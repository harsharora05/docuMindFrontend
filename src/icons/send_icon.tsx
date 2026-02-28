type SendIconProps = {
    className?: string;
};

export default function SendIcon(props: SendIconProps) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={props.className ?? "size-4"}
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 19.5 19.5 12 4.5 4.5 7.5 12l-3 7.5Z"
            />
        </svg>
    );
}

