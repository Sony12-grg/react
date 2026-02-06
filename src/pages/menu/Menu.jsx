import React from 'react'

const pizzas = [
    {
      id:1,
      name:'Margherita',
      price: 9.99,
      ingredients: ['Tomato Sauce', 'Mozzarella', 'Basil'],
      extra:null
    },
    {
      id:2,
      name:'Pepperoni',
      price: 12.99,
      ingredients: ['Tomato Sauce', 'Mozzarella', 'Pepperoni'],
      extra:'HOT'
    },
    {
      id:3,
      name:'BBQ Chicken',
      price: 14.99,
      ingredients: ['BBQ Sauce', 'Mozzarella', 'Grilled Chicken', 'Red Onions'],
    }
  ];

export default function Menu() {
  return (
    <div id='menu' className="bg-black text-white py-24 pt-32">
      <h1 className="text-center text-5xl mb-10">THE MENU</h1>
      <div className="bg-white text-black max-w-4xl mx-auto p-5">
        {pizzas.map((pizza) => (
          <div key={pizza.id} className="pb-5">
            <div className="flex justify-between">
              <div>
                <h1 className="text-3xl mb-8">{pizza.name}</h1>
                <p>Ingredients: {pizza.ingredients.join(', ')}</p>
                {pizza.extra && <p>Extra: {pizza.extra}</p>}
              </div>
              <p className="bg-gray-500 text-white max-h-12  px-2 py-3 rounded-sm">${pizza.price}</p>
            </div>
            <hr className="mt-4" />
          </div>
        ))}
      </div>
    </div>
   
  )
}
