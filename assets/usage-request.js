(() => {
  const form = document.getElementById('order')
  const labels = [...document.querySelectorAll('#plans label')]
  const out = document.getElementById('out')
  const submit = document.getElementById('submit')
  const copy = document.getElementById('copy-application')
  const names = { trial: '试用版（14 天）', pro: '专业版（¥1,980/年·台）', enterprise: '企业版（多机，按需报价）' }
  const formId = form.dataset.formId
  const endpoint = formId ? 'https://formsubmit.co/ajax/' + encodeURIComponent(formId) : ''
  let selectedPlan = 'pro'
  let sending = false
  let reference
  let lastBody

  const pick = plan => {
    selectedPlan = plan
    labels.forEach(label => label.classList.toggle('on', label.dataset.plan === plan))
  }
  const display = message => {
    out.textContent = message
    out.style.display = 'block'
  }
  const readRequest = () => {
    const contactName = form.elements.namedItem('name')
    const contactChannel = form.elements.namedItem('contact')
    contactName.setCustomValidity(contactName.value.trim() ? '' : '请填写联系人。')
    contactChannel.setCustomValidity(contactChannel.value.trim() ? '' : '请填写联系方式。')
    if (!form.reportValidity()) return
    const values = Array.from(new FormData(form), ([key, value]) => [key, value.trim()])
    return { plan: selectedPlan, ...Object.fromEntries(values) }
  }
  const copyRequest = async data => {
    const text = [
      '【臻筑 · 开通申请】',
      '套餐：' + names[data.plan],
      '单位：' + (data.organization || '—'),
      '联系人：' + data.name,
      '联系方式：' + data.contact,
      '机器码：' + (data.machine || '—'),
      '备注：' + (data.note || '—'),
    ].join('\n')
    try {
      await navigator.clipboard.writeText(text)
      display(text + '\n\n已复制，请发给项目组。')
    } catch {
      display(text + '\n\n请选中文字复制，发给项目组。')
    }
  }

  pick(selectedPlan)
  labels.forEach(label => label.addEventListener('click', () => pick(label.dataset.plan)))
  form.addEventListener('input', event => {
    if (event.target instanceof HTMLInputElement) event.target.setCustomValidity('')
  })
  if (endpoint) {
    submit.textContent = '提交申请'
    copy.hidden = false
    copy.style.removeProperty('display')
    document.getElementById('trial-instructions').textContent = '申请通过 FormSubmit 转发给项目组。请只填写联系和授权所需的信息。'
  }
  copy.addEventListener('click', () => {
    const data = readRequest()
    if (data) void copyRequest(data)
  })

  form.addEventListener('submit', async event => {
    event.preventDefault()
    if (sending) return
    const data = readRequest()
    if (!data) return
    if (!endpoint) {
      await copyRequest(data)
      return
    }
    sending = true
    submit.disabled = true
    display('正在提交申请…')
    try {
      const body = JSON.stringify(data)
      if (body !== lastBody) {
        lastBody = body
        reference = 'ZZ-' + crypto.randomUUID().slice(0, 8).toUpperCase()
      }
      const response = await fetch(endpoint, {
        method: 'POST',
        credentials: 'omit',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({
          _subject: '臻筑官网使用权申请 ' + reference,
          _template: 'table',
          '申请编号': reference,
          '套餐': names[data.plan],
          '单位 / 项目组': data.organization,
          '联系人': data.name,
          '电话 / 微信': data.contact,
          '机器码': data.machine,
          '备注': data.note,
        }),
        signal: AbortSignal.timeout(12000),
      })
      if (response.status === 429) {
        display('提交过于频繁，请稍后再试。')
        return
      }
      const result = await response.json()
      if (!response.ok || (result?.success !== true && result?.success !== 'true')) {
        throw new Error('Application not confirmed')
      }
      form.reset()
      pick('pro')
      display('申请已提交。编号 ' + reference + '。')
      lastBody = undefined
    } catch {
      display('暂时无法确认提交结果。表单已保留，你可以重试，或复制申请单发给项目组。')
    } finally {
      sending = false
      submit.disabled = false
    }
  })
  submit.disabled = false
})()
