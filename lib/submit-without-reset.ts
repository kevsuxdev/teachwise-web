import { startTransition, type SubmitEvent } from "react";

export function submitWithoutReset(action: (formData: FormData) => void) {
  return (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => action(formData));
  };
}
