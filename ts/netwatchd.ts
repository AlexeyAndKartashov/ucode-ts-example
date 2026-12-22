import type { DeclareHandler } from '@types-ubus/ubus/types'
import * as fs from 'fs'
import * as ubus from 'ubus'
import * as uloop from 'uloop'
import { JSON, isFunction, keyBy } from 'loudash.ucode'
import { SIG } from 'openwrt.ucode'
import { loadConfig } from './shared/config.uc.ts'
import {
  CheckReq,
  type Response,
  type TCheckReq,
  type TCheckRes,
  type THostStatus,
  type TStatusRes,
} from './shared/schema.uc.ts'

const STATE_FILE = '/tmp/netwatch-state.json'

let CONFIG = loadConfig()
let STATE: THostStatus[] = []

function saveState(nextState: THostStatus[]) {
  STATE = nextState
  const fd = fs.open(STATE_FILE, 'w')
  if (fd) {
    fd.write(JSON.stringify(STATE))
    fd.close()
  }
}

declare global {
  interface IUbus {
    netwatch: {
      status: DeclareHandler<null, Response<TStatusRes>>
      check: DeclareHandler<TCheckReq, Response<TCheckRes>>
    }
  }
}

const bus = ubus.connect()
if (!bus) die(ubus.STATUS_CONNECTION_FAILED)

uloop.init()

const netwatchObj = bus.publish('netwatch', {
  status: {
    call() {
      return {
        success: true,
        data: {
          enabled: CONFIG.enabled,
          hosts: STATE,
        },
      }
    },
  },
  check: {
    args: {
      name: '',
    },
    call(req) {
      const args = CheckReq.safeParse(req.args)
      if (!args.success) {
        req.reply(args /* , ubus.STATUS_INVALID_ARGUMENT */)
      } else {
        if (!req.defer()) die(ubus.STATUS_CONNECTION_FAILED)

        check(args.data, (data) =>
          req.reply({
            success: true,
            data,
          }),
        )
      }
    },
  },
})

type TCheckCb = (res: THostStatus[]) => void
function check(cb?: TCheckCb | null): void
function check(args: TCheckReq, cb: TCheckCb): void
function check(
  argsOrCb?: TCheckReq | TCheckCb | null,
  maybeCb?: TCheckCb | null,
) {
  const args = isFunction(argsOrCb) ? null : argsOrCb
  const cb = isFunction(argsOrCb) ? argsOrCb : maybeCb

  // prettier-ignore
  const hosts =
    args?.name
      ? filter(CONFIG.hosts, (h) => h.name === args.name)
      : CONFIG.hosts

  if (!length(hosts)) {
    cb?.([])
  } else {
    // emulate request
    uloop.timer(50, () => {
      const now = time()

      const results = map(hosts, (h) => ({
        name: h.name,
        address: h.address,
        alive: true,
        rtt_ms: 12,
        checked_at: now,
      }))

      saveState(
        values({
          ...keyBy(STATE, (h) => h.name),
          ...keyBy(results, (h) => h.name),
        }),
      )

      cb?.(results)
    })
  }
}

if (!netwatchObj) {
  die('Failed to publish ubus object "netwatch"')
}

let pollTimer: ReturnType<typeof uloop.timer> | null = null

function poll(bus: ubus.IUbusConnection) {
  pollTimer = uloop.timer(CONFIG.interval * 1000, () => {
    if (CONFIG.enabled) {
      check()
      // check((res) => {
      //   console.info(`Checked ${length(res)} hosts`)
      // })
    }
    poll(bus)
  })
}

function main(bus: ubus.IUbusConnection) {
  pollTimer?.cancel()

  if (CONFIG.enabled) {
    poll(bus)
  }
}

signal(SIG.HUP, () => {
  CONFIG = loadConfig()
  main(bus)
})

signal(SIG.TERM, () => {
  pollTimer?.cancel()
  netwatchObj.remove()
  bus.disconnect()
  uloop.end()
})

main(bus)

uloop.run()
