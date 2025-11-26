# Section 2 — Short Response

Write your responses directly in this file. Follow markdown formatting guidelines. Check the rubric.md file to see how your short responses will be graded. 

As a quick guide, check the following before submitting:
- [] Answered all parts of every question
- [] No typos or grammar mistakes (use grammarly!)
- [] Accurately uses relevant technical terminology
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Responses are concise and easy to comprehend

---

## Question 1

In your own words, explain what does _encapsulation_ refer to? Why is this concept beneficial when programming? 

Provide a code snippet to illustrate _encapsulation_.

## Response 1

**Encapsulation** is the idea of grouping data, using methods that operate that data into one single object. In order to correctly apply encapsulation, we use **interfaces**, or "shared boundaries" between two or more components that allow interaction and exchange or information, with **data hiding**. Encapsulation is a useful concept because it:
- Allows us to protect data from being improperly modified
- Reinforces an idea of *clean* and *simple* code that is easily managed
- Separates the notion of "what" and "how" in coding


``` js
const petCollector = {
  owner: 'Felix',
  pets: ['cat', 'turtle'],
  addPet(newPet) {
    this.pets.push(newPet);
  },
  printPets() {
    this.pets.forEach((pet) => {
      console.log(`${this.owner} has a ${pet}`);
    });
  }
}

petCollector.printPets();
// Felix has a cat
// Felix has a turtle

petCollector.addPet('dog');
petCollector.printPets();
// Felix has a cat
// Felix has a turtle
// Felix has a dog
```
In the code above, `petCollector` is an object and has the list of `pets` and the actions you can perform with the list: `addPet` and `printPets`. This achieves encapsulation. 

## Question 2

Explain what the `this` keyword is. Why is the `this` keyword useful?

In the code snippet below, what does `this` refer to?

```js
class Counter {
	constructor() {
		this.count = 0;
	}
  increment() {
    this.count++;
  }
}

const counterA = new Counter();
const counterB = new Counter();

counterA.increment();
counterA.increment();
counterA.increment();

counterB.increment();

console.log(counterA.count);
console.log(counterB.count);
```

## Response 2

`this` in Object-Oriented Programming is a keyword that essentially means "The object we are talking about right now." It refers to the **instance** where a **method** is *invoked*. `this` is determined by *how* a function is called, not *where* it is written. Using the `this` keyword is useful because:
- It allows us to have multiple functions that share the same functionality

In the code above, `this` inside the `increment()` method refers to the `count` property, allowing it to access `count`.  

## Question 3

In your own words, explain what **polymorphism** means in OOP. Provide an example in code that demonstrates polymorphism.

## Response 3

**Polymorphism** in Object-Oriented Programming is the idea of different Objects *sharing* the same interface, allowing them to be treated the same way. Polymorphism has the same **method** names shared, although each method implements those methods differently, often called **method overriding**.

``` js
class Champion {
  type() {
    console.log('Champion type');
  }
}

class Mage extends Champion {
  type() {
    console.log('Enchanter');
  }
}

// Champion class has `type()` method with message 'Champion Type'
// Mage class overrides the same `type()` method with modifications 'Enchanter'
```

## Question 4

You're building a game where players can raise different digital pets: Cats, Dogs, and Birds. All pets have have a `name`, `energy` level, and `happiness` level and can all `sleep`. Cats have the ability to `hunt`, dogs have the ability to `chase`, and birds have the ability to `fly`.

**Part A:** Describe in words how you would use inheritance to organize these classes.

**Part B:** Explain one advantage of using inheritance here instead of creating three completely separate classes.

## Response 4

In the scenario above, **inheritance** would let us to organize the **classes** that will be made by allowing the **properties** `name`, `energy`, `happiness`, and `sleep`, to be passed down to all classes since it is specified that all pets can use them. You would have to first create a `Pets` **superclass** that defines these properties, and which all following **subclasses** can *extend* from inherit the shared properties.

One advantage of using inheritance in this scenario over three completely separate classes is that it **saves memory**. By creating three separate classes, you have to then re-write each property over in each one, which, apart from looking less efficient, uses up more memory compared to simply using inheritance.