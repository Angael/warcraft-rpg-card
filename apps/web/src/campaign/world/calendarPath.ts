/** Addresses of the campaign's calendar; `day` opens that day instead of today. */
export const calendarPath = (campaignId: string, day?: number) =>
  `/campaigns/${campaignId}/calendar${day === undefined ? "" : `?day=${day}`}`;
