const root = document.getElementById('root')

const app = document.createElement('div')
app.id = 'app'

const text = document.createTextNode('')
text.nodeValue = 'hi'

root.append(app)
app.append(text)
