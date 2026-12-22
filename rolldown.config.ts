import { defineConfigUcodeApp, defineConfigUcodeAppRequirable } from '@ucode-ts/rolldown'

export default [
  ...defineConfigUcodeApp([
    {
      input: 'ts/netwatchd.ts',
      external: ['ubus', 'uci', 'uloop', 'digest'],
      output: { file: 'dist/usr/bin/netwatchd' },
    },
    {
      input: './ts/netwatch.init.ts',
      external: ['ubus', 'uci', 'uloop', 'digest'],
      output: { file: 'dist/etc/init.d/netwatch' },
    },
  ]),
  defineConfigUcodeAppRequirable({
    input: './ts/netwatch.rpcd.ts',
    output: { file: 'dist/usr/share/rpcd/ucode/netwatch.uc' },
  }),
]
