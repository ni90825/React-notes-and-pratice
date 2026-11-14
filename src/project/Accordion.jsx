import {React,useState,useEffect} from 'react'

const AccordionItem = ({data,callbackfun})=>{
    return (
        <>
            <div style={{}} onClick={()=>{
                callbackfun((prev)=> prev.map((items)=>{
                    if(items.id===data.id){
                        return ({...items,open:!items.open})
                    }
                    if (items.open) {
                        return ({ ...items, open: false });
                    }

                    return items
                    
                }))
            }}>
                <h4 style={{marginTop:"0px",marginBottom:"0px",textAlign:"start",border:"0.5px solid white"}}>{data.title}</h4>
                <p style={{textAlign:"start",marginBottom:"10px",position:"relative",border:"0.5px solid white",borderTop:"0px",top:data.open ? "0px":"-10px",transition:"top 0.1s linear,visibility 0.1s linear",visibility:data.open ? "visible":"hidden"}}>{data.content}</p>

            </div>
        </>
    )
}

const Accordion = () => {
    const [accordionData,setAccordionData] = useState([
  {
    id: 1,
    title: "What is React?",
    content:
      "React is a JavaScript library used to build interactive user interfaces."
  },
  {
    id: 2,
    title: "What are React Hooks?",
    content:
      "React Hooks are functions that allow functional components to use state and other React features."
  },
  {
    id: 3,
    title: "What is JSX?",
    content:
      "JSX is a syntax extension that allows us to write HTML-like code inside JavaScript."
  },
  {
    id: 4,
    title: "What is Virtual DOM?",
    content:
      "Virtual DOM is a lightweight representation of the actual DOM that React uses to efficiently update the UI."
  },
  {
    id: 5,
    title: "What is Props in React?",
    content:
      "Props are read-only inputs passed from a parent component to its child component."
  }
]);

  return (
    <div>
      <h1>FAQ</h1>
      <div style={{display:"flex", flexDirection:"column", gap:"15px"}}>
      {
        accordionData.map((items)=> <AccordionItem data={items} key={items.id} callbackfun={setAccordionData}/>)
      }
    </div>
    </div>
  )
}

export default Accordion
