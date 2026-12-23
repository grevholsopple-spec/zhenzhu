// 两页共用。只有版本号、精确的 GitHub 下载 URL 和 SHA-256 在签名范围内。
(() => {
  'use strict'
  const repo = 'grevholsopple-spec/zhenzhu'
  const releases = 'https://github.com/' + repo + '/releases/'
  const prefix = releases + 'download/'
  const publicKey = '0Af4aXSTTFtOejA0dxnt8NtDGikW4JsZWLrp1d3uACA='
  const knownHash = 'dbb3725b114fddbab49df1ee7bc86e0afc167a44393f3e004c0ab68ed223e68f'
  const floor = { app: '2.1.9', 'beta-app': '2.1.10-beta.1' }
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

  async function getJSON(url) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 7000)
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
    }
  }

  async function verify(channel, manifest, key) {
    if (!manifest) return null
    const { version, url, sha256, sig } = manifest
    const pattern = channel === 'app' ? stablePattern : betaPattern
    if (typeof version !== 'string' || !pattern.test(version) || compare(version, floor[channel]) < 0 ||
        url !== prefix + 'v' + version + '/' + fileName(version) ||
        typeof sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(sha256) ||
        typeof sig !== 'string' || !/^[A-Za-z0-9_-]{86}$/.test(sig)) return null
    if (version === floor[channel] && sha256 !== knownHash) return null
    const payload = 'zhenzhu-app-update/v1\nversion=' + version + '\nurl=' + url + '\nsha256=' + sha256
    try {
      if (await crypto.subtle.verify('Ed25519', key, bytes(sig), new TextEncoder().encode(payload))) {
        return { version, url, sha256, sig }
      }
    } catch { /* 浏览器无法验签时保留已核对过的静态下载入口。 */ }
    return null
  }

  async function channelRelease(channel, key) {
    const storageKey = 'zhenzhu.verified.v1.' + channel
    let previous
    try { previous = JSON.parse(localStorage.getItem(storageKey)) } catch { /* 禁用存储仍可使用 */ }
    const [saved, live] = await Promise.all([
      verify(channel, previous, key),
      getJSON('platforms/' + channel + '.json?t=' + Date.now()).then(item => verify(channel, item, key))
    ])
    if (saved && (!live || compare(saved.version, live.version) >= 0)) return saved
    if (live) {
      try { localStorage.setItem(storageKey, JSON.stringify(live)) } catch { /* 可选的防降级缓存 */ }
    }
    return live
  }

  // 新版大小和说明来自精确标签下同一份公开资产，不采用清单中的未签名元数据。
  async function describe(item, beta) {
    const selector = beta ? '[data-zz-beta-notes]' : '[data-zz-stable-notes]'
    const release = await getJSON('https://api.github.com/repos/' + repo + '/releases/tags/v' + item.version)
    if (!release || release.tag_name !== 'v' + item.version || release.draft !== false ||
        release.prerelease !== beta || !Array.isArray(release.assets)) return
    const asset = release.assets.find(x => x?.browser_download_url === item.url &&
      x.digest === 'sha256:' + item.sha256 && x.name === fileName(item.version))
    if (!asset) return
    if (!beta && Number.isSafeInteger(asset.size) && asset.size > 0) {
      replaceText('[data-zz-size]', Math.round(asset.size / 1048576) + ' MiB')
    }
    if (typeof release.body === 'string' && release.body.trim()) {
      const text = release.body.trim().replace(/\s+/g, ' ')
      replaceText(selector, text.length > 220 ? text.slice(0, 220) + '…' : text)
    }
  }

  function render(stable, beta) {
    if (stable) {
      const { version, sha256, url } = stable
      // 兼容编号与安装版号可不同。只有两条已验签清单指向同一文件时才关联版号。
      const installed = sha256 === knownHash ? floor['beta-app']
        : beta && beta.sha256 === sha256 && compare(beta.version, version) > 0 ? beta.version : null
      replaceText('[data-zz-release]', version)
      replaceText('[data-zz-ver]', installed ?? '')
      document.querySelectorAll('[data-zz-install-info]').forEach(el => { el.hidden = !installed })
      replaceText('[data-zz-file]', fileName(version))
      replaceText('[data-zz-sha]', sha256.toUpperCase())
      link('[data-zz-update-download]', url)
      link('#m2', 'https://gh-proxy.com/' + url)
      link('#m3', 'https://ghproxy.net/' + url)
      link('[data-zz-stable-tag]', releases + 'tag/v' + version)
      if (version !== floor.app) {
        replaceText('[data-zz-size]', '见发布页')
        replaceText('[data-zz-stable-notes]', '本次更新内容请查看正式发布记录。')
        void describe(stable, false)
      }
    }
    if (beta) {
      replaceText('[data-zz-beta]', beta.version)
      link('[data-zz-beta-download]', beta.url)
      link('[data-zz-beta-tag]', releases + 'tag/v' + beta.version)
      if (beta.version !== floor['beta-app']) {
        replaceText('[data-zz-beta-notes]', '本次更新内容请查看预发布记录。')
        if (document.querySelector('[data-zz-beta-notes]')) void describe(beta, true)
      }
    }
    const current = stable?.version ?? floor.app
    const preview = beta?.version ?? floor['beta-app']
    if (preview === floor['beta-app'] && stable && stable.sha256 !== knownHash) {
      replaceText('[data-zz-beta-notes]', '臻算支持导入山海酒店清单汇总表，并按装修做法一键组价。')
    }
    if (compare(preview, current) <= 0) replaceText('[data-zz-beta-label]', '历史预发布版')
  }

  async function refresh() {
    const key = await crypto.subtle.importKey('raw', bytes(publicKey), 'Ed25519', false, ['verify'])
    const [stable, beta] = await Promise.all([channelRelease('app', key), channelRelease('beta-app', key)])
    render(stable, beta)
  }
  refresh().catch(() => { /* 保持静态基线，禁止采用未验签的新链接。 */ })
})()
