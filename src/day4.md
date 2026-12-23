Day 4 
Virtual DOM (VDOM)

Virtual DOM is a lightweight JavaScript representation of the UI. Unlike the actual DOM, which consists of browser-managed nodes with properties and methods, React elements are JavaScript objects that describe what the UI should look like.

How React updates the UI:

Instead of directly manipulating the browser DOM whenever state or props change, React:
1. Creates a new description of the UI.
2. Compares it with the previous description through reconciliation.
3. Determines the necessary changes.
4. Commits the necessary changes to the actual DOM.

How does it help?

In traditional imperative DOM manipulation, developers are responsible for identifying and updating all affected DOM elements manually. This can become difficult to manage as application complexity increases and can introduce synchronization bugs.

React follows a declarative approach. Developers update state, and React manages the UI updates through reconciliation and the commit phase.

In imperative approach , every dom updation make changes in actual dom which create inefficiency so in react it create representation , compare and get the changes exist and made the changes in single go.

Important points:
- Virtual DOM is a representation, not the actual browser DOM.
- Changing a React element description alone does not update the UI.
- Actual DOM changes become visible through React's commit process.
- Virtual DOM does not guarantee faster updates than manual DOM manipulation.
- Its primary benefit is simplifying UI management while allowing React to optimize necessary updates.


React rendering lifecycle

1. Trigger phase
A state or props update triggers a render.

2. Render Phase
What happens?
1. React executes the component function.
2. Reads the latest state and props.
3. Creates new React elements (UI description).
4. Reconciliation happens: React compares the previous and new UI descriptions.
5. React determines the necessary changes.
No actual DOM updates here

3. Commit Phase
What happens?
1. React applies necessary changes to the actual DOM.
2. React runs useLayoutEffect cleanup and setup functions.
Actual DOM updates happen here

4. Browser Paint
Browser paints the updated UI on the screen.
Updated UI becomes visible.


5. useEffect
React runs useEffect cleanup and setup functions.
Examples:
- API calls
- Timers
- Event subscriptions
- Synchronizing with external systems



Does Virtual DOM make React faster?

No, Virtual DOM does not automatically make React faster than direct DOM manipulation.

For simple updates where we know exactly which DOM element needs to change, direct DOM manipulation can be faster because it avoids React's rendering and reconciliation overhead.

However, in complex applications with multiple interconnected UI updates, React provides an efficient way to manage UI changes through reconciliation and batching, while reducing the need for manual DOM manipulation.



Diffing Algorithm

Diffing Algorithm is the Algorithm/process which React uses to compare the previous Virtual DOM tree with the newly created Virtual DOM tree to identify what has changed.

In react , does it not changes the entire dom .

Why Does React Use a Heuristic Diffing Algorithm?

The Diffing Algorithm is an algorithm React uses to compare the previous Virtual DOM tree with the new Virtual DOM tree created during the render phase to identify the differences and determine what updates are required in the actual DOM.

Its purpose is to identify the differences between the two trees so React can determine what changes are required in the actual DOM.

**Example:**

Previous Virtual DOM:

```javascript
<div>
  <h1>Hello</h1>
  <p>Welcome</p>
</div>
```

New Virtual DOM:

```javascript
<div>
  <h1>Hello React</h1>
  <p>Welcome</p>
</div>
```

React compares both trees and identifies:

- `div` has not changed.
- `h1` has not changed in type.
- Text inside `h1` has changed.
- `p` has not changed.

Therefore, React updates only the text content of the existing `h1` DOM element instead of recreating the entire DOM tree.

## **2. Why Does React Use the Diffing Algorithm?**

Comparing two complete trees optimally is computationally expensive.

- General tree-diffing algorithms can have a complexity of \\(O(n^3)\\).
- React uses a heuristic approach by making some assumption in general tree-diffing algorithm \\(O(n)\\).

Here, `n` represents the number of elements being compared.

React achieves this efficiency by making two important assumptions about how UI trees usually change.

## **3. Two Main Assumptions of the Diffing Algorithm**

### **Rule 1: Different Element Types Produce Different Trees**

If an element's type changes, React considers the old and new subtrees different.

Example:

Previous tree:

```javascript
<div>
  <h1>Hello</h1>
</div>
```

New tree:

```javascript
<section>
  <h1>Hello</h1>
</section>
```

Here, the parent element changes from `div` to `section`.

React will:

1. Remove the old `div` and its subtree.
2. Create a new `section` and its subtree.
3. Mount the new elements into the actual DOM.

**Important:** The old subtree's component state is not preserved.

### **Rule 2: Same Element Types Are Compared and Updated**

If the element type remains the same, React can reuse the existing element and compare its properties and children.

Example:

Previous tree:

```javascript
<div className="old">
  <h1>Hello</h1>
</div>
```

New tree:

```javascript
<div className="new">
  <h1>Hello</h1>
</div>
```

React identifies:

- Both parent elements are `div`.
- The existing DOM element can be reused.
- `className` needs to be updated.
- The children are compared recursively.

**Important:** Same element type does not mean no update. React still compares the properties and children.

## **4. How Does React Compare Elements of the Same Type?**

There are two important cases.

**A. DOM Elements**

Example:

```javascript
// Previous
<button className="primary" disabled={false}>
  Submit
</button>

// New
<button className="secondary" disabled={true}>
  Submit
</button>
```

React compares their properties:

| Property     | Previous | New       | Result    |
| ------------ | -------- | --------- | --------- |
| Element type | button   | button    | Reuse     |
| className    | primary  | secondary | Update    |
| disabled     | false    | true      | Update    |
| Text         | Submit   | Submit    | No change |

React reuses the existing button DOM element and updates the changed properties.

**B. React Components**

Example:

```javascript
// Previous
<User name="Nitesh" age={23} />

// New
<User name="Nitesh" age={24} />
```

Both elements represent the same component type: `User`.

React can preserve the component's identity and process the new props.

The component generally renders again with the updated props, unless an applicable optimization such as `React.memo` allows it to skip rendering.

## **5. How Does React Handle Lists During Diffing?**

This is an important interview topic.

Consider the following lists.

Previous list:

```javascript
<ul>
  <li>Apple</li>
  <li>Banana</li>
</ul>
```

New list:

```javascript
<ul>
  <li>Orange</li>
  <li>Apple</li>
  <li>Banana</li>
</ul>
```

Without keys, React primarily matches corresponding children by their positions.

| Position | Previous | New    |
| -------- | -------- | ------ |
| 1        | Apple    | Orange |
| 2        | Banana   | Apple  |
| 3        | None     | Banana |

React may update existing elements at those positions instead of recognizing that Apple and Banana have simply shifted.

This can result in unnecessary updates.

### **Why Are Keys Important?**

Keys help React identify which list item corresponds to which item in the previous tree.

Example:

Previous list:

```javascript
<ul>
  <li key="1">Apple</li>
  <li key="2">Banana</li>
</ul>
```

New list:

```javascript
<ul>
  <li key="3">Orange</li>
  <li key="1">Apple</li>
  <li key="2">Banana</li>
</ul>
```

Now React can identify:

- Key `3`: New element; create it.
- Key `1`: Existing element; reuse it.
- Key `2`: Existing element; reuse it.

Keys help React preserve the identity of existing list items even when their positions change.

**Remember:** Keys are used to identify elements among siblings. They are not passed as ordinary props to the component.

## **6. What Happens When a Key Changes?**

Consider:

Previous render:

```javascript
<User key="1" />
```

New render:

```javascript
<User key="2" />
```

Although the component type is still `User`, its key has changed.

React treats it as a different component identity.

As a result:

1. The old component is unmounted.
2. Its local state is discarded.
3. A new component is mounted.
4. Its state starts from the initial value.

**Interview point:** Changing a key can intentionally reset component state.

## **7. Why Should We Avoid Using Array Index as a Key?**

Example:

```javascript
const users = [
  { id: 1, name: "Amit" },
  { id: 2, name: "Rahul" },
  { id: 3, name: "Priya" }
];

{users.map((user, index) => (
  <User key={index} user={user} />
))}
```

Initially:

| User  | Index |
| ----- | ----- |
| Amit  | 0     |
| Rahul | 1     |
| Priya | 2     |

Suppose Rahul is removed.

New list:

| User  | Index |
| ----- | ----- |
| Amit  | 0     |
| Priya | 1     |

React sees that key `1` previously belonged to Rahul but now belongs to Priya.

Consequently, React may reuse Rahul's component instance for Priya.

If the component contains local state, that state can become associated with the wrong user.

**Better approach:**

```javascript
{users.map(user => (
  <User key={user.id} user={user} />
))}
```

Use stable and unique IDs whenever possible.

## **8. Limitations of the Diffing Algorithm**

1. React uses heuristic assumptions rather than finding the mathematically optimal difference for every possible tree.
2. Changing an element type can cause the entire subtree to be recreated.
3. Incorrect or unstable keys can cause unnecessary remounting.
4. Index keys can cause incorrect state association when list items are reordered, inserted, or deleted.

## **9. Diffing Algorithm vs Reconciliation**

These concepts are related but different.

| Diffing Algorithm                   | Reconciliation                                           |
| ----------------------------------- | -------------------------------------------------------- |
| Compares previous and new UI trees. | Broader process of determining how the UI should change. |
| Identifies differences.             | Handles the resulting updates and component identity.    |
| Focuses on comparison.              | Includes more than comparison alone.                     |

**Remember:** Diffing is an important part of reconciliation.

## **10. Interview Questions**

You should be able to answer these without looking at your notes.

1. What is the Diffing Algorithm in React?
2. Why does React use a heuristic Diffing Algorithm?
3. What are the two assumptions behind React's Diffing Algorithm?
4. What happens when an element's type changes?
5. What happens when two elements have the same type but different props?
6. How does React compare lists without keys?
7. Why are keys important in React?
8. What happens when a key changes?
9. Why should we avoid using array indexes as keys?
10. What is the difference between Diffing and Reconciliation?

## **11. Quick Revision**

| Concept                    | Key takeaway                       |
| -------------------------- | ---------------------------------- |
| Diffing                    | Compares previous and new UI trees |
| General tree comparison    | \\(O(n^3)\\)                       |
| React heuristic comparison | Approximately \\(O(n)\\)           |
| Different element types    | Old subtree replaced               |
| Same element types         | Existing element can be reused     |
| Keys                       | Identify list children             |
| Changed key                | New component identity             |
| Index as key               | Risky for changing lists           |
| Diffing vs reconciliation  | Comparison vs broader process      |


React Reconciliation

Reconciliation is the process React uses to determine what changes are required in the UI after compairing previous tree with new tree.

React compares the previous tree with the new tree and determines:
- Which elements can be reused.
- Which elements need to be updated.
- Which elements need to be removed.
- Which new elements need to be created.

after creating the new tree it perform diffing operation (means it compare old tree changes with new tree and get the difference on basis diffing algorithm rules)

after knowing the difference , react perform reconciliation .


Element | Previous Tree | New Tree | Decision
--------|---------------|----------|----------
div     | div           | div      | Reuse
h1      | h1            | h1       | Reuse
Text    | Hello         | Hello    | No change
p       | p             | p        | Reuse
Text    | 0             | 1        | Update


Diffing Algorithm:

The algorithm React uses to compare the previous element tree with the new element tree and identify differences.

Reconciliation:

The broader process of determining how the existing UI should be updated based on difference calculated between previous and new tree.

Reconcilaton is mainly for those who want to update the actual dom on basis of diff, this tell how we make update . 

How Reconciliation Works

The process:
1. State update: setCount(1) schedules an update.
2. Re-render: React executes the component again to calculate the new UI.
3. New element tree: React creates a new description of the UI.
4. diffing algorithm
5. Reconciliation: React compares the new tree with the previous tree.
6. Commit: React applies the necessary DOM mutations.

Reconciliation and Component State
An important aspect of reconciliation is that React tries to preserve component state when it determines that the component represents the same identity in the UI.

If the component re-renders because its state changes, React does not reset the state to 0 every time.

It preserves the existing component identity and its state.

However, if the component is replaced with a different component type or its identity changes because of its position or key, its previous state may be discarded.

React Fiber / Fiber architecture

React Fiber is the internal reconciliation architecture introduced in React 16 to manage, organize, prioritize and schedule rendering work. means for manage the rendering work properly  we use react fiber 

Before Fiber, React used an architecture called Stack Reconciler. during that case reconciliation happen in single go and this may slow down the browsing process . therefore react fiber intorduce fiber node means reconciliation divide into multiple fiber node and react can interrupt easily and manage reconciliation easily .