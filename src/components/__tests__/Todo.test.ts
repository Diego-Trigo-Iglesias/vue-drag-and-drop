import { afterEach, beforeEach, expect, test } from 'vitest'
import { createApp, nextTick, type App } from 'vue'
import Todo from '../Todo.vue'

let app: App
let root: HTMLElement

beforeEach(() => {
  root = document.createElement('div')
  document.body.append(root)
  app = createApp(Todo)
  app.mount(root)
})

afterEach(() => {
  app.unmount()
  root.remove()
})

const boards = () => [...root.querySelectorAll<HTMLElement>('.board')]
const titles = () =>
  boards().map((board) => [...board.querySelectorAll('.title')].map((el) => el.textContent))

async function fire(el: Element, type: string, props: object = {}) {
  const event = Object.assign(new Event(type, { bubbles: true, cancelable: true }), props)
  el.dispatchEvent(event)
  await nextTick()
  return event
}

function dataTransfer() {
  const data: Record<string, string> = {}
  return {
    setData: (type: string, value: string) => (data[type] = value),
    getData: (type: string) => data[type] ?? '',
  }
}

async function addItem(text: string, keydown: object = {}) {
  const input = boards()[0].querySelector('input')!
  input.value = text
  await fire(input, 'input')
  await fire(input, 'keydown', { key: 'Enter', ...keydown })
}

test('mueve un item a otra lista al arrastrarlo', async () => {
  const transfer = dataTransfer()
  await fire(boards()[0].querySelector('.item')!, 'dragstart', { dataTransfer: transfer })
  await fire(boards()[1], 'drop', { dataTransfer: transfer })

  expect(titles()).toEqual([[], ['Hola a todos 2', 'Hola a todos']])
})

test('soltar en la misma lista conserva el orden', async () => {
  await addItem('Segundo')
  const transfer = dataTransfer()
  await fire(boards()[0].querySelector('.item')!, 'dragstart', { dataTransfer: transfer })
  await fire(boards()[0], 'drop', { dataTransfer: transfer })

  expect(titles()[0]).toEqual(['Hola a todos', 'Segundo'])
})

test('ignora lo que se arrastra desde fuera', async () => {
  const errors: unknown[] = []
  app.config.errorHandler = (error) => errors.push(error)

  const event = await fire(boards()[1], 'drop', { dataTransfer: dataTransfer() })

  expect(errors).toEqual([])
  expect(event.defaultPrevented).toBe(true)
  expect(titles()).toEqual([['Hola a todos'], ['Hola a todos 2']])
})

test('mueve un item con los botones, sin ratón', async () => {
  await fire(root.querySelector('[aria-label="Move Hola a todos to board-2"]')!, 'click')

  expect(titles()).toEqual([[], ['Hola a todos 2', 'Hola a todos']])
})

test('solo añade items con texto, recortado y fuera de una composición IME', async () => {
  await addItem('   ')
  await addItem('にほん', { isComposing: true })
  await addItem('  Nuevo  ')

  expect(titles()[0]).toEqual(['Hola a todos', 'Nuevo'])
})
