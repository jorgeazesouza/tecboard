import './App.css'
import { useState } from 'react'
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

  const [events, setEvents] = useState([
    {
      cover: 'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_1.png',
      theme: themes[0],
      date: new Date(),
      title: 'Mulheres no Front'
    }
  ])

  function addEvent(event) {
    // events.push(event)
    // console.log('eventos =>', events)
    setEvents([...events, event])
  }
  
  return (
    <main>
      <header>
        <img src="/logo.png" alt="" />
      </header>
      <Banner/>
      <EventForm 
        themes={themes} 
        handleSubmit={addEvent}
      />
      <section className="container">
        {themes.map(function (item) {
          return(
            <section key={item.id}>
              <FormTheme theme={item}/>
              <div className="events">
              {events.map(function (item, index) {
                return <EventCard event={item} key={index}/>
              })}
              </div>
            </section>
          )
        })}
      </section>
    </main>
  )
}

export default App
