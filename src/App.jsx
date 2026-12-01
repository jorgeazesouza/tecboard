import './App.css'
import { Banner } from './components/Banner'
import { EventCard } from './components/EventCard'
import { EventForm } from './components/EventForm'
import { FormTheme } from './components/FormTheme'

// no react, componentes são FUNÇÕES

function App() {
  const themes = [
    {
      id: 1,
      name: 'front-end'
    },
    {
      id: 2,
      name: 'back-end'
    },
    {
      id: 3,
      name: 'devops'
    },
    {
      id: 4,
      name: 'inteligência artificial'
    },
    {
      id: 5,
      name: 'data science'
    },
    {
      id: 6,
      name: 'cloud'
    }
  ]

  const events = [
    {
      cover: 'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_1.png',
      theme: themes[0],
      date: new Date(),
      title: 'Mulheres no Front'
    }
  ]
  
  return (
    <main>
      <header>
        <img src="/logo.png" alt="" />
      </header>
      <Banner/>
      <EventForm themes={themes}/>
      {themes.map(function (item) {
        return(
          <section key={item.id}>
            <FormTheme theme={item}/>
            <EventCard event={events[0]}/>
          </section>
        )
      })}
    </main>
  )
}

export default App
