import type { DeclareHandler, RPCD } from 'rpcd'
import { z } from 'zoud.ucode'
import type { Response } from './shared/schema.uc.ts'

const RpcdMethodReq = z.object({
  bool: z.boolean(),
  str: z.string(),
  num: z.number(),
  num32: z.int32(),
  num64: z.int64(),
  obj: z.object({
    prop: z.string(),
  }),
  arr: z.array(z.string()),
})

type TRpcdMethodReq = z.infer<typeof RpcdMethodReq>

const _RpcdMethodRes = z.deepPartial(RpcdMethodReq)

type TRpcdMethodRes = z.infer<typeof _RpcdMethodRes>

declare global {
  interface IRpcd {
    'netwatch.rpc': {
      some_method: DeclareHandler<TRpcdMethodReq, Response<TRpcdMethodRes>>
    }
  }
}

const rpcd: RPCD = {
  'netwatch.rpc': {
    some_method: {
      args: {
        bool: true,
        str: '',
        num: 0.1,
        num32: 32,
        num64: 64,
        obj: {},
        arr: [],
      },
      call: function (req) {
        return RpcdMethodReq.safeParse(req.args)
      },
    },
  },
}

export default rpcd
