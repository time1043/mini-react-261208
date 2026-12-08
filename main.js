const vnode = {
  type: 'div',
  props: {
    id: 'app',
    children: 'hi', // text
  },
}

function render(vnode, container) {
  const dom = document.createElement(vnode.type)

  // handle props
  Object.keys(vnode.props)
    .filter((key) => key !== 'children')
    .forEach((key) => {
      dom[key] = vnode.props[key]
    })
  // handle children
  const { children } = vnode.props
  const textNode = document.createTextNode(children)
  dom.append(textNode)

  container.append(dom)
}

const root = document.getElementById('root')
render(vnode, root)
