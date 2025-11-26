import React from "react";
import Details from "./Details.jsx";
import { Button } from "react-bootstrap"; 

const Card = (props) => {
    return (
        <div className="col">
            <div className="card" style={{ width: "18rem", margin: "20px auto" }}>
                <img src={props.imageSrc} className="card-img-top" alt={props.nom} />
                <div className="card-body">
                    <h5 className="card-title">{props.nom}</h5>
                   


                   

                   
                    <Details
                        id={props.id}
                        qualif={props.qualif}
                        age={props.age}
                        isActif={props.isActif}
                        
                    />
                </div>
            </div>
        </div>
    );
};

export default Card;


