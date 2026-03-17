function handleFormSubmit(event){
    event.preventDefault();
    alert("Form Submitted");
}


export default function Form(){
    return(
        <>
        <form onSubmit = {handleFormSubmit}>
            <input placeholder="write Something" />
            <button>Submit</button>
        </form>
        </>
    );
}