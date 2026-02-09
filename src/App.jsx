import React, { useState } from 'react';
import { BookOpen, Box, Users, Lock } from 'lucide-react';

export default function OOPGuide() {
  const [activeConcept, setActiveConcept] = useState('intro');
  const [carSpeed, setCarSpeed] = useState(0);
  const [dogEnergy, setDogEnergy] = useState(100);

  const concepts = [
    { id: 'intro', title: 'What is OOP?', icon: BookOpen },
    { id: 'classes', title: 'Classes & Objects', icon: Box },
    { id: 'inheritance', title: 'Inheritance', icon: Users },
    { id: 'encapsulation', title: 'Encapsulation', icon: Lock },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Object-Oriented Programming</h1>
        <p className="text-gray-600 mb-8">Learn OOP through interactive examples</p>

        {/* Navigation */}
        <div className="flex gap-4 mb-8 flex-wrap">
          {concepts.map(({ id, title, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveConcept(id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                activeConcept === id
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-indigo-50'
              }`}
            >
              <Icon size={20} />
              {title}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-xl p-8">
          {activeConcept === 'intro' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">What is Object-Oriented Programming?</h2>
              <p className="text-gray-700 mb-4">
                OOP is a way of organizing your code around <strong>objects</strong> — bundles of data and the functions that work with that data. Think of it like building with LEGO blocks, where each block (object) has its own properties and abilities.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
                <p className="text-gray-700">
                  <strong>Real-world analogy:</strong> A car is an object. It has properties (color, speed, fuel) and methods (accelerate, brake, honk). You interact with the car through these methods, not by directly messing with the engine.
                </p>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Four Key Principles:</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 font-bold">1.</span>
                  <span><strong>Classes & Objects:</strong> Blueprints and the things you build from them</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 font-bold">2.</span>
                  <span><strong>Inheritance:</strong> Creating new classes based on existing ones</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 font-bold">3.</span>
                  <span><strong>Encapsulation:</strong> Hiding internal details and showing only what's necessary</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 font-bold">4.</span>
                  <span><strong>Polymorphism:</strong> Different objects responding to the same method in their own way</span>
                </li>
              </ul>
            </div>
          )}

          {activeConcept === 'classes' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Classes & Objects</h2>
              <p className="text-gray-700 mb-4">
                A <strong>class</strong> is like a blueprint or template. An <strong>object</strong> is a specific instance created from that blueprint.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-800 mb-2">The Code:</h3>
                  <pre className="bg-gray-800 text-green-400 p-4 rounded text-sm overflow-x-auto">
{`class Car {
  constructor(brand, color) {
    this.brand = brand;
    this.color = color;
    this.speed = 0;
  }
  
  accelerate() {
    this.speed += 10;
  }
  
  brake() {
    this.speed = Math.max(0, this.speed - 10);
  }
}

// Create objects from the class
const myCar = new Car("Toyota", "Red");
const yourCar = new Car("Honda", "Blue");`}
                  </pre>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-800 mb-2">Try it out:</h3>
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded border-2 border-indigo-200">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="text-4xl">🚗</div>
                        <div>
                          <div className="font-semibold text-gray-800">Red Toyota</div>
                          <div className="text-2xl font-bold text-indigo-600">{carSpeed} mph</div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setCarSpeed(carSpeed + 10)}
                          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
                        >
                          Accelerate
                        </button>
                        <button
                          onClick={() => setCarSpeed(Math.max(0, carSpeed - 10))}
                          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
                        >
                          Brake
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">
                      Each car object has its own brand, color, and speed. They all share the same methods (accelerate, brake) but maintain their own state.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
                <p className="text-gray-700">
                  <strong>Key takeaway:</strong> The class is the recipe, objects are the cookies you bake from it. Each cookie can be different (chocolate chip vs oatmeal), but they all came from the cookie-making process.
                </p>
              </div>
            </div>
          )}

          {activeConcept === 'inheritance' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Inheritance</h2>
              <p className="text-gray-700 mb-4">
                Inheritance lets you create a new class based on an existing one. The new class gets all the properties and methods of the parent, plus you can add new ones or modify existing ones.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-800 mb-2">The Code:</h3>
                  <pre className="bg-gray-800 text-green-400 p-4 rounded text-sm overflow-x-auto">
{`class Animal {
  constructor(name) {
    this.name = name;
    this.energy = 100;
  }
  
  eat() {
    this.energy = Math.min(100, this.energy + 20);
  }
}

// Dog inherits from Animal
class Dog extends Animal {
  constructor(name, breed) {
    super(name);  // Call parent constructor
    this.breed = breed;
  }
  
  bark() {
    console.log("Woof!");
    this.energy -= 5;
  }
  
  play() {
    this.energy = Math.max(0, this.energy - 15);
  }
}

const myDog = new Dog("Buddy", "Golden Retriever");`}
                  </pre>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-800 mb-2">Try it out:</h3>
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded border-2 border-amber-200">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="text-4xl">🐕</div>
                        <div className="flex-1">
                          <div className="font-semibold text-gray-800">Buddy (Golden Retriever)</div>
                          <div className="text-sm text-gray-600 mb-2">Energy: {dogEnergy}/100</div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-amber-500 h-2 rounded-full transition-all"
                              style={{ width: `${dogEnergy}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 flex-wrap">
                        <button
                          onClick={() => setDogEnergy(Math.min(100, dogEnergy + 20))}
                          className="bg-green-500 text-white px-3 py-2 rounded text-sm hover:bg-green-600 transition"
                        >
                          🍖 Eat (from Animal)
                        </button>
                        <button
                          onClick={() => setDogEnergy(Math.max(0, dogEnergy - 5))}
                          className="bg-blue-500 text-white px-3 py-2 rounded text-sm hover:bg-blue-600 transition"
                        >
                          🔊 Bark (Dog only)
                        </button>
                        <button
                          onClick={() => setDogEnergy(Math.max(0, dogEnergy - 15))}
                          className="bg-purple-500 text-white px-3 py-2 rounded text-sm hover:bg-purple-600 transition"
                        >
                          ⚽ Play (Dog only)
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">
                      Dog inherits the <code className="bg-gray-200 px-1 rounded">eat()</code> method from Animal, but also has its own <code className="bg-gray-200 px-1 rounded">bark()</code> and <code className="bg-gray-200 px-1 rounded">play()</code> methods.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
                <p className="text-gray-700">
                  <strong>Key takeaway:</strong> Instead of rewriting code, you build on what already exists. A Dog IS an Animal, so it gets everything Animal has, plus its own special abilities. Saves time and keeps code organized!
                </p>
              </div>
            </div>
          )}

          {activeConcept === 'encapsulation' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Encapsulation</h2>
              <p className="text-gray-700 mb-4">
                Encapsulation means hiding the internal details of how something works and only exposing what's necessary. It's like a TV remote — you press buttons, but you don't need to know about the circuits inside.
              </p>
              
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <h3 className="font-semibold text-gray-800 mb-2">The Code:</h3>
                <pre className="bg-gray-800 text-green-400 p-4 rounded text-sm overflow-x-auto">
{`class BankAccount {
  #balance;  // Private field (the # makes it private)
  
  constructor(initialBalance) {
    this.#balance = initialBalance;
  }
  
  // Public method to deposit
  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
      return true;
    }
    return false;
  }
  
  // Public method to withdraw
  withdraw(amount) {
    if (amount > 0 && amount <= this.#balance) {
      this.#balance -= amount;
      return true;
    }
    return false;
  }
  
  // Public method to check balance
  getBalance() {
    return this.#balance;
  }
}

const account = new BankAccount(1000);
account.deposit(500);        // ✅ Works
console.log(account.#balance); // ❌ Error! Can't access private field
console.log(account.getBalance()); // ✅ Works - use the public method`}
                </pre>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-white p-4 rounded border-2 border-green-200">
                  <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <Lock size={20} className="text-green-600" />
                    Why Encapsulation?
                  </h3>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">✓</span>
                      <span><strong>Protection:</strong> Prevents accidental changes to important data</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">✓</span>
                      <span><strong>Validation:</strong> You can check if inputs are valid before changing data</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">✓</span>
                      <span><strong>Flexibility:</strong> Change internal code without breaking external code</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">✓</span>
                      <span><strong>Simplicity:</strong> Users only see what they need to see</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-white p-4 rounded border-2 border-red-200">
                  <h3 className="font-semibold text-gray-800 mb-3">Without Encapsulation:</h3>
                  <pre className="bg-gray-800 text-red-400 p-3 rounded text-sm overflow-x-auto mb-2">
{`// Anyone can do this! 😱
account.balance = -99999;
account.balance = "hacked!";`}
                  </pre>
                  <p className="text-sm text-gray-600">
                    Direct access means anyone can set invalid values. Encapsulation forces them to use your methods, where you can validate the input.
                  </p>
                </div>
              </div>
              
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
                <p className="text-gray-700">
                  <strong>Key takeaway:</strong> Keep important data private and control how it's accessed. It's like having a vault with a teller window — people can deposit and withdraw, but they can't just walk into the vault and take whatever they want.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-600">
          <p className="text-sm">
            Click through the concepts above to learn more about OOP! Each principle builds on the previous one.
          </p>
        </div>
      </div>
    </div>
  );
}