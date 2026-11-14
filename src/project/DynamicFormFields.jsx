import {React,useState} from 'react'


const FormMarkupRender=({formelement,setFormSchema,formSchema})=>{

    const input_handler=(event)=>{
        const updatval=formSchema.map((items)=>{
            if(formelement.uni_id === items.uni_id){
                return {...items,value:event.target.value}
            }

            return items;
        })

        setFormSchema(updatval)
    }

    if(formelement.type==="number" || formelement.type==="text"){
        return (
            <>
                <label htmlFor={formelement.uni_id}>{formelement.input_text}: </label>
                <input id={formelement.uni_id} type={formelement.type} value={formelement.value} onChange={input_handler}/>
                <br/>
            </>
        )
    }

    else if(formelement.type==="radio"){
        return (
            <>
                <label>{formelement.input_text}: </label>
                {
                    formelement.avl_data.map((items)=>{
                        return (
                            <>
                                <input id={items} type={formelement.type} value={items} onChange={input_handler} class={formelement.uni_id}/>
                                <label htmlFor={items}>{items}</label>
                            </>
                        )
                    })
                }
                <br/>
            </>
        )
    }

    else if(formelement.type==="checkbox"){
        return (
            <>
                <label>{formelement.input_text}: </label>
                {
                    formelement.avl_data.map((items)=>{
                        return (
                            <>
                                <input id={items} type={formelement.type} check={(formelement.value.includes(items)).toString()} name={formelement.uni_id} onChange={(event)=>{
                                    if(event.target.checked){
                                        formeleent.value=[...formelement.value,items]
                                    }
                                    else{
                                        formelement.value = formelement.value.filter(item => item !== items)
                                    }
                                }}/>
                                <label htmlFor={items}>{items}</label>
                            </>
                        )
                    })
                }
                <br/>
            </>
        )
    }
    else if(formelement.type==="dropdown"){
        return (
            <>
                {/* <label >{formelement.input_text}: </label>
                <select value={formelement.value[0]} onChange={(event)=>{
                    formelement.value=[event.target.value];
                }}>
                {
                    formelement.avl_data.map((items)=>{
                        return (
                            <>
                            <option>{items}</option>
                            </>
                        )
                    })
                }
                </select>
                <br/> */}

                <label >{formelement.input_text}: </label>
                <select value={formelement.value} multiple onChange={(event)=>{
                    let val =null;
                    Array.from(event.target).forEach((items)=> {
                        if(items.selected){
                            val=items.value;
                        }
                    })

                    let updated_array=formelement.value;
                    updated_array = updated_array.includes(val) ? updated_array.filter((items)=> items !== val) : [val,...updated_array]
                    setFormSchema(formSchema.map((items)=>{
                        if(items.uni_id==formelement.uni_id){
                            return {...items,value:[...updated_array]}
                        }
                        return items;
                    }))
                }}>
                {
                    formelement.avl_data.map((items)=>{
                        return (
                            <>
                                <option value={items.toString()}>{items}</option>
                            </>
                        )
                    })
                }
                </select>
                <br/>
            </>
        )
    }
}

const DynamicFormFields = () => {

    const allowed_input=["text","number","radio","checkbox","dropdown"];
    const [formSchema,setFormSchema]=useState([]);

    const label_uniID=()=>{
        const input_text=prompt("Enter the labelname?");
        const uni_id=input_text + Math.floor(Math.random() * 10);
        return {input_text,uni_id,"value":[]};
    }

    const multi_valuefun=()=>{
        const multi_value=prompt("Enter multiple value in comma format");
        return multi_value.split(",");
    }

    const handler_function=(type)=>{
        let avl_data=null;

        if(type==="radio" || type==="checkbox" || type==="dropdown"){
            avl_data=multi_valuefun();
        }

        const data=label_uniID();
        setFormSchema((prev)=>([...prev,{type:type,...(avl_data!==null && {avl_data}),...data}])); 
        // React runs 2 times updater function of state to check whether updater function is pure or not . that's why 2 times label_uniID calls (setFormSchema((prev)=> {return ({...prev,...label_uniID()})}))
    }


  return (
    <div>
      <p>Allowed input types </p>

      {
        allowed_input.map((items)=><><button key={items} onClick={()=>{handler_function(items)}}>{items}</button><br/></>)
      }

      {
        formSchema.map((items)=> <> <FormMarkupRender key={items.uni_id} formelement={items} setFormSchema={setFormSchema}  formSchema={formSchema} /> </> )
      }
    </div>
  )
}

export default DynamicFormFields
