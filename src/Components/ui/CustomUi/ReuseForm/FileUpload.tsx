import { CSSProperties, DragEvent, ReactNode, useRef, useState } from "react";
import { Upload, File } from "lucide-react";
import { toast } from "sonner";
import { ImagePreview } from "../ReuseImagePreview";
import { MdDelete } from "react-icons/md";
import { cn } from "@/lib/utils";

export interface FileWithPreview {
    file: File;
    preview: string;
}

interface FileUploadProps {
    value?: FileWithPreview[];
    onChange: (files: FileWithPreview[]) => void;
    maxFiles?: number;
    accept?: string;
    /** Largest allowed size of one file, in megabytes. No limit when omitted. */
    maxSizeMB?: number;
    className?: string;
    /** Content of the drop zone. Each falls back to the default text and icon. */
    icon?: ReactNode;
    title?: ReactNode;
    description?: ReactNode;
    triggerClassName?: string;
    triggerStyle?: CSSProperties;
    itemClassName?: string;
    "aria-invalid"?: boolean;
}

/** True when the file matches one token of an `accept` string such as "image/*,.pdf". */
const matchesAccept = (file: File, accept: string): boolean => {
    const tokens = accept.split(",").map((token) => token.trim().toLowerCase()).filter(Boolean);
    if (tokens.length === 0) return true;

    const name = file.name.toLowerCase();
    const type = file.type.toLowerCase();

    return tokens.some((token) => {
        if (token.startsWith(".")) return name.endsWith(token);
        if (token.endsWith("/*")) return type.startsWith(token.slice(0, -1));
        return type === token;
    });
};

export const FileUpload = ({
    value = [],
    onChange,
    maxFiles = 5,
    accept = "image/*",
    maxSizeMB,
    className = "",
    icon,
    title,
    description,
    triggerClassName,
    triggerStyle,
    itemClassName,
}: FileUploadProps) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [isDragging, setIsDragging] = useState(false);

    const addFiles = (files: File[]) => {
        if (files.length === 0) return;

        // If files exceed the max limit, show alert
        if (value.length + files.length > maxFiles) {
            toast.error(`Maximum ${maxFiles} files allowed`);
            return;
        }

        if (files.some((file) => !matchesAccept(file, accept))) {
            toast.error("One or more files are not an allowed file type");
            return;
        }

        if (maxSizeMB !== undefined && files.some((file) => file.size > maxSizeMB * 1024 * 1024)) {
            toast.error(`Each file must be ${maxSizeMB}MB or smaller`);
            return;
        }

        // Map files to include preview and file object
        const newFiles: FileWithPreview[] = files.map(file => ({
            file, // Ensure file data is included
            preview: URL.createObjectURL(file), // Create a preview URL for the image
        }));

        // Update the form with new files
        onChange([...value, ...newFiles]);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        addFiles(Array.from(e.target.files || []));

        // Reset input value to allow selecting the same file again
        if (inputRef.current) {
            inputRef.current.value = "";
        }
    };

    const handleDragOver = (e: DragEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if (!isDragging) setIsDragging(true);
    };

    const handleDragLeave = (e: DragEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: DragEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setIsDragging(false);
        addFiles(Array.from(e.dataTransfer.files || []));
    };

    const removeFile = (index: number) => {
        const newFiles = [...value];
        // Clean up the object URL to prevent memory leaks
        URL.revokeObjectURL(newFiles[index].preview);
        newFiles.splice(index, 1);
        onChange(newFiles); // Update the value in react-hook-form
    };

    const isImage = (filename: string) => /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(filename);

    const handleClick = () => {
        if (inputRef.current) {
            inputRef.current.click();
        }
    };

    return (
        <div className={cn("flex flex-col gap-4", className)}>
            {/* Upload Button */}
            <button
                type="button"
                onClick={handleClick}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                data-dragging={isDragging}
                style={triggerStyle}
                className={cn(
                    "flex flex-col items-center justify-center rounded-md border-2 border-dashed border-secondary-color bg-base-color/5 p-6 cursor-pointer hover:bg-base-color/10 transition-colors",
                    triggerClassName
                )}
            >
                {icon ?? <Upload className="size-8 mb-2 placeholder:text-base-color/50!" />}
                {title ?? (
                    <p className="text-sm placeholder:text-base-color/50!">
                        Click to upload or drag and drop
                    </p>
                )}
                {description ?? (
                    <p className="text-xs placeholder:text-base-color/50! mt-1">
                        {value.length}/{maxFiles} files uploaded
                    </p>
                )}
            </button>

            {/* Hidden Input */}
            <input
                ref={inputRef}
                type="file"
                className="hidden"
                onChange={handleFileChange}
                accept={accept}
                multiple={maxFiles > 1}

            />

            {/* Preview Grid */}
            {value.length > 0 && (
                <div className="flex flex-wrap gap-4">
                    {value.map((item, index) => (
                        <div
                            key={index}
                            className={cn(
                                "relative p-2 group rounded-md border border-secondary-color bg-base-color/5 overflow-hidden w-fit flex items-center justify-center gap-2",
                                itemClassName
                            )}
                        >
                            {/* Preview */}
                            <div className="flex items-center justify-center">
                                {isImage(item.file.name) ? (
                                    <ImagePreview
                                        src={item.preview}
                                        alt={item.file.name}
                                        className="w-10 h-10 object-cover"
                                    />
                                ) : (
                                    <File className="size-12 placeholder:text-base-color/50!" />
                                )}
                            </div>

                            {/* File Info */}
                            <div className="">
                                <p className="text-xs font-medium truncate" title={item.file.name}>
                                    {item.file.name?.slice(0, 40)}
                                </p>
                                <p className="text-xs placeholder:text-base-color/50!">
                                    {(item.file.size / 1024).toFixed(1)} KB
                                </p>
                            </div>

                            {/* Remove Button */}

                            <MdDelete onClick={(e) => {
                                e.stopPropagation();
                                removeFile(index);
                            }}
                                className="size-4 text-error opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer" />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
