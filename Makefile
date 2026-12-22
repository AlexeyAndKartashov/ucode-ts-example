include $(TOPDIR)/rules.mk

PKG_NAME:=ucode-ts-example
PKG_VERSION:=0.1.0
PKG_RELEASE:=1

PKG_LICENSE:=MIT
PKG_MAINTAINER:=Alexey Kartashov <alexey.and.kartashov@gmail.com>

include $(INCLUDE_DIR)/package.mk

define Package/$(PKG_NAME)
  SECTION:=net
  CATEGORY:=Network
  TITLE:=Netwatch host availability monitor (built with ucode.ts)
  PKGARCH:=all
  DEPENDS:=+ucode +ucode-mod-ubus +ucode-mod-uci +ucode-mod-uloop +ucode-mod-fs +rpcd
endef

define Package/$(PKG_NAME)/description
  Example OpenWrt package written in TypeScript and transpiled to ucode via ucode.ts.
endef

# Сохраняем пользовательский конфиг при обновлении пакета (sysupgrade / opkg upgrade)
define Package/$(PKG_NAME)/conffiles
/etc/config/ucode-ts-example-config
endef

# define Build/Prepare
# 	mkdir -p $(PKG_BUILD_DIR)
# endef

define Build/Compile
  # uncomment next line if you want to build TypeScript sources during compilation by OpenWrt SDK (you need Node.js and npm in your build environment)
	# (cd $(CURDIR) && npm ci && npm run build)
endef

define Package/$(PKG_NAME)/install
	if [ -d ./files ] && [ -n "$$(ls -A ./files)" ]; then \
		$(CP) ./files/* $(1)/; \
	fi

	if [ -d ./dist ] && [ -n "$$(ls -A ./dist)" ]; then \
		$(CP) ./dist/* $(1)/; \
	fi
endef

$(eval $(call BuildPackage,$(PKG_NAME)))
