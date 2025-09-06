import React, {useState} from 'react'

export default function TextForm(props) {
  const[text, setText] = useState("Enter text here");
  // setText("new-text");
  const handleUpClick =()=>{
    let newText= text.toUpperCase();
    setText(newText);
  }
    const handleOnChange =(evt)=>{
    console.log("onChange");
    setText(evt.target.value);
  }
  return (
    <div>
      <h1>{props.heading}</h1>
      <div className="mb-3">
      <textarea className="form-control" onChange={handleOnChange} value={text} id="mybox" rows="8"></textarea>
      </div>
      <button className="btn btn-primary" onClick={handleUpClick }>Convet to UpperCase</button>
    </div>
  )
}
