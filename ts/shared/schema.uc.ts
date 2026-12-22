import { type ParseResult, z } from 'zoud.ucode'

export const HostConfig = z.object({
  name: z.string().min(1),
  address: z.ipv4(), //.or(z.hostname()),
})

export type THostConfig = z.infer<typeof HostConfig>

export const NetwatchConfig = z.object({
  enabled: z.transform((arg) => (arg === '' ? 'false' : arg)).pipe(z.stringbool()),
  interval: z
    .int()
    .min(1)
    .default(10 as Int),
  timeout: z
    .int()
    .min(100)
    .default(1000 as Int),
  hosts: z.array(HostConfig), //.default([]),
})

export type TNetwatchConfig = z.infer<typeof NetwatchConfig>

export const HostStatus = z.object({
  name: z.string(),
  address: z.string(),
  alive: z.boolean(),
  rtt_ms: z.number().nullable(),
  checked_at: z.int(),
})

export type THostStatus = z.infer<typeof HostStatus>

export const StatusRes = z.object({
  enabled: z.boolean(),
  hosts: z.array(HostStatus),
})
export type TStatusRes = {
  enabled: boolean
  hosts: THostStatus[]
}

export const CheckReq = z.object({
  name: z.string().optional(),
})
export type TCheckReq = z.infer<typeof CheckReq>

export type TCheckRes = THostStatus[]

export type Response<T> = ParseResult<T>
