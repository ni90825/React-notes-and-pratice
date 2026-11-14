on basis of pinned chat plan : react interview plan , prepare a notes for Props drilling for me as per my requirement , should not be less or should not be more .

why react and its architecture ? 

In js there are problem : 

1. during dom manipulation , we have to maintain the synchronization of state and ui 
2. react introduce component based architecture , it helps to import and export the thing properly means react encapsulate everything properly.

react follows declarative rendering (means on basis of state it change or render UI) but js not follow this . in js we have to tell what to do .

Architecture : 

whenever react receive state updation , it not proceed with direct updation instead it will queue the state update request and wait for react scheduler to tell when to render (this react scheduler check multiple things before render such as callstack is empty or not , is there any callback are there in queue ..), respective state get updated and component get rerender and respective value get calculated and new ui description created and compare with old ui description and respective dom changes

principle of react : 
1. Declarative approach 
2. component based architecture (helps to combine everyr depenedancy and separate the trhings properly)
3. Unidirectional data flow (parent to child only)

Whenever react application want to render , its look for root element so inside the html , react ask to create root element and inside that root element react created ui get render.

initial rendering 
when application get render , react dom look for root element , then react dom push the mentioned component for render in root to root element , then that mentioned component get render.

react dom vs react :

React is a UI library and it provide a solution to build a ui for the application and can be render in any platform (such as mobile or web..)

wheras react dom is specific for browser only and it main task is to connect react created application with dom. and after reconcilation whatever changes require to do in dom is handle by react dom only . 

why react dom is needed , why react cant able to handle ? because react is specifically create to support for multiple platform means we can use react to develop application which support multiple platform . thats why it create like that 

SPA vs MPA

MPA : whenever we change the route or request a new page , at every request or change , new html page is requested from server . this increase load everytime 

SPA : in this architecture , we does not request the page everytime , single html page get loads initially and whenever we made any change in route or request a new page js changes the page ,without actually requesting the new html from server . in single html only , js changes the content related to requested page

Factor                  SPA                                     MPA
---------------------------------------------------------------------------------------------------------
Full page reload        Usually no                              Usually yes
Initial loading         Can be heavier                          Can be lighter per page
Rendering               Often client-side                       Often server-side
Routing                 React Router, etc.                      Server routing
SEO                     Not so good as mpa because of mostly csr Often straightforward with server-rendered HTML


How does React implement SPA : using react router

 
react does not have feature to decide for which route or navigation path , which component should visible . but for this react router comes in picture.

React Router is a routing library that maps the current browser location to the appropriate React component and handles navigation without requiring a full-page reload i.e SPA

REACT ROUTER REQUIRE ROUTING INFORMATION , AND WHEREVER WE PUT THE ROUTING INFORMATION HERE WE CAN ABLE TO SEE ROUTING. (NOT SURE WE HAVE TO CHECK IT)


When a user clicks a Link component, React Router intercepts the default browser navigation and uses history.pushState() to update the browser URL without reloading the page. in this case popstate not get trigger React Router separately notifies its subscribers and updates its internal current location state. then matches the updated URL against the existing route information , identifies the corresponding component and provide to component to react for render it 

When a user clicks the browser's Back or Forward button, the browser itself changes the active history entry and fires a popstate event. React Router listens to this event, reads the updated browser location, updates its internal location state, matches the URL against the existing route configuration and allows React to render the corresponding component.

In both cases, the roting information remains unchanged; only the current location changes, resulting in the appropriate UI being rendered without a full-page reload.

popstate fires when the browser activates a different entry in the session history through traversal

history.replaceState() and history.pushState() is use to change the browser history or push in browser history.

React implements SPA architecture by mounting the application inside a single root DOM element. React Router handles client-side navigation by monitoring the browser's current URL and maintaining its own location state. Whenever navigation happens, React Router matches the updated URL against the existing route configuration and provides the corresponding component tree to React. React then updates the UI inside the existing root DOM container without requesting an entirely new HTML document. This allows users to navigate between different application pages while keeping the same document loaded.


JSX and JSX transformation : 

Initially, in vanilla JavaScript, we used DOM APIs to create and manipulate UI elements. As the application grew, managing UI creation and DOM operations became difficult.

React introduced React.createElement() to provide a declarative way of describing UI without manually manipulating DOM elements. However, when the UI structure became complex, nested React.createElement() calls became difficult to read and maintain.

BOTH VANILLA JS AND React.createElement() TO MAKE UI IT FOLLOW THE INSTURCTION WAY BUT AS THE APPLICATION INCREASE IT BECAME DIFFICULT .

Therefore, JSX was introduced as a JavaScript syntax extension that allows us to write HTML-like markup inside JavaScript. It makes UI structures easier to describe, understand and maintain, especially when working with complex components and dynamic data.

JSX allow us to write the html inside javascript .

both vanilla js and react.createelement approach helps to create ui but it make difficult for us to understand ui structure , how it will be look properly and it is difficult to manage for complex application . so there is jsx for us.


The process of converting JSX syntax into JavaScript is called JSX transformation. because browser not understand jsx at the end , browser not understand it so we use babel to convert jsx into javascript

JSX TRANSFORMATION : AS WE KNOW BROWSER DOES NOT KNOW JSX OR NOT UNDERSTAND JSX , FOR OUR CONVEINCE WE USE JSX . BUT AS WE KNOW BROWSER HAVE A ACCESS TO PAINT THE PAGE OR WEBPAGE ON BASIS OF CODE. SO DURING BUILD TIME REACT TRANSFORM THE CODE INTO BROWSER UNDERSTANDABLE WAY (I.E JS)  IT USE BABEL FOR THIS .

JSX TRANSFORMATION HAPPEN AT BUILD TIME AND CONVERT INTO RESPECTIVE BROWSER UNDERSTANDABLE CODE .

IN 2 WAYS JSX TRANSFORMATION HAPPEN : 

1. Classic JSX Runtime : HERE IT CONVERT THE JSX INTO REACT.CREATEELEMENT WITH IMPORT REACT 
2. Automatic JSX Runtime : HERE IT CONVERT THE JSX INTO JS() OR JSX() AND IMPORTING JSX NOT REACT . HERE INSTEAD OF IMPORTING REACT FULLY WE JUST IMPORT REQUIRED PART ONLY.


BOTH THE CONVERTION RESULT IS JS ONLY WHICH IS EASILY UNDERSTANDABLE BY BROWSER.

in general flow : 

DEVELOPMENT
    |
    v
JSX TRANSFORMATION
    |
    | (BUILD TIME)
    v
TRANSFORMED JAVASCRIPT
    |
    | (BUILD TIME)
    v
BROWSER LOADS THE APPLICATION
    |
    | (RUNTIME)
    v
REACT APPLICATION STARTS
    |
    v
ROOT RENDERS APP COMPONENT
    |
    v
REACT EXECUTES COMPONENT
    |
    v
REACT RECONCILIATION
    |
    | Determines what UI needs to be rendered
    v
REACT DOM
    |
    | Performs actual browser DOM operations
    v
BROWSER DOM
    |
    v
BROWSER RENDERING
    |
    v
UI APPEARS ON SCREEN  


functional component

functional component is a JavaScript function that returns a React element (usually written using JSX), which describes how the UI should look like .

functional component or component are always written in capitalize format (Header)

React components follow PascalCase because JSX uses capitalization to distinguish custom components from native HTML elements. Uppercase identifiers are treated as JavaScript references to component types, whereas lowercase tags are interpreted as html elements

functional component solve problems: 
1.Functional component provide better reusability approach compare to js 
2. Help us to manage the complex ui in easy way 
3. functional component help to create child parent relation in easy way compare to js 

at eend , functional component also a a js function only.

this functional component should return react renderable element such as (HTML element,jsx , react element , null , array of elements , simple value/string )

functional component should be pure function (means it provide same output whenever we give same input , it does not impact the external variable or entity and side effects (Side effects are operations that modify something outside the function's entity value or interact with external systems, such as API requests, timers, DOM manipulation, event subscriptions and modifying external variables). 
                      
<Header/> and Header() both are valid for functional component call , but if you want react to perform proper operations for component (such as reconcillation ...) we have to use    <Header/> instead of      Header()      

Header() : direct invocation as a function
<Header/> : this helps to execute the function in component way and also handle everything which is required to component such as reconcilation ...

Rendering of any component always does in main thread of js engine.

Props and state

React is strictly follow unidirectional flow of code , so react avoid to update the props data . via child component we should not update the parents props . but we can do it , because js allow but react give us warning . 

Lifting State Up : if multiple child component use same data so instead of create the data inside multiple child component we can create data in parent. this approach is called Lifting State Up . via props we can pass to respective child component and it also maintain synchronization between component . if we share same data on child component it will difficult to maintain the synchronization .

State is component-managed data that represents information that can change over time and influences what the component renders.
       
State updates are asynchronous in nature in the practical sense like a timer , fetch ...

# functional state update 

As we know state is update via setter function of state . 

that setter function accept the direct value , function invocation call with parameter ....

setter(5) , setter (count + 1) , setter(callfun(5)) ... all this example setter get the value directly .

setter (prev => prev + 1) .. here we are passing the function defination which not get execute immediately , react get the state updation with this function defination (prev => prev + 1) .  now state updation is queue with function defination . 

react engine created in such a way that if there is function defination for state updation , pass the current state value to function , execute it and update the value of state . 

Note: Before updating the value of state , react engine checks the previous value of updated state with new value by using object.is() , if object.is() return true then it same else not same .

for object case , comparision is happen on basis of reference address.

# Component composition

Component composition is the way where we combine multiple small component to became a large component or create large user interface . 

function can accept the jsx code as a parameter i.e it can accept the jsx code as a children . 

function Card({ children }) {
  return (
    <div className="card">
      {children}
    </div>
  );
}

function App() {
  return (
    <Card>
      <h2>Product Name</h2>
      <p>Product Description</p>
      <button>Buy Now</button>
    </Card>
  );
}

react provide a special prop name (children) where you can get the child jsx code . 
child jsx code : 
	<h2>Product Name</h2>
      <p>Product Description</p>
      <button>Buy Now</button>


this behaviour solve the reusability means consider a case where multiple components are there with same outer structure but different internal structure . but everytime for outer structure we have to create the same thing if children props is not there . this problem is solve by children prop

The children prop makes components flexible by allowing the parent to decide what content should be rendered inside the child component.

component inheritance : This is use when we are creating the class based component . we are using inheritance for creating the component or reusing the component . component inheritance create the tightly coupled structure means one change in any component can impact other . Poor Separation of Concerns

# conditional rendering : in conditional rendering on basis of condition , we render the ui 

note: react render every type of value but when there is boolean value it ignore. 

boolean value , null , undefined : not get render

note: When a component is removed through conditional rendering and later mounted again, its local state is initialized again.

conditional rendering remove the element completely , but if we want to hide but not remove we can use css .

conditional rendering example : 

import { useState, useEffect } from "react";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>Error: {error}</h2>;
  }

  if (users.length === 0) {
    return <h2>No users found</h2>;
  }

  return (
    <div>
      <h2>User List</h2>

      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}

export default Users;

# Lists and keys

Lists are use to render the multiple elements dynamically from an array using map function.

if we render array directly in jsx , it will render as react element means [1,2,3,4,5] then it render as 1 2 3 4 5 . NUMBER IS RENDERABLE VALUE SO REACT CAN EASILY RENDER VALUE DIRECTLY .

whenever we render list , Each child in a list should have a unique "key" prop. 


Why Does React Need Keys ?

for rendering the list we use map(). and every rendered element , is almost same . to idenfity them differently we use keys. with the help of keys we can easily identify them to perform any operation . 

even during reconcilation as well with the help of key it perform proper comparision and give proper result 

such as : 

| Position | Previous | New    | React's comparison              |
+----------+----------+--------+---------------------------------+
| 0        | BANANA   | APPLE  | Same element type, update text  |
| 1        | APPLE    | ORANGE | Same element type, update text  |
| 2        | ORANGE   | Removed| Remove element 

Without keys, React calculates differences based on position rather than logical item identity. This can lead to incorrect component-state association and inefficient UI updates when list items are inserted, deleted or reordered

here you can see without keys , react calculate the difference on basis of position , therefore it make wrong description that orange element is removed and some text change which is wrong . in simple ui architecture it will not make impact but if there is ui structure which is complex in that case it make error

IF WE RENDER THE LIST IN FORM OF COMPONENT , IF IT CALCULATE WRONG UI DESCRIPTION , IT WILL UNMOUNT WRONG ITEM THIS BRING PROBLEM WITH STATE IS PRESERVE FOR ACTUAL REMOVED COMPONENT .


# Event handling

so always render list with proper keys 

+--------------+----------+---------------+
| Previous key | New key  | Result        |
+--------------+----------+---------------+
| 1            | Missing  | Remove BANANA |
| 2            | 2        | Reuse APPLE   |
| 3            | 3        | Reuse ORANGE  |
+--------------+----------+---------------+

here with key it can able to make proper description .

WHY WE NOT USE INDEX AS KEYS ? BECAUSE OF FAULT UI DESCRIPTION CALCULATION DURING RECONCILATION . 

Can We Use the Same Key for Different Lists?
Yes.
Keys only need to be unique among siblings, not globally across the entire application.


Can We Access the Key Inside a Component Through Props?
No. key is a special React attribute and is not passed as a normal prop.

Keys are special attributes that help React identify elements uniquely among siblings during reconciliation.

KEY SHOULD BE STABLE , UNIQUE AND PREDICTABLE 


1. What happens when a key changes?

If a component's key changes, React treats it as a different component, unmounts the previous one and mounts a new one. Its local state resets.

2. Can duplicate keys cause problems?

Yes. Keys must be unique among siblings. Duplicate keys make matching ambiguous and can lead to unexpected rendering behaviour.

3. Does key prevent re-rendering?

No. Keys help React with reconciliation and identity matching. They do not prevent re-renders. React.memo is used for avoiding certain unnecessary component re-renders.

4. Is index as key always wrong?

No. It can be acceptable when the list is static and never reordered, inserted into or deleted from.

# Event Handling

An event handler is a function that executes when a particular event occurs.

React provides event handler props such as:
- onClick
- onChange
- onSubmit
- onMouseEnter
- onMouseLeave
- onKeyDown
- onFocus
- onBlur

React uses camelCase to define events wheras html use pascalcase to define events.

events accepts the function that's why always give function defination 

incorrect :

<button onClick={handleClick()}>
  Click
</button>


Note : The first parameter of an event handler function is generally the event object (React's SyntheticEvent).

React automatically passes this event object when the event occurs.

function App() {
  function handleDelete(id, event) {
    event.stopPropagation();

    console.log("Deleting:", id);
  }

  return (
    <button
      onClick={(event) => handleDelete(101, event)}
    >
      Delete
    </button>
  );
}


passing the custom arguments in event handler : we can pass custom arguments to event handler . but in such case we use wrapper arpund it 

+-----------------------------+-------------------------------------------------------------+
| Property                    | Explanation                                                 |
+-----------------------------+-------------------------------------------------------------+
| event.target                | Element where the event originally occurred                 |
| event.currentTarget         | Element whose handler is currently executing                |
| event.type                  | Type of event, such as click or change                      |
| event.preventDefault()      | Prevents the browser's default action                       |
| event.stopPropagation()     | Stops further event propagation                             |
| event.bubbles               | Indicates whether the event bubbles                         |
| event.defaultPrevented      | Indicates whether default behavior was prevented            |
| event.nativeEvent           | Underlying native browser event                             |
+-----------------------------+-------------------------------------------------------------+


event.bubbles is a boolean property (true or false) that tells you whether that specific event will bubble up through the DOM tree from the target element to its ancestors.

event.bubbles tells you whether the event type supports bubbling by default. It does not tell you whether the event actually propagated in a particular execution.

if event type is bubbling type and we use stoppropagation then also event.bubbles returns true . this event.bubbles actually telling the bubbling behaviour of the event.

Events That DO NOT Bubble (event.bubbles === false)

Some specific events are designed by the browser to stay strictly on the target element where they originate and never bubble. Examples include:

Focus events: focus and blur (Note: In React, onFocus and onBlur under the hood are mapped or handled carefully, but native focus/blur events do not bubble).

Media events: load, unload, error, abort, play, pause on elements like <img>, <audio>, <video>, or <script>.

UI/Scroll events: scroll or resize on certain elements.

# Synthetic Events in React

Synthetic Event is a cross-browser wrapper provided by React around the browser's native DOM event.

this help us to maintain the consistency event object for different different browser . 

every browser whenever event occurs it provide browser specific event object .this results to write the code for different different browser (this will happen rarely)

so because of this react introduce Synthetic Events. 

Problem solved: Developers don't need to write separate event-handling logic for different browsers.

onChange behaviour on react vs native js or html:

In plain HTML and native JavaScript, the change event generally fires when a value is committed, often when an input loses focus.

React's onChange for text inputs behaves more like the browser's input event: it will respond on where keyword input is pressed. not like after lossing focus on input . means on every input , event handler execute for onChange 

# Event Propagation

Event propagation means how an event travels through the DOM when an event occurs.

There are three event propagation phases:
1. Capturing phase. (Event travels from outer ancestor towards the target.)
2. Target phase. (Event reaches the element where it originated.)
3. Bubbling phase. (Event travels back towards the ancestors.)

for every phase , there is respective props are there 

means for capturing phase : we have onClickCapture means in React, we can attach capturing handlers using the Capture suffix.

for bubbling phase we have just onclick(normal one)


after using event.stopPropagation(); it not propage tio parent 


# Controlled and uncontrolled components

Controlled and uncontrolled components are distinguish on basis of how input value of form element manage and store .

Controlled component : In this approach , react state is use to manage and store the form element (React state stores the current input value, and React controls what value is displayed in the input.)

uncontrolled component : In this approach , with the help of dom directly we access the input value of form . We directly access the input value instead of storing and managing it in React state.

In controlled component , what input value should be show is manage by react state.

in controlled component , we use state for manage and store so there is not require dom manipulation for some operation .
but in uncontrolled component we may require dom manipulation as we are not store the value directly and we not cause rerender

value and defaultvalue should not be use together . because it brings conflict

Why is a file input generally uncontrolled? because js does not allows programatically set the value for the file input thats why file input generally uncontrolled

note : React expects an input to remain consistently controlled or uncontrolled throughout its lifetime. means in lifetime it should be controlled lifetime or uncontrolled lifetime.

# Lifting state up

# props drilling

PROBLEMS :

1.Unnecessary prop passing
2.Difficult to maintain
3.Tight coupling between components

How Can We Avoid Props Drilling?

1.Context API
2.Component Composition : HERE WE CREATE THE JSX IN SAME PARENT FILE AND PASS AS A CHILDREN TO ANOTHER FUNCTIONAL COMPONENT . HERE AS WE CREATE THE JSX IN SAME FILE WE CAN DIRECTLY ACCESS THE STATE WHICH WE WANT TO PASS IN TARGET CHILD COMPONENT . BUT THIS APPROACH IS ONLY USEFUL WHEN THERE IS NOT MUCH NESTED COMPONENTS ARE THERE


Common Mistakes to Avoid
1. Thinking props drilling is always bad.
2. Thinking Context API replaces props completely.
3. Thinking Context API prevents all unnecessary re-renders.
4. Confusing props drilling with lifting state up.
5. Using Context API for every parent-child communication. : BECAUSE IT MAY SHARE THE UNWANTED DATA TO THOSE COMPONENT TO WHICH IT NOT REQUIRED AND ALSO IN PROPS WE CAN EASILY TRACK THE DATA FROM WHERE IT COMES WHERAS IN CONTEXT IT IS DIFFCULT TO TRACK THE DATA FROM WHERE IT COMES MOSTLY FOR COMPLEX UI .
6. Thinking component composition means props are no longer used.


CONTEXT API BRING UNNECESSARY RERENDERING HOW? 

In React, when a parent component re-renders, its child components can also re-render by default.

However, we can use React.memo to prevent unnecessary child re-renders when the child's props have not changed.

const Child = React.memo(function Child() {
  console.log("Child rendered");
  return <h2>Hello</h2>;
});

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      <Child />
    </>
  );
}

Explanation:
1. When we click the button, the state in Parent changes.
2. Because of the state update, Parent re-renders.
3. Normally, its child components can also re-render.
4. But here, Child is wrapped with React.memo.
5. Since Child receives no props and its props haven't changed, React can skip its re-render.
Important: React.memo helps prevent re-renders caused by parent re-renders when props data remain unchanged.

# context api rerendering :

When a component consumes Context using useContext(), it subscribes to that Context value.

When the Context value changes it rerender every child component which uses context even those value not get change which uses by child component . it is not prevented by react.memo

# One-Way Data Flow

In react from only one direction we can pass the data i.e parent to child 

undirectional

note : The child does not able to directly modify the parent's state. It invokes a callback provided by the parent, and the parent updates its own state.

Props are read-only as per react and react tell us to avoid it , but we can updatre the props there is no limit as js does not have any limit

for react router when need to BrowserRouter, Routes, Route and link

BrowserRouter : help us to get the details of browser routing and give access of browser routing to react-router
routes : help to check the url path or current state path against the routing information . 
route: help to register the component for routing with path 
link : react-router help to change the page .

state batching (short)

before actual rerendering the component , if we receive the state update request then we will batch all the state and calculate new state on basis of this then rerender


React runs 2 times updater function of state to check whether updater function is pure or not .