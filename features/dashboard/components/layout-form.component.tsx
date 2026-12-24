"use client";

import { useActionState, useState } from "react";
import { flushSync } from "react-dom";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { saveDashboardLayout } from "@/features/dashboard/actions/dashboard-layout.action";
import { WidgetOption } from "@/features/dashboard/components/widget-option.component";
import {
  WIDGET_TITLES,
  type Widget,
} from "@/features/dashboard/types/widget.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

type LayoutFormProps = { savedWidgets: Widget[] };

export function LayoutForm(props: LayoutFormProps) {
  return (
    <FreshOnVisit savedVersion={JSON.stringify(props.savedWidgets)}>
      <LayoutFields {...props} />
    </FreshOnVisit>
  );
}

function LayoutFields({ savedWidgets }: LayoutFormProps) {
  const [widgets, setWidgets] = useState(savedWidgets);
  const [announcement, setAnnouncement] = useState("");
  const [state, action] = useActionState(
    saveDashboardLayout,
    INITIAL_FORM_STATE,
  );

  function move(from: number, to: number, button: HTMLButtonElement) {
    if (to < 0 || to >= widgets.length) {
      return;
    }

    const moved = widgets[from];
    flushSync(() => {
      setWidgets(widgets.toSpliced(from, 1).toSpliced(to, 0, moved));
      setAnnouncement(
        `${WIDGET_TITLES[moved.name]} is now number ${to + 1} of ${widgets.length}.`,
      );
    });
    button.focus();
  }

  function toggle(changed: Widget) {
    setWidgets(
      widgets.map((widget) =>
        widget.name === changed.name
          ? { ...widget, isVisible: !widget.isVisible }
          : widget,
      ),
    );
  }

  return (
    <form action={action} onSubmit={submitWithoutReset(action)}>
      <ol className="divide-y divide-border">
        {widgets.map((widget, index) => (
          <WidgetOption
            key={widget.name}
            widget={widget}
            isFirst={index === 0}
            isLast={index === widgets.length - 1}
            onToggle={() => toggle(widget)}
            onMoveUp={(button) => move(index, index - 1, button)}
            onMoveDown={(button) => move(index, index + 1, button)}
          />
        ))}
      </ol>
      <p role="status" className="sr-only">
        {announcement}
      </p>
      <div className="flex flex-wrap items-center gap-3 border-t border-border px-5 py-4 sm:px-6">
        <SubmitButton pendingLabel="Saving…">Save changes</SubmitButton>
        <ButtonLink href="/dashboard" variant="secondary">
          Cancel
        </ButtonLink>
        {state.message && (
          <FormMessage tone="error">{state.message}</FormMessage>
        )}
      </div>
    </form>
  );
}
