<template>
  <div class="switch-page fade-in">

    <!-- Quick Toggle Section -->
    <div class="section-card compact">
      <div class="section-title">{{ $t('quick_switch') }}</div>

      <div class="switch-grid">
        <div
          v-for="(item, index) in switchList"
          :key="index"
          class="switch-item"
          :class="{ disabled: item.disabledFn ? item.disabledFn(proxy) : false }"
        >
          <div class="switch-info">
            <div class="switch-title">{{ item.title }}</div>
            <div class="switch-desc">{{ item.label }}</div>
          </div>
          <div class="switch-control">
            <el-switch
              :model-value="proxy[item.model]"
              :disabled="item.disabledFn ? item.disabledFn(proxy) : false"
              :before-change="item.beforeChange"
              @change="setOption(item.model, $event)"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- More Settings Section -->
    <div class="section-card compact">
      <el-collapse @change="handleCollpasedChange">
        <el-collapse-item>
          <template #title>
            <span class="collapse-title-text">{{ $t('more_setting') }}</span>
          </template>

          <div class="advanced-content">
            <div class="switch-grid">
              <div
                v-for="(item, index) in moreSwitchList"
                :key="index"
                class="switch-item"
              >
                <div class="switch-info">
                  <div class="switch-title">{{ item.title }}</div>
                  <div class="switch-desc">{{ item.label }}</div>
                </div>
                <div class="switch-control">
                  <el-switch :model-value="proxy[item.model]" @change="setOption(item.model, $event)" />
                </div>
              </div>
            </div>

            <div class="divider"></div>

            <div class="select-grid">
              <div class="select-item">
                <label>{{ $t('volumecontrolsound') }}</label>
                <el-select :model-value="proxy.VolumeSoundIndex" class="full-width" @change="setOption('VolumeSoundIndex', $event)">
                  <el-option
                    v-for="item in VolumeSoundList"
                    :value="item.value"
                    :key="item.value"
                    :label="item.label"
                  />
                </el-select>
              </div>

              <div class="select-item">
                <label>{{ $t('keysound') }}</label>
                <el-select :model-value="proxy.KeySoundIndex" class="full-width" @change="setOption('KeySoundIndex', $event)">
                  <el-option
                    v-for="item in KeySoundList"
                    :value="item.value"
                    :key="item.value"
                    :label="item.label"
                  />
                </el-select>
              </div>

              <div class="select-item">
                <label>{{ $t('ocrapi') }}</label>
                <el-select :model-value="proxy.OcrService" class="full-width" @change="setOption('OcrService', $event)">
                  <el-option
                    v-for="item in OcrApiList"
                    :value="item.value"
                    :key="item.value"
                    :label="item.label"
                  />
                </el-select>
              </div>
            </div>
          </div>
        </el-collapse-item>
      </el-collapse>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'
import { useI18n } from 'vue-i18n'
import { ElMessageBox } from 'element-plus'
import type { Config, SwitchItem, SelectOption } from '@/types/index.ts'

const store = useStore()
const { t } = useI18n()
const cfg = computed<Config>(() => store.getters.cfg)

const switchList = computed<SwitchItem<ProxyConfig>[]>(() => [
  {
    title: t('mousegesture'),
    label: t('mousegesture_label'),
    model: 'MouseGestureOpen'
  },
  {
    title: t('wheelswitch'),
    label: t('wheelswitch_label'),
    model: 'WheelSwitch',
    disabledFn: (p) => !p.MouseGestureOpen
  },
  {
    title: t('wheeledge'),
    label: t('wheeledge_label'),
    model: 'WheelEdgeOpen'
  },
  {
    title: t('corner'),
    label: t('corner_tips1'),
    model: 'HotCornerOpen'
  },
  {
    title: t('clipboardmanager'),
    label: t('clipboardmanager_label'),
    model: 'ClipboardManagerOpen'
  },
  {
    title: t('keycast'),
    label: t('keycast_label'),
    model: 'KeycastOpen'
  },
  {
    title: t('altdrag'),
    label: t('altdrag_label'),
    model: 'AltDrag'
  },
  {
    title: t('wheelaltcontrol'),
    label: t('wheelaltcontrol_label'),
    model: 'WheelAltControl'
  },
  {
    title: t('volumecontrolsound'),
    label: t('volumecontrolsound_label'),
    model: 'VolumeControlSound'
  },
  {
    title: t('keysound'),
    label: t('keysound_label'),
    model: 'KeySound'
  },
  {
    title: t('showime'),
    label: t('showime_label'),
    model: 'ShowIme'
  },
  {
    title: t('quickjump'),
    label: t('quickjump_label'),
    model: 'QuickJump'
  },
  {
    title: t('ignorefullscreen'),
    label: t('ignorefullscreen_label'),
    model: 'IgnoreFullScreen'
  },
  {
    title: t('showtrayicon'),
    label: t('showtrayicon_label'),
    model: 'ShowTrayIcon',
    beforeChange: BeforeShowTrayIconChange
  }
])

function BeforeShowTrayIconChange (): boolean | Promise<boolean> {
  if (!proxy.value.ShowTrayIcon) return true

  return new Promise((resolve, reject) => {
    ElMessageBox.confirm(
      t('icon_warning'),
      t('warning'),
      {
        confirmButtonText: t('ok'),
        cancelButtonText: t('cancel'),
        type: 'warning'
      }
    )
      .then(() => {
        resolve(true)
      })
      .catch(() => {
        reject(new Error('cancelled by user'))
      })
  })
}

const moreSwitchList = computed<SwitchItem<ProxyConfig>[]>(() => [
  {
    title: t('capslockled'),
    label: t('capslockled_label'),
    model: 'CapsLockLed'
  },
  {
    title: t('capsunlock'),
    label: t('capsunlock_label'),
    model: 'CapsUnlock'
  },
  {
    title: t('wheelthrough'),
    label: t('wheelthrough_label'),
    model: 'WheelThrough'
  },
  {
    title: t('wheelnatural'),
    label: t('wheelnatural_label'),
    model: 'WheelNatural'
  },
  {
    title: t('autoclip'),
    label: t('autoclip_label'),
    model: 'AutoClip'
  },
  {
    title: t('fastpaste'),
    label: t('fastpaste_label'),
    model: 'FastPaste'
  },
  {
    title: t('administrator'),
    label: t('administrator_label'),
    model: 'Administrator'
  }
])

const VolumeSoundList = computed<SelectOption[]>(() => [
  {
    value: 0,
    label: t('volume0')
  },
  {
    value: 1,
    label: t('volume1')
  }
])

const KeySoundList = computed<SelectOption[]>(() => [
  {
    value: 0,
    label: t('key0')
  },
  {
    value: 1,
    label: t('key1')
  },
  {
    value: 2,
    label: t('key2')
  },
  {
    value: 3,
    label: t('key3')
  },
  {
    value: 4,
    label: t('key4')
  }
])

const OcrApiList = computed<SelectOption[]>(() => [
  {
    value: 0,
    label: t('ocr_own')
  },
  {
    value: 1,
    label: t('ocr_youdao')
  },
  {
    value: 2,
    label: t('ocr_paddle')
  }
])

interface ProxyConfig {
  MouseGestureOpen: boolean
  WheelSwitch: boolean
  WheelEdgeOpen: boolean
  HotCornerOpen: boolean
  ClipboardManagerOpen: boolean
  KeycastOpen: boolean
  AltDrag: boolean
  WheelAltControl: boolean
  VolumeControlSound: boolean
  KeySound: boolean
  ShowIme: boolean
  QuickJump: boolean
  IgnoreFullScreen: boolean
  ShowTrayIcon: boolean
  CapsLockLed: boolean
  CapsUnlock: boolean
  WheelThrough: boolean
  WheelNatural: boolean
  AutoClip: boolean
  FastPaste: boolean
  Administrator: boolean
  VolumeSoundIndex: number
  KeySoundIndex: number
  OcrService: number
}

const proxy = computed<ProxyConfig>(() => ({
  MouseGestureOpen: cfg.value.MouseGesture?.Open ?? false,
  WheelSwitch: cfg.value.MouseGesture?.WheelSwitch ?? false,
  WheelEdgeOpen: cfg.value.WheelEdge?.Open ?? false,
  HotCornerOpen: cfg.value.HotCorner?.Open ?? false,
  ClipboardManagerOpen: cfg.value.ClipboardManager?.Open ?? false,
  KeycastOpen: cfg.value.Keycast?.Open ?? false,
  AltDrag: cfg.value.AltDrag ?? true,
  WheelAltControl: cfg.value.WheelAltControl ?? false,
  VolumeControlSound: cfg.value.VolumeControlSound ?? false,
  KeySound: cfg.value.KeySound ?? false,
  ShowIme: cfg.value.ShowIme ?? false,
  QuickJump: cfg.value.QuickJump ?? false,
  IgnoreFullScreen: cfg.value.IgnoreFullScreen ?? false,
  ShowTrayIcon: cfg.value.ShowTrayIcon ?? true,
  CapsLockLed: cfg.value.CapsLockLed ?? false,
  CapsUnlock: cfg.value.CapsUnlock ?? false,
  WheelThrough: cfg.value.WheelThrough ?? false,
  WheelNatural: cfg.value.WheelNatural ?? false,
  AutoClip: cfg.value.AutoClip ?? false,
  FastPaste: cfg.value.FastPaste ?? false,
  Administrator: cfg.value.Administrator ?? false,
  VolumeSoundIndex: cfg.value.VolumeSoundIndex ?? 0,
  KeySoundIndex: cfg.value.KeySoundIndex ?? 0,
  OcrService: cfg.value.OcrService ?? 0
}))

const sections = {
  MouseGestureOpen: 'MouseGesture', WheelSwitch: 'MouseGesture', WheelEdgeOpen: 'WheelEdge',
  HotCornerOpen: 'HotCorner', ClipboardManagerOpen: 'ClipboardManager', KeycastOpen: 'Keycast'
} as const

function setOption(key: keyof ProxyConfig, value: boolean | number | string) {
  if (Object.hasOwn(sections, key)) {
    const section = sections[key as keyof typeof sections]
    const field = key === 'WheelSwitch' ? 'WheelSwitch' : 'Open'
    store.commit('updateConfig', { key: section, value: { ...cfg.value[section], [field]: value } })
  } else {
    store.commit('updateConfig', { key, value })
  }
}

function handleCollpasedChange (state: import('element-plus').CollapseModelValue) {
  if (Array.isArray(state) ? state.length : state !== '') {
    setTimeout(() => {
      const content = document.querySelector('.content-area')
      if (content) {
        content.scrollTo({
          top: content.scrollHeight + 50,
          behavior: 'smooth'
        })
      }
    }, 350)
  }
}
</script>

<style lang="less" scoped>
.switch-page {
  &:extend(.page-container);
}

// Collapse styling
:deep(.el-collapse) {
  border: none;

  .el-collapse-item {
    &__header {
      background: transparent;
      border: none;
      padding: 0;
      height: auto;
      font-size: inherit;
      color: inherit;

      &:hover {
        color: var(--primary-color);
      }
    }

    &__arrow {
      margin-left: 8px;
    }

    &__wrap {
      background: transparent;
      border: none;
    }

    &__content {
      padding: 0;
    }
  }
}
</style>
