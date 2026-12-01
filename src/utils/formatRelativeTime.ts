const SECOND = 1000;
const MINUTE = SECOND * 60;
const HOUR = MINUTE * 60;
const DAY = HOUR * 24;

const urduNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

function toUrduNumber(value: number) {
  return String(value).replace(/[0-9]/g, (digit) => urduNumbers[Number(digit)]);
}

export function formatRelativeTime(timestamp: string, now = new Date()) {
  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) {
    return 'کچھ دیر پہلے';
  }

  const difference = now.getTime() - date.getTime();

  if (difference < 0) {
    return 'ابھی';
  }
  if (difference < MINUTE) {
    return 'ابھی';
  }
  if (difference < HOUR) {
    return `${toUrduNumber(Math.max(1, Math.floor(difference / MINUTE)))} منٹ پہلے`;
  }
  if (difference < DAY) {
    return `${toUrduNumber(Math.max(1, Math.floor(difference / HOUR)))} گھنٹے پہلے`;
  }
  if (difference < DAY * 7) {
    return `${toUrduNumber(Math.floor(difference / DAY))} دن پہلے`;
  }

  return new Intl.DateTimeFormat('ur-PK', { day: 'numeric', month: 'short' }).format(date);
}
