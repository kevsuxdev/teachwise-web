const PHONE_DIGITS = 11;
const COUNTRY_CODE = /^63(?=9)/;

export function getPhoneDigits(text: string): string {
  return text.replace(/\D/g, "").replace(COUNTRY_CODE, "0").replace(/^9/, "09");
}

export function formatPhoneNumber(text: string): string {
  const digits = getPhoneDigits(text).slice(0, PHONE_DIGITS);

  return [digits.slice(0, 4), digits.slice(4, 7), digits.slice(7)]
    .filter(Boolean)
    .join("-");
}

export function findPhoneCaret(text: string, caret: number): number {
  return formatPhoneNumber(text.slice(0, caret)).length;
}
