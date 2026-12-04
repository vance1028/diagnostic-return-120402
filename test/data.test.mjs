import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const fixture = new URL('../data/returns.json', import.meta.url)

test('合成记录保留工位所需的设备与关联事实', async () => {
    const d = JSON.parse(await readFile(fixture, 'utf8'))
    const scans = d.evidence.filter(e => e.type === 'scan')
    assert.equal(scans[0].body, scans[1].body)
    assert.notEqual(scans[0].boot, scans[1].boot)
    assert(!scans[1].media.includes(d.evidence[3].media))
    assert(d.boards[1].separate.includes('usb-queue'))
    assert.equal(d.evidence[4].lastExportLease, d.bodies[0].lease)
    const pulled = d.media.find(m => m.id === scans[0].media[0])
    assert(pulled.blocks[1].startsWith('factory-'))
    assert(d.media.some(m => m.startup?.refs.includes(pulled.id + ':23')))
})
