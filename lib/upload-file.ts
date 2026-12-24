type UploadOptions = {
  url: string;
  headers: Record<string, string>;
  file: File;
  onProgress: (percent: number) => void;
};

export function uploadFile({
  url,
  headers,
  file,
  onProgress,
}: UploadOptions): Promise<boolean> {
  return new Promise((resolve) => {
    const request = new XMLHttpRequest();
    request.open("PUT", url);

    for (const [name, value] of Object.entries(headers)) {
      request.setRequestHeader(name, value);
    }

    request.upload.onprogress = ({ loaded, total }) =>
      onProgress(Math.floor((loaded / total) * 100));
    request.onloadend = () =>
      resolve(request.status >= 200 && request.status < 300);
    request.send(file);
  });
}
