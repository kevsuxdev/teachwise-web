import "server-only";
import { cache } from "react";
import { addPeriod } from "@/features/subscription/services/plan-period.service";
import { getSubscription } from "@/features/subscription/services/subscription.service";
import type {
  PlanOption,
  Subscription,
} from "@/features/subscription/types/subscription.type";
import {
  countDaysUntil,
  formatDate,
  formatNearbyDate,
  toCalendarDate,
} from "@/lib/format-date";
import { getTimeZone, getToday } from "@/lib/today";

const NOTICE_DAYS = 3;

export type PlanStatus = {
  status: Subscription["status"];
  name: string;
  endsOn: string;
  timeLeft: string;
  remainingTime: string;
  isCanceled: boolean;
  notice: string | null;
};

export const getPlanStatus = cache(async (): Promise<PlanStatus> => {
  const [subscription, timeZone, today] = await Promise.all([
    getSubscription(),
    getTimeZone(),
    getToday(),
  ]);
  const { status, plan, plans, endsAt, isCanceled } = subscription;
  const name = plans.find(({ id }) => id === plan)?.name ?? "Free trial";
  const lastDay = toCalendarDate(new Date(endsAt), timeZone);
  const daysLeft = countDaysUntil(lastDay, today);

  return {
    status,
    name,
    endsOn: formatDate(lastDay),
    timeLeft: describeTimeLeft(status, daysLeft),
    remainingTime: formatDays(daysLeft),
    isCanceled,
    notice: isCanceled
      ? null
      : createNotice(status, name, daysLeft, lastDay, today),
  };
});

export async function getPlanOptions(): Promise<PlanOption[]> {
  const [{ status, plan, plans, endsAt }, timeZone, today] = await Promise.all([
    getSubscription(),
    getTimeZone(),
    getToday(),
  ]);
  const start = status === "ended" ? new Date() : new Date(endsAt);
  const startDay = toCalendarDate(start, timeZone);
  const startsToday = status === "active" || startDay === today;

  return plans.map((option) => ({
    ...option,
    isCurrent: status === "active" && option.id === plan,
    isSuggested: option.id === (plan ?? plans[0].id),
    startsOn: startsToday ? "Today" : formatDate(startDay),
    runsUntil: formatDate(
      toCalendarDate(addPeriod(start, option.period), timeZone),
    ),
  }));
}

function describeTimeLeft(
  status: Subscription["status"],
  daysLeft: number,
): string {
  if (status === "ended") {
    return "Ended";
  }

  return daysLeft < 1 ? "Ends today" : `${formatDays(daysLeft)} left`;
}

function formatDays(days: number): string {
  if (days < 1) {
    return "less than a day";
  }

  return days === 1 ? "1 day" : `${days} days`;
}

function createNotice(
  status: Subscription["status"],
  name: string,
  daysLeft: number,
  lastDay: string,
  today: string,
): string | null {
  const planName = name === "Free trial" ? "free trial" : `${name} plan`;

  if (status === "ended") {
    return `Your ${planName} has ended. You can still open and download everything, but you can’t add or change anything.`;
  }

  return daysLeft <= NOTICE_DAYS
    ? `Your ${planName} ends ${formatEnd(lastDay, today)}. After that, you can’t add or change anything until you choose a plan.`
    : null;
}

function formatEnd(lastDay: string, today: string): string {
  const day = formatNearbyDate(lastDay, today);
  return /^[a-z]/.test(day) ? day : `on ${day}`;
}
