// 两页共用。只有版本号、精确的 GitHub 下载 URL 和 SHA-256 在签名范围内。
(() => {
  'use strict'
  // Published manifests sign the original URL. Release metadata lives under the new owner.
  const repo = 'likexian2007-cloud/zhenzhu'
  const releases = 'https://github.com/' + repo + '/releases/'
  const prefix = 'https://github.com/grevholsopple-spec/zhenzhu/releases/download/'
  const publicKey = '0Af4aXSTTFtOejA0dxnt8NtDGikW4JsZWLrp1d3uACA='
  const knownHash = 'dbb3725b114fddbab49df1ee7bc86e0afc167a44393f3e004c0ab68ed223e68f'
  const stableHash = '9ca47018f4e3a4b670b3855b903f52722309475153e4fd2a86bc7e1332b04bba'
  const floor = { app: '4.6.9', 'beta-app': '2.1.10-beta.1' }
  const stablePattern = /^(?:0|[1-9]\d{0,5})(?:\.(?:0|[1-9]\d{0,5})){2}$/
  const betaPattern = /^(?:0|[1-9]\d{0,5})(?:\.(?:0|[1-9]\d{0,5})){2}-beta\.(?:0|[1-9]\d{0,5})$/
  const bytes = value => Uint8Array.from(atob(value.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))
  const replaceText = (selector, value) => document.querySelectorAll(selector).forEach(el => { el.textContent = value })
  const link = (selector, url) => document.querySelectorAll(selector).forEach(el => { el.href = url })
  const fileName = v => 'zhenzhu-' + v + '-win-x64.exe'

  function compare(a, b) {
    const parts = v => v.replace('-beta.', '.').split('.').map(Number)
    const x = parts(a), y = parts(b)
    for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i]
    return (x[3] ?? Infinity) === (y[3] ?? Infinity) ? 0 : (x[3] ?? Infinity) - (y[3] ?? Infinity)
  }

  // 页面内的版本下限独立于本地存储，禁用或清空存储也不能使当前页面回退。
  const shown = {
    app: { version: floor.app, sha256: stableHash },
    'beta-app': { version: floor['beta-app'], sha256: knownHash }
  }

  async function getJSON(url, signal) {
    if (signal?.aborted) return null
    const controller = new AbortController()
    const cancel = () => controller.abort()
    signal?.addEventListener('abort', cancel, { once: true })
    const timer = setTimeout(cancel, 7000)
    try {
      const response = await fetch(url, {
        cache: 'no-store', credentials: 'omit', redirect: 'error', signal: controller.signal
      })
      if (!response.ok) return null
      return await response.json()
    } catch {
      return null
    } finally {
      clearTimeout(timer)
      signal?.removeEventListener('abort', cancel)
    }
  }

  async function verify(channel, manifest, key) {
    if (!manifest) return null
    if (channel === 'app' && (typeof manifest.version !== 'string' || !stablePattern.test(manifest.version) || compare(manifest.version, floor.app) < 0)) return null
    const { version, sha256, sig } = manifest
    const url = channel === 'app' ? manifest.installerUrl : manifest.url
    const pattern = channel === 'app' ? stablePattern : betaPattern
    if (typeof version !== 'string' || !pattern.test(version) || compare(version, floor[channel]) < 0 ||
        url !== prefix + 'v' + version + '/' + fileName(version) ||
        typeof sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(sha256) ||
        typeof sig !== 'string' || !/^[A-Za-z0-9_-]{86}$/.test(sig)) return null
    if (version === floor[channel] && sha256 !== (channel === 'app' ? stableHash : knownHash)) return null
    const purpose = channel === 'app' ? 'zhenzhu-first-install/v1' : 'zhenzhu-app-update/v1'
    const payload = purpose + '\nversion=' + version + '\nurl=' + url + '\nsha256=' + sha256
    try {
      if (await crypto.subtle.verify('Ed25519', key, bytes(sig), new TextEncoder().encode(payload))) {
        return { version, url, sha256, sig }
      }
    } catch { /* 浏览器无法验签时保留已核对过的静态下载入口。 */ }
    return null
  }

  async function channelRelease(channel, key, signal) {
    const storageKey = 'zhenzhu.download.v2.' + channel
    const data = await getJSON('platforms/' + (channel === 'app' ? 'first-install' : channel) + '.json?t=' + Date.now(), signal)
    const live = await verify(channel, data, key)
    // 跨标签页也可能已收到新版，在网络返回后再核对缓存。
    let raw
    try { raw = localStorage.getItem(storageKey) } catch { /* 可禁用存储 */ }
    let saved
    try { saved = await verify(channel, JSON.parse(raw), key) } catch { /* 忽略损坏的缓存 */ }
    const best = saved && (!live || compare(saved.version, live.version) >= 0) ? saved : live
    const current = shown[channel]
    if (signal.aborted || !best || compare(best.version, current.version) < 0 ||
        (best.version === current.version && best.sha256 !== current.sha256)) return current
    if (best === live) {
      try {
        if (localStorage.getItem(storageKey) === raw) localStorage.setItem(storageKey, JSON.stringify(channel === 'app' ? { ...live, installerUrl: live.url, url: undefined } : live))
      } catch { /* 可禁用存储 */ }
    }
    return best.version === current.version ? current : best
  }

  // 新版大小和说明来自精确标签下同一份公开资产，不采用清单中的未签名元数据。
  async function describe(item, beta) {
    const selector = beta ? '[data-zz-beta-notes]' : '[data-zz-stable-notes]'
    const release = await getJSON('https://api.github.com/repos/' + repo + '/releases/tags/v' + item.version)
    if (shown[beta ? 'beta-app' : 'app'] !== item) return
    if (!release || release.tag_name !== 'v' + item.version || release.draft !== false ||
        release.prerelease !== beta || !Array.isArray(release.assets)) return
    const assetUrl = releases + 'download/v' + item.version + '/' + fileName(item.version)
    const asset = release.assets.find(x => x?.browser_download_url === assetUrl &&
      x.digest === 'sha256:' + item.sha256 && x.name === fileName(item.version))
    if (!asset) return
    if (!beta && Number.isSafeInteger(asset.size) && asset.size > 0) {
      replaceText('[data-zz-bytes]', asset.size + ' 字节')
      replaceText('[data-zz-size]', Math.round(asset.size / 1048576) + ' MiB')
    }
    if (typeof release.body === 'string' && release.body.trim()) {
      const text = release.body.trim().replace(/\s+/g, ' ')
      replaceText(selector, text.length > 220 ? text.slice(0, 220) + '…' : text)
    }
  }

  function render(stable, beta) {
    const stableChanged = stable !== shown.app
    const betaChanged = beta !== shown['beta-app']
    if (!stableChanged && !betaChanged) return
    shown.app = stable
    shown['beta-app'] = beta

    if (stableChanged) {
      const { version, sha256 } = stable
      const url = releases + 'download/v' + version + '/' + fileName(version)
      replaceText('[data-zz-release]', version)
      replaceText('[data-zz-file]', fileName(version))
      replaceText('[data-zz-sha]', sha256.toUpperCase())
      link('[data-zz-update-download]', url)
      link('#m2', 'https://gh-proxy.com/' + url)
      link('#m3', 'https://ghproxy.net/' + url)
      link('[data-zz-stable-tag]', releases + 'tag/v' + version)
      replaceText('[data-zz-size]', '见发布页')
      replaceText('[data-zz-bytes]', '见发布页')
      replaceText('[data-zz-stable-notes]', '本次更新内容请查看正式发布记录。')
      void describe(stable, false)
    }
    if (betaChanged) {
      replaceText('[data-zz-beta]', beta.version)
      link('[data-zz-beta-download]', beta.url)
      link('[data-zz-beta-tag]', releases + 'tag/v' + beta.version)
      replaceText('[data-zz-beta-notes]', '本次更新内容请查看预发布记录。')
      if (document.querySelector('[data-zz-beta-notes]')) void describe(beta, true)
    } else if (beta.version === floor['beta-app'] && stable.sha256 !== knownHash) {
      replaceText('[data-zz-beta-notes]', '臻算支持导入山海酒店清单汇总表，并按装修做法一键组价。')
    }

    // 安装版号只采用已核对的历史映射，或两个已验签的同一文件。
    const newerBeta = compare(beta.version, stable.version) > 0
    const installed = stable.sha256 === knownHash ? floor['beta-app']
      : newerBeta && beta.sha256 === stable.sha256 ? beta.version : null
    replaceText('[data-zz-ver]', installed ?? '')
    document.querySelectorAll('[data-zz-install-info]').forEach(el => { el.hidden = !installed })
    replaceText('[data-zz-beta-label]', newerBeta ? '预发布版' : '历史预发布版')
  }

  async function start() {
    const key = await crypto.subtle.importKey('raw', bytes(publicKey), 'Ed25519', false, ['verify'])
    let timer, active
    let pending = false
    const visible = () => !document.hidden && navigator.onLine !== false

    async function refresh() {
      if (!visible()) return
      if (active) {
        pending = true
        return
      }
      active = new AbortController()
      const { signal } = active
      try {
        const [stable, beta] = await Promise.all([
          channelRelease('app', key, signal), channelRelease('beta-app', key, signal)
        ])
        if (!signal.aborted && visible()) render(stable, beta)
      } catch { /* 单次检查失败保留已验证的版本，下轮继续。 */ }
      finally {
        active = null
        if (pending) {
          pending = false
          void refresh()
        }
      }
    }

    function reschedule() {
      clearInterval(timer)
      if (!visible()) {
        pending = false
        active?.abort()
        return
      }
      timer = setInterval(refresh, 30000)
      void refresh()
    }
    document.addEventListener('visibilitychange', reschedule)
    window.addEventListener('offline', reschedule)
    window.addEventListener('online', reschedule)
    reschedule()
  }
  start().catch(() => { /* 浏览器不支持验签时保留静态下载入口。 */ })
})()
