"use client";

import { Fragment, useLayoutEffect, useState, type ReactNode } from "react";

type FreshOnVisitProps = { savedVersion?: string; children: ReactNode };

export function FreshOnVisit({
  savedVersion = "",
  children,
}: FreshOnVisitProps) {
  const [visit, setVisit] = useState(0);
  const [isEdited, setIsEdited] = useState(false);
  const [shownVersion, setShownVersion] = useState(savedVersion);

  useLayoutEffect(
    () => () => {
      setVisit((current) => current + 1);
      setIsEdited(false);
    },
    [],
  );

  if (!isEdited && shownVersion !== savedVersion) {
    setShownVersion(savedVersion);
  }

  return (
    <div
      className="contents"
      onInput={() => setIsEdited(true)}
      onSubmit={() => setIsEdited(true)}
    >
      <Fragment key={`${visit} ${shownVersion}`}>{children}</Fragment>
    </div>
  );
}
