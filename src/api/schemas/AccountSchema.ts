import { z } from 'zod';

export const AccountSchema = z.object({
    Id: z.string(),
    Name: z.string(),
    OwnerId: z.string(),
    CreatedDate: z.string(),

    Phone: z.string().nullish(),
    Website: z.string().nullish(),
    Description: z.string().nullish()
});

export type AccountSchemaType = z.infer<typeof AccountSchema>;