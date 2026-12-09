function mount(vnode, container) {
  if (typeof vnode.type === 'function') {
    const f = vnode.type(vnode.props)
    mount(f, container)
    return
  }

  const dom =
    vnode.type !== 'TEXT_ELEMENT'
      ? document.createElement(vnode.type)
      : document.createTextNode(vnode.props.nodeValue)

  // handle props
  const props = vnode.props ?? {}
  Object.keys(props)
    .filter((key) => key !== 'children')
    .forEach((key) => {
      if (key.startsWith('on') && typeof props[key] === 'function') {
        dom.addEventListener(key.slice(2).toLowerCase(), props[key])
        return
      }

      dom[key] = props[key]
    })
  // handle children
  const { children } = props
  if (Array.isArray(children)) {
    children.forEach((child) => mount(child, dom)) // recursion
  } else if (typeof children === 'string') {
    const textNode = document.createTextNode(children)
    dom.append(textNode) // exit
  }

  container.append(dom)
}

function createRoot(container) {
  return {
    render(vnode) {
      render(vnode, container)
    },
  }
}

function render(vnode, container) {
  container.replaceChildren() // clear all
  mount(vnode, container) // render
}

export { createRoot, render }
