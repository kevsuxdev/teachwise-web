import { useEffect, useRef, useState } from "react";
import { uploadResource } from "@/features/resources/services/upload-resource.service";
import { getProblem } from "@/features/resources/services/upload-text.service";
import type { ResourceTarget } from "@/features/resources/types/resource.type";
import type {
  UnfinishedUpload,
  UploadItem,
} from "@/features/resources/types/upload.type";
import type { NewFile } from "@/features/resources/validations/resource.validation";

const SUCCESS_PAUSE_MS = 1_800;
const MIN_MEASURED_MS = 1_000;

type UploadDetails = Pick<NewFile, "folderId" | "tags">;

export function useUpload(target?: ResourceTarget) {
  const [items, setItems] = useState<UploadItem[]>([]);
  const [secondsLeft, setSecondsLeft] = useState<number>();
  const [phase, setPhase] = useState<"idle" | "uploading" | "canceling">(
    "idle",
  );
  const controller = useRef<AbortController>(null);
  const endPause = useRef<() => void>(null);
  const isUploading = phase !== "idle";

  useEffect(() => {
    if (!isUploading) {
      return;
    }

    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [isUploading]);

  async function upload(
    files: File[],
    details: UploadDetails,
  ): Promise<UnfinishedUpload[]> {
    const { signal } = (controller.current = new AbortController());
    const unfinished: UnfinishedUpload[] = [];
    const startedAt = performance.now();
    let sentBytes = 0;
    let bytesLeft = files.reduce((total, { size }) => total + size, 0);
    setPhase("uploading");
    setSecondsLeft(undefined);
    setItems(files.map(createItem));

    for (const [index, file] of files.entries()) {
      const change = (changes: Partial<UploadItem>) =>
        setItems((current) =>
          current.map((item, position) =>
            position === index ? { ...item, ...changes } : item,
          ),
        );
      const showProgress = (percent: number) => {
        const sentOfFile = (file.size * percent) / 100;
        change({ percent });
        setSecondsLeft(
          estimateSecondsLeft(
            sentBytes + sentOfFile,
            bytesLeft - sentOfFile,
            performance.now() - startedAt,
          ),
        );
      };

      if (!signal.aborted) {
        change({ status: "uploading" });
      }

      const result = await uploadResource({
        file,
        details,
        target,
        signal,
        onProgress: showProgress,
      });
      bytesLeft -= file.size;

      if (result.status === "success") {
        sentBytes += file.size;
        change({ status: "done", percent: 100 });
        continue;
      }

      unfinished.push({ file, result });

      if (result.status === "error") {
        change({
          status: "failed",
          problem: getProblem({ file, result }),
          canRetry: result.message !== undefined,
        });
      }
    }

    if (unfinished.length === 0) {
      await new Promise<void>((resolve) => {
        endPause.current = resolve;
        setTimeout(resolve, SUCCESS_PAUSE_MS);
      });
      endPause.current = null;
    }

    setPhase("idle");
    return unfinished;
  }

  function cancel() {
    setPhase("canceling");
    controller.current?.abort();
  }

  return {
    items,
    secondsLeft,
    isUploading,
    isCanceling: phase === "canceling",
    upload,
    cancel,
    skipPause: () => endPause.current?.(),
  };
}

function createItem({ name, size }: File, index: number): UploadItem {
  return {
    id: `${index} ${name}`,
    name,
    sizeBytes: size,
    percent: 0,
    status: "waiting",
  };
}

function estimateSecondsLeft(
  sentBytes: number,
  bytesLeft: number,
  elapsedMs: number,
): number | undefined {
  return sentBytes > 0 && elapsedMs > MIN_MEASURED_MS
    ? (bytesLeft * elapsedMs) / sentBytes / 1000
    : undefined;
}
