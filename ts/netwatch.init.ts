import {
  SIG,
  procdReloadTriggerByConfig,
  procdSendSignal,
  procdService,
} from 'openwrt.ucode'

procdService({
  startService() {
    return {
      autostart: true,
      triggers: [procdReloadTriggerByConfig('netwatch', this.NAME)],
      instances: [
        {
          command: ['/usr/bin/netwatchd'],
          stdout: true,
          stderr: true,
        },
      ],
    }
  },
  reloadService() {
    procdSendSignal(this.NAME, null, SIG.HUP)
  },
})
