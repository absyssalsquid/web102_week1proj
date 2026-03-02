const Card = (props) => {return (
        <div className="Card">
            <img src={props.image}/>
            <div className="text">
                <h3 className="title">{props.title}</h3>
                <p>{props.desc}</p>
                <p className="small">{props.date}</p>
                <p className="small">{props.location}</p>
            </div>
            <a href={props.url}>
                <div className="register">
                Register / Learn more
                </div>
            </a>
        </div>
    )
}

export default Card;