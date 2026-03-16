export const initialStore = () => {
  return {
    message: null,
    contacts: []
  };
};

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case 'add_contact':
      return {
        ...store,
        contacts: [...store.contacts, action.payload]
        /* todos: store.todos.map((todo) => (todo.id === id ? { ...todo, background: color } : todo)) */
      };

    case 'delete_contact':
      // const { indexDelete } = action.payload
      return {
        ...store,
        contacts: store.contacts.filter((contact) =>
          contact.id !== action.payload)
      };

    /* case 'read_contact':
      for(store.contacts.length; X=0; X++){
        if (store.contacts[x][id]== action.id)
        {
          return store.contacts[x];
        }
      }
      return "Contacto no encontrado."
      }; */

    case 'load_contacts':
      return {
        ...store,
        contacts: action.payload
      };
    default:
      throw Error('Unknown action.');
  }
}
