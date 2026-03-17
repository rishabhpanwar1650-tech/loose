import {useState} from 'react';

export default function Like(){
    let [isliked , setisliked] = useState(false);

    let toogleLike = () => {
        setisliked(!isliked);
    
    };
    return(
        <>
        <h1>State in action </h1>
        <h5 onClick={toogleLike}>
            {isliked ? <i className="fa-solid fa-face-smile"></i> : <i className="fa-regular fa-face-smile"></i>
            
            }</h5>
        </>
    );
}