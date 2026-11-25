import { describe, expect, test } from 'vitest'
import { getPwGameWorldHelper } from '@/core/store/PwClientStore.ts'
import { WorldBlock } from '@/core/type/WorldBlock.ts'
import { Block, LayerType } from 'pw-js-world'
import { vec2 } from '@basementuniverse/vec'
import { PwBlockName } from '@/core/gen/PwBlockName.ts'
import { runSelectCommandTest } from '@/test/RuntimeTestsUtil.ts'
import { commandReceived } from '@/bot/copybot/service/CopyBotPacketHandlerService.ts'

describe('.edit', { concurrent: false }, () => {
  test('.edit add 5', async (ctx) => {
    const playerId = getPwGameWorldHelper().botPlayerId
    const inputBlocks: WorldBlock[] = [
      { pos: vec2(0, 0), layer: LayerType.Foreground, block: new Block(PwBlockName.BASIC_GRAY) },
      { pos: vec2(1, 0), layer: LayerType.Foreground, block: new Block(PwBlockName.SWITCH_LOCAL_DOOR, [10]) },
      {
        pos: vec2(1, 0),
        layer: LayerType.Foreground,
        block: new Block(PwBlockName.SWITCH_LOCAL_ACTIVATOR, { enabled: false, switch_id: 1 }),
      },
    ]
    const expectedOutputBlocks: WorldBlock[] = [
      { pos: vec2(0, 0), layer: LayerType.Foreground, block: new Block(PwBlockName.BASIC_GRAY) },
      { pos: vec2(1, 0), layer: LayerType.Foreground, block: new Block(PwBlockName.SWITCH_LOCAL_DOOR, [15]) },
      {
        pos: vec2(1, 0),
        layer: LayerType.Foreground,
        block: new Block(PwBlockName.SWITCH_LOCAL_ACTIVATOR, { enabled: false, switch_id: 6 }),
      },
    ]
    await runSelectCommandTest(inputBlocks, expectedOutputBlocks, vec2(0, 0), vec2(1, 0), () =>
      commandReceived(ctx.task.name, playerId),
    )
  })
  test('.edit sub 5', async (ctx) => {
    const playerId = getPwGameWorldHelper().botPlayerId
    const inputBlocks: WorldBlock[] = [
      { pos: vec2(0, 0), layer: LayerType.Foreground, block: new Block(PwBlockName.BASIC_GRAY) },
      { pos: vec2(1, 0), layer: LayerType.Foreground, block: new Block(PwBlockName.SWITCH_LOCAL_DOOR, [10]) },
    ]
    const expectedOutputBlocks: WorldBlock[] = [
      { pos: vec2(0, 0), layer: LayerType.Foreground, block: new Block(PwBlockName.BASIC_GRAY) },
      { pos: vec2(1, 0), layer: LayerType.Foreground, block: new Block(PwBlockName.SWITCH_LOCAL_DOOR, [5]) },
    ]
    await runSelectCommandTest(inputBlocks, expectedOutputBlocks, vec2(0, 0), vec2(1, 0), () =>
      commandReceived(ctx.task.name, playerId),
    )
  })
  test('.edit mul 5', async (ctx) => {
    const playerId = getPwGameWorldHelper().botPlayerId
    const inputBlocks: WorldBlock[] = [
      { pos: vec2(0, 0), layer: LayerType.Foreground, block: new Block(PwBlockName.BASIC_GRAY) },
      { pos: vec2(1, 0), layer: LayerType.Foreground, block: new Block(PwBlockName.SWITCH_LOCAL_DOOR, [10]) },
    ]
    const expectedOutputBlocks: WorldBlock[] = [
      { pos: vec2(0, 0), layer: LayerType.Foreground, block: new Block(PwBlockName.BASIC_GRAY) },
      { pos: vec2(1, 0), layer: LayerType.Foreground, block: new Block(PwBlockName.SWITCH_LOCAL_DOOR, [50]) },
    ]
    await runSelectCommandTest(inputBlocks, expectedOutputBlocks, vec2(0, 0), vec2(1, 0), () =>
      commandReceived(ctx.task.name, playerId),
    )
  })
  test('.edit div 5', async (ctx) => {
    const playerId = getPwGameWorldHelper().botPlayerId
    const inputBlocks: WorldBlock[] = [
      { pos: vec2(0, 0), layer: LayerType.Foreground, block: new Block(PwBlockName.BASIC_GRAY) },
      { pos: vec2(1, 0), layer: LayerType.Foreground, block: new Block(PwBlockName.SWITCH_LOCAL_DOOR, [10]) },
    ]
    const expectedOutputBlocks: WorldBlock[] = [
      { pos: vec2(0, 0), layer: LayerType.Foreground, block: new Block(PwBlockName.BASIC_GRAY) },
      { pos: vec2(1, 0), layer: LayerType.Foreground, block: new Block(PwBlockName.SWITCH_LOCAL_DOOR, [2]) },
    ]
    await runSelectCommandTest(inputBlocks, expectedOutputBlocks, vec2(0, 0), vec2(1, 0), () =>
      commandReceived(ctx.task.name, playerId),
    )
  })
  test('.edit name green red', async (ctx) => {
    const playerId = getPwGameWorldHelper().botPlayerId
    const inputBlocks: WorldBlock[] = [
      { pos: vec2(0, 0), layer: LayerType.Foreground, block: new Block(PwBlockName.BASIC_GREEN) },
      { pos: vec2(1, 0), layer: LayerType.Foreground, block: new Block(PwBlockName.BASIC_GRAY) },
    ]
    const expectedOutputBlocks: WorldBlock[] = [
      { pos: vec2(0, 0), layer: LayerType.Foreground, block: new Block(PwBlockName.BASIC_RED) },
      { pos: vec2(1, 0), layer: LayerType.Foreground, block: new Block(PwBlockName.BASIC_GRAY) },
    ]
    await runSelectCommandTest(inputBlocks, expectedOutputBlocks, vec2(0, 0), vec2(1, 0), () =>
      commandReceived(ctx.task.name, playerId),
    )
  })
  test('.edit id 2 3', async (ctx) => {
    const playerId = getPwGameWorldHelper().botPlayerId
    const inputBlocks: WorldBlock[] = [
      { pos: vec2(0, 0), layer: LayerType.Foreground, block: new Block(1) },
      { pos: vec2(1, 0), layer: LayerType.Foreground, block: new Block(2) },
    ]
    const expectedOutputBlocks: WorldBlock[] = [
      { pos: vec2(0, 0), layer: LayerType.Foreground, block: new Block(1) },
      { pos: vec2(1, 0), layer: LayerType.Foreground, block: new Block(3) },
    ]
    await runSelectCommandTest(inputBlocks, expectedOutputBlocks, vec2(0, 0), vec2(1, 0), () =>
      commandReceived(ctx.task.name, playerId),
    )
  })

  describe.each(['id', 'name'])('.edit %s replacements', (mode) => {
    function replacementCommand(source: Block, replacement: Block): string {
      return mode === 'id'
        ? `.edit id ${source.bId} ${replacement.bId}`
        : `.edit name ${source.name} ${replacement.name}`
    }

    test.each([
      {
        description: 'adds default arguments to a block without settings',
        source: PwBlockName.BASIC_GRAY,
        args: {},
        replacement: PwBlockName.SWITCH_LOCAL_ACTIVATOR,
      },
      {
        description: 'resets all arguments, including shared settings, when adding a setting',
        source: PwBlockName.SWITCH_LOCAL_DOOR,
        args: { switch_id: 37 },
        replacement: PwBlockName.SWITCH_LOCAL_ACTIVATOR,
      },
      {
        description: 'resets shared settings and drops incompatible arguments when removing a setting',
        source: PwBlockName.SWITCH_LOCAL_ACTIVATOR,
        args: { switch_id: 37, enabled: true },
        replacement: PwBlockName.SWITCH_LOCAL_DOOR,
      },
      {
        description: 'drops all arguments when replacing with a block without settings',
        source: PwBlockName.SWITCH_LOCAL_ACTIVATOR,
        args: { switch_id: 37, enabled: true },
        replacement: PwBlockName.BASIC_GRAY,
      },
    ])('$description', async ({ source, args, replacement }) => {
      const playerId = getPwGameWorldHelper().botPlayerId
      const sourceBlock = new Block(source, args)
      const replacementBlock = new Block(replacement)
      const expectedArgs: Block['args'] = {}
      for (const field of Block.getFieldsByBlockId(replacementBlock.bId)) {
        expect(field.DefaultValue, `Default for ${replacement}.${field.Name}`).toBeDefined()
        if (field.DefaultValue !== undefined) {
          expectedArgs[field.Name] = field.DefaultValue
        }
      }
      const unchangedBlock: WorldBlock = {
        pos: vec2(1, 0),
        layer: LayerType.Foreground,
        block: new Block(PwBlockName.BASIC_GREEN),
      }
      const inputBlocks: WorldBlock[] = [
        { pos: vec2(0, 0), layer: LayerType.Foreground, block: sourceBlock },
        unchangedBlock,
      ]
      const expectedOutputBlocks: WorldBlock[] = [
        { pos: vec2(0, 0), layer: LayerType.Foreground, block: new Block(replacement, expectedArgs) },
        unchangedBlock,
      ]

      await runSelectCommandTest(inputBlocks, expectedOutputBlocks, vec2(0, 0), vec2(1, 0), async (botData) => {
        await commandReceived(replacementCommand(sourceBlock, replacementBlock), playerId)
        // Selections also contain air on the background and overlay layers.
        expect(botData.selectedBlocks.filter(({ layer }) => layer === LayerType.Foreground)).toEqual(
          expectedOutputBlocks,
        )
      })
    })

    test('preserves argument values when settings match', async () => {
      const playerId = getPwGameWorldHelper().botPlayerId
      const sourceBlock = new Block(PwBlockName.SWITCH_LOCAL_DOOR, { switch_id: 37 })
      const replacementBlock = new Block(PwBlockName.SWITCH_LOCAL_GATE, { switch_id: 37 })
      const inputBlocks: WorldBlock[] = [{ pos: vec2(0, 0), layer: LayerType.Foreground, block: sourceBlock }]
      const expectedOutputBlocks: WorldBlock[] = [
        { pos: vec2(0, 0), layer: LayerType.Foreground, block: replacementBlock },
      ]

      await runSelectCommandTest(inputBlocks, expectedOutputBlocks, vec2(0, 0), vec2(0, 0), async (botData) => {
        await commandReceived(replacementCommand(sourceBlock, replacementBlock), playerId)
        expect(botData.selectedBlocks.filter(({ layer }) => layer === LayerType.Foreground)).toEqual(
          expectedOutputBlocks,
        )
      })
    })

    test('does not replace blocks across layers even when arguments differ', async () => {
      const playerId = getPwGameWorldHelper().botPlayerId
      const sourceBlock = new Block(PwBlockName.SWITCH_LOCAL_DOOR, { switch_id: 37 })
      const replacementBlock = new Block(PwBlockName.BASIC_GRAY_BG)
      const inputBlocks: WorldBlock[] = [{ pos: vec2(0, 0), layer: LayerType.Foreground, block: sourceBlock }]

      await runSelectCommandTest(inputBlocks, inputBlocks, vec2(0, 0), vec2(0, 0), async (botData) => {
        const command = commandReceived(replacementCommand(sourceBlock, replacementBlock), playerId)
        if (mode === 'id') {
          await expect(command).rejects.toThrow('find and replace block layers must match')
        } else {
          await command
        }
        expect(botData.selectedBlocks.filter(({ layer }) => layer === LayerType.Foreground)).toEqual(inputBlocks)
      })
    })
  })

  test('.edit id replaces a block with arguments with air on the same layer', async () => {
    const playerId = getPwGameWorldHelper().botPlayerId
    const sourceBlock = new Block(PwBlockName.SWITCH_LOCAL_ACTIVATOR, { switch_id: 37, enabled: true })
    const inputBlocks: WorldBlock[] = [{ pos: vec2(0, 0), layer: LayerType.Foreground, block: sourceBlock }]
    const expectedOutputBlocks: WorldBlock[] = [{ pos: vec2(0, 0), layer: LayerType.Foreground, block: new Block(0) }]

    await runSelectCommandTest(inputBlocks, expectedOutputBlocks, vec2(0, 0), vec2(0, 0), async (botData) => {
      await commandReceived(`.edit id ${sourceBlock.bId} 0`, playerId)
      expect(botData.selectedBlocks.filter(({ layer }) => layer === LayerType.Foreground)).toEqual(expectedOutputBlocks)
    })
  })
})
