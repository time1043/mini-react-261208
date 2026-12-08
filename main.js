const vnode = {
  type: 'div',
  props: {
    id: 'app',
  },
}

function render(vnode, container) {
  const dom = document.createElement(vnode.type)

  // handle props
  Object.keys(vnode.props).forEach((key) => {
    dom[key] = vnode.props[key]
  })

  container.append(dom)
}

const root = document.getElementById('root')
render(vnode, root)
