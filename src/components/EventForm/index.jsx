import './event_form.style.css'

import { FormTitle } from '../FormTitle'
import { Fieldset } from '../Fieldset'
import { Label } from '../Label'
import { InputForm } from '../InputForm'
import { Select } from '../Select'
import { Button } from '../Button'


export function EventForm({ themes }) {

  function handleForm(formData) {
    console.log('Opa, ta na hora de criar um novo evento', formData)
    const event = [
      {
        cover: formData.get('cover'),
        theme: themes.find(function (item) {
          return item.id == formData.get('eventTheme')
        }),
        date: new Date(formData.get('eventDate')),
        title: formData.get('eventName')
      }
    ]
    console.log("esse é o evento", event)
  }
  
  return (
    <form className="event_form" action={handleForm}>
      <FormTitle>Preencha para criar um evento:</FormTitle>
      <div className="field">
        <Fieldset>
          <Label htmlFor="eventName">
            Qual o nome do evento?
          </Label>
          <InputForm
            type="text"
            id="eventName"
            placeholder="Summer dev hits"
            name="eventName"
          />
        </Fieldset>
        <Fieldset>
          <Label htmlFor="cover">
            Qual o endereço da imagem de capa?
          </Label>
          <InputForm
            type="text"
            id="cover"
            placeholder="http://..."
            name="cover"
          />
        </Fieldset>
        <Fieldset>
          <Label htmlFor="eventDate">
            Data do evento
          </Label>
          <InputForm
            type="date"
            id="eventDate"
            name="eventDate"
          />
        </Fieldset>
        <Fieldset>
          <Label htmlFor="eventTheme">
            Tema do evento
          </Label>
          <Select 
            id="eventTheme" 
            name="eventTheme"
            items={themes}
          >
          </Select>
        </Fieldset>
      </div>
      <div className="actions">
        <Button>Criar evento</Button>
      </div>
    </form>
  )
}