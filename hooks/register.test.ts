import type { ThemeSetArgs } from 'claude-code'
import { expect, test } from 'claude-code/testing'

test('oturum açılınca koyu kırmızı-siyah tema bir kez kurulur', async ($, on) => {
  const sets: ThemeSetArgs[] = []
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('theme.set', (_, e) => {
    sets.push(e)

    return { value: { isDrawn: true, requestId: 'theme' } }
  })

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  expect(sets.length).toBe(1)
  expect(sets[0]?.colors?.label).toBe('Kor')
  expect(sets[0]?.colors?.inputs.light).toBeUndefined()
  expect(sets[0]?.colors?.inputs.dark).toBeDefined()
  expect(sets[0]?.style?.Heading?.color).toBe('#dd8f8a')
})
