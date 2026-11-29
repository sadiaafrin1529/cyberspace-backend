import prisma from '../../utils/prisma';
import AppError from '../../errors/AppError';
import httpStatus from 'http-status';
import { OfficeLocationInput } from './setting.validation';

const GetAllSettings = async () => {
  return prisma.setting.findMany();
};

const GetSetting = async (key: string) => {
  return prisma.setting.findUnique({ where: { key } });
};

const UpsertSetting = async (key: string, value: boolean) => {
  const allowed = ['showPrices', 'showStock'];
  if (!allowed.includes(key)) {
    throw new AppError(httpStatus.BAD_REQUEST, `Invalid setting key: ${key}`);
  }
  return prisma.setting.upsert({
    where: { key },
    update: { value },
    create: { key, value },
  });
};

const OFFICE_ID = 1;

const GetOfficeLocation = async () => {
  return prisma.officeLocation.findUnique({ where: { id: OFFICE_ID } });
};

// `data` must already be parsed by officeLocationSchema (unknown keys stripped).
const UpsertOfficeLocation = async (data: OfficeLocationInput) => {
  return prisma.officeLocation.upsert({
    where: { id: OFFICE_ID },
    update: data,
    create: { ...data, id: OFFICE_ID },
  });
};

export const SettingService = {
  GetAllSettings,
  GetSetting,
  UpsertSetting,
  GetOfficeLocation,
  UpsertOfficeLocation,
};
