import { useState } from 'react'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas' }
  ]) 
  const [newName, setNewName] = useState('')
  const [showAll, setShowAll] = useState(true)

  const addName = (event) => {
    event.preventDefault()
    console.log(event.target)

    const alreadyThere = persons.some(person => person.name === newName)

    if (alreadyThere) {
      alert(`${newName} is already added to phonebook`)
      return
    }

    const newPerson = { name: newName }
    setPersons(persons.concat(newPerson))
    setNewName('')
  }

  const handleChangeName = (event) => {
    console.log(event.target.value)
    setNewName(event.target.value)
  }  

  const namesToShow = showAll
    ? persons
    : persons.filter(person => person.important === true)

  return (
    <div>
      <h2>Phonebook</h2>
      <div>
        <button onClick={() => setShowAll(!showAll)}>
          show {showAll ? 'important' : 'all'}
        </button>
      </div>

      <form onSubmit={addName}>
        <div>
          name:
          <input
            value={newName}
            onChange={handleChangeName}
          />
          <button type="submit">Add New Name</button>
        </div>
      </form>
      <h2>Numbers</h2>
      {namesToShow.map(person => (
        <div key={person.name}>{person.name}</div>
      ))}
    </div>
  )
}

export default App
