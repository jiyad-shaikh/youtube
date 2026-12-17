const dateTime = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
});

export const formatDateTime = (timestamp: number) => dateTime.format(timestamp);

export const formatCount = (value: number) => value.toLocaleString("en-US");

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

export const formatCompact = (value: number) => compact.format(value);
