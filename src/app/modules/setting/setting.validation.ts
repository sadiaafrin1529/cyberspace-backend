import { z } from 'zod';

// EN is the fallback language, so it is mandatory; AZ/RU may be left blank.
const required = (label: string, max: number) =>
  z.string().trim().min(1, `${label} is required`).max(max, `${label} is too long`);
const optional = (max: number) => z.string().trim().max(max).default('');

const coordinate = (label: string, limit: number) =>
  z
    .number({
      required_error: `${label} is required`,
      invalid_type_error: `${label} must be a number`,
    })
    .min(-limit, `${label} must be between -${limit} and ${limit}`)
    .max(limit, `${label} must be between -${limit} and ${limit}`);

export const officeLocationSchema = z.object({
  body: z.object({
    titleEN: required('Office title', 100),
    titleAZ: optional(100),
    titleRU: optional(100),
    addressEN: required('Office address', 250),
    addressAZ: optional(250),
    addressRU: optional(250),
    latitude: coordinate('Latitude', 90),
    longitude: coordinate('Longitude', 180),
  }),
});

export type OfficeLocationInput = z.infer<typeof officeLocationSchema>['body'];
