import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ProductoItem from '../ProductoItem.vue'

const productoConStock = {
  id: 1,
  nombre: 'Aceite de Palma 1L',
  precio: 12.5,
  stock: 20,
  categoria: 'aceites',
}

const productoSinStock = { ...productoConStock, id: 2, stock: 0 }

describe('ProductoItem', () => {
  it('muestra el nombre y el precio del producto', () => {
    const wrapper = mount(ProductoItem, { props: { producto: productoConStock } })

    expect(wrapper.text()).toContain('Aceite de Palma 1L')
    expect(wrapper.text()).toContain('S/ 12.50')
  })

  it('muestra el stock disponible cuando hay stock', () => {
    const wrapper = mount(ProductoItem, { props: { producto: productoConStock } })

    expect(wrapper.text()).toContain('Stock: 20')
  })

  it('muestra "Agotado" cuando el stock es 0', () => {
    const wrapper = mount(ProductoItem, { props: { producto: productoSinStock } })

    expect(wrapper.text()).toContain('Agotado')
    expect(wrapper.text()).not.toContain('Stock:')
  })

  it('emite "eliminar" y "anular" con el id del producto', async () => {
    const wrapper = mount(ProductoItem, { props: { producto: productoConStock } })

    await wrapper.find('[title="Eliminar"]').trigger('click')
    await wrapper.find('[title="Anular"]').trigger('click')

    expect(wrapper.emitted('eliminar')[0]).toEqual([1])
    expect(wrapper.emitted('anular')[0]).toEqual([1])
  })

  it('emite "editar" con el producto al hacer click en el botón Editar', async () => {
    const wrapper = mount(ProductoItem, { props: { producto: productoConStock } })

    await wrapper.find('[title="Editar"]').trigger('click')

    expect(wrapper.emitted('editar')).toBeTruthy()
    expect(wrapper.emitted('editar')[0][0]).toEqual(productoConStock)
  })
})
