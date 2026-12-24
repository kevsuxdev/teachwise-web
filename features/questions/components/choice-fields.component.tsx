"use client";

import { useRef, useState } from "react";
import { PlusIcon } from "@/components/icons/plus.icon";
import { Button } from "@/components/ui/button.component";
import { FIELD_CLASS_NAME } from "@/components/ui/form-field.component";
import { getChoiceLetter } from "@/features/questions/services/question-text.service";
import {
  MAX_CHOICES,
  MIN_CHOICES,
} from "@/features/questions/validations/question.validation";

const FIRST_CHOICES = ["", "", "", ""];

type ChoiceFieldsProps = {
  defaultChoices: string[];
  defaultAnswer: string | null;
  error?: string;
};

export function ChoiceFields({
  defaultChoices,
  defaultAnswer,
  error,
}: ChoiceFieldsProps) {
  const [choices, setChoices] = useState(() =>
    (defaultChoices.length > 0 ? defaultChoices : FIRST_CHOICES).map(
      (text, key) => ({ key, text }),
    ),
  );
  const [correctKey, setCorrectKey] = useState(() =>
    defaultAnswer === null ? -1 : defaultChoices.indexOf(defaultAnswer),
  );
  const nextKey = useRef(choices.length);

  function addChoice() {
    setChoices([...choices, { key: nextKey.current, text: "" }]);
    nextKey.current += 1;
  }

  return (
    <fieldset
      className="min-w-0"
      aria-describedby={error ? "choices-error" : undefined}
    >
      <legend className="text-sm font-medium">Choices</legend>
      <p className="mt-0.5 mb-3 text-sm text-muted">
        Select the circle beside the correct one.
      </p>
      <ul className="flex flex-col gap-3">
        {choices.map(({ key, text }, index) => {
          const letter = getChoiceLetter(index);

          return (
            <li key={key} className="flex items-center gap-2 sm:gap-3">
              <input
                type="radio"
                name="correctChoice"
                value={index}
                checked={key === correctKey}
                onChange={() => setCorrectKey(key)}
                aria-label={`Choice ${letter} is correct`}
                className="size-5 shrink-0"
              />
              <input
                name="choice"
                aria-label={`Choice ${letter}`}
                placeholder={`Choice ${letter}`}
                autoComplete="off"
                defaultValue={text}
                aria-invalid={error ? true : undefined}
                className={`${FIELD_CLASS_NAME} min-w-0 flex-1`}
              />
              {choices.length > MIN_CHOICES && (
                <Button
                  variant="quiet-danger"
                  aria-label={`Remove choice ${letter}`}
                  onClick={() => setChoices(choices.toSpliced(index, 1))}
                >
                  Remove
                </Button>
              )}
            </li>
          );
        })}
      </ul>
      {error && (
        <p id="choices-error" className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
      {choices.length < MAX_CHOICES && (
        <Button variant="secondary" className="mt-3" onClick={addChoice}>
          <PlusIcon className="size-4" />
          Add a choice
        </Button>
      )}
    </fieldset>
  );
}
