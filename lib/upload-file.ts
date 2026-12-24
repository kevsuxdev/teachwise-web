type UploadOptions = {
  url: string;
  headers: Record<string, string>;
  file: File;
  signal: AbortSignal;
  onProgress: (percent: number) => void;
};

export function uploadFile({
  url,
  headers,
  file,
  signal,
  onProgress,
}: UploadOptions): Promise<boolean> {
  if (signal.aborted) {
    return Promise.resolve(false);
  }

  return new Promise((resolve) => {
    const request = new XMLHttpRequest();
    const abort = () => request.abort();
    request.open("PUT", url);

    for (const [name, value] of Object.entries(headers)) {
      request.setRequestHeader(name, value);
    }

    request.upload.onprogress = ({ loaded, total }) =>
      onProgress(Math.floor((loaded / total) * 100));
    request.onloadend = () => {
      signal.removeEventListener("abort", abort);
      resolve(request.status >= 200 && request.status < 300);
    };
    signal.addEventListener("abort", abort);
    request.send(file);
  });
}
