import * as ubus from 'ubus'
import * as uci from 'uci'
import { parseInt } from 'loudash.ucode'
import { HostConfig, NetwatchConfig, type THostConfig, type TNetwatchConfig } from './schema.uc.ts'

export function loadConfig(): TNetwatchConfig {
  const cursor = uci.cursor()
  if (!cursor) die(ubus.STATUS_CONNECTION_FAILED)

  cursor.load('netwatch')

  const rawHosts: THostConfig[] = []

  cursor.foreach('netwatch', 'host', (s) => {
    push(rawHosts, HostConfig.parse(s))
  })

  return NetwatchConfig.parse({
    enabled: cursor.get('netwatch', 'main', 'enabled'),
    interval: parseInt(cursor.get('netwatch', 'main', 'interval') || 10),
    timeout: parseInt(cursor.get('netwatch', 'main', 'timeout') || 1000),
    hosts: rawHosts,
  })
}
