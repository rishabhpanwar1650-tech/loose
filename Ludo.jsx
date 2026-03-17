import {useState} from 'react';

export default function Ludo(){
    let [moves , setMoves] = useState({blue : 0 , red : 0, green : 0 , yellow : 0});

    let updateBlue = () => {
        //1.
        setMoves((preVal) => {
           
            return {...preVal , blue : preVal.blue + 1};
        })
        //ya 
        // 2. setMoves({...moves , blue : moves.blue + 1});
        // ya
        //3.
        // moves.blue +=1;
        // setMoves({...moves})
    }


// bhai is upar vale function me bht ch*d bhangada hua hai 
//line by line samajte hai
// let [moves , setMoves] = useState({blue : 0 , red : 0, green : 0 , yellow : 0});
// is line me humne ek state variable banaya hai jiska naam moves hai
// aur usko update krne ke liye ek function banaya hai jiska naam setMoves hai
// aur humne is state variable ki initial value ek object di hai jisme 4 properties hai
// blue , red , green , yellow aur unki initial value 0 hai
// ab humne ek function banaya hai jiska naam updateBlue hai
// jo moves object me blue property ki value ko 1 se increase krta hai
// is function me humne setMoves function ko call kiya hai
//ab isme jo setMoves function humne use kiya hai usme hum call back use kr rhe hai jaise btaya tha abhi
// jo preVal hai vo moves ki preVal ki bat ho rhi hai
// return {...preVal , blue : preVal.blue + 1};
 //            |
             // ... ka mtlb hai spread operator
             // is operator se hum preVal object ke sare properties ko naya object me copy kr dete hai
             // aur phir hum blue property ki value ko preVal.blue + 1 kr dete hai
             // mtlb blue property ki value ko 1 se increase kr dete hai
// ab hum spread q kr rhe hai ? 
// iska reason hai agr hum spread na kre mtlb ek nayi copy of objrct jiske paps ek naya address hai 
// tho hum chaye moves.blue ki value change bhi kr de tb bhi react ko pata nhi 
// chalega ke state me change hua hai

// tho fir agr state me change nhi hua tho vo re-render bhi nhi krega jo ki dikkat hai 
// tho isliye hum spread operator ka use krke ek naya object banate hai

//2. isme bs humne call back ka use nhi kiya hai

// 3. isme humne direct moves object ki blue property ki value ko increase kr diya hai
// aur phir humne setMoves function ko call kiya hai jisme humne moves object ko spread krke pass kiya hai
// isse bhi ek naya object banega jisme blue property ki value increase ho chuki hogi
// aur react ko pata chal jayega ke state me change hua hai


    let updateRed = () => {
        
        setMoves((preVal) => {
           
            return {...preVal , red : preVal.red + 1};
        })
        
    }

    let updateYellow = () => {
        
        setMoves((preVal) => {
           
            return {...preVal , yellow : preVal.yellow + 1};
        })
        
    }

    let updateGreen = () => {
        
        setMoves((preVal) => {
           
            return {...preVal , green : preVal.green + 1};
        })
        
    }

    return(
        <>
        <p>Yellow moves = {moves.yellow}</p>
        <button style ={ {backgroundColor : "yellow" , color : "black"} } onClick = {updateYellow} >+1</button>
        <p>Red moves = {moves.red}</p>
        <button style ={ {backgroundColor : "red"} } onClick = {updateRed} >+1</button>
        <p>Blue moves = {moves.blue}</p>
        <button style ={ {backgroundColor : "blue"} } onClick = {updateBlue} >+1</button>
        <p>Green moves = {moves.green}</p>
        <button style ={ {backgroundColor : "green"} } onClick = {updateGreen} >+1</button>
        </>
    );

}