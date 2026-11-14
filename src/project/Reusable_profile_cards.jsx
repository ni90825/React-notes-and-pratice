// Create reusable profile cards using props

import React from 'react'

const ReusableProfCard = ({name,age})=>{
    return (
        <div style={{ border: "1px solid black",backgroundColor:"white", padding:"10px" }}>
            <p>{name}</p>
            <p>{age}</p>
        </div>
    )
}

const Reusable_profile_cards = () => {
  return (
    <div style={{display:"flex" , flexDirection:"row" , gap:"10px",marginTop:"10px"}}>
        <ReusableProfCard name="NITESH" age={23} />
        <ReusableProfCard name="BOVI" age={34} />
        <ReusableProfCard name="JHSHHHD" age={35} />
    </div>
  )
}

export default Reusable_profile_cards
