import {useState} from "react";

export default function StateBasics(){


    let [count , setCount] = useState(0);


    function incCount(){
        setCount(count+1);
        // bhai ek khatarnak bat pta chli hai  
        // setCount(count+1);
        // setCount(count+1);
        // setCount(count+1);
        // ye 3 baar call krne pr bhi count sirf 1 hi increase hoga 
        // mtlb agr count ki value 0 hai tho 1 ho jayega 
        // 2 nhi hoga 
        // 3 nhi hoga 
        // iska reason hai ke react me state updates asynchronous hote hai 
        // mtlb jab hum setCount ko call krte hai tho react usko turant apply nhi krta 
        // wo ek batch me krta hai performance improve krne ke liye 
        // isliye agr hum multiple setCount calls krte hai ek hi 
        // function me tho wo last wale value ko hi consider krta hai    

        // ab is problem ka solution ye hai ke hum functional form of state update ka use kre
        // jisme hum setCount ko ek function pass krte hai jo previous state value ko as argument leta hai 
        // aur new state value return krta hai
        // ise callback form bhi kehte hai

        // setCount((currCount) => {
        //     return currCount+1;
        // })

        // setCount((currCount) => {
        //     return currCount+1;
        // })
        // setCount((currCount) => {
        //     return currCount+1;
        // })

        // ab har ek setCount call me currCount ki value updated hogi
        // mtlb pehle call me currCount 0 hoga 
        // dusre call me currCount 1 hoga 
        // teesre call me currCount 2 hoga 
        // aur final me count ki value 3 ho jayegi
        // q ke ab jb tk ek setCount call complete nhi hota 
        // tb tk next setCount execute nhi hoga







    };

    return(
        <>
        <h1>React State Basics </h1>
        <h3>Spank Count = {count}</h3>
        <button onClick = {incCount}>Spank Me BOSS!</button>
        </>
    )
}