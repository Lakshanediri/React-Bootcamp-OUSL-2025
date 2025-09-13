function Card(props){
    return(
    <div className="card">
      <img src={props.img} alt="" />
      <h1>Hello {props.uni}</h1>
      <p>{props.para}</p>
    </div>
    )
}

export default Card;