import Button from '@mui/material/Button';





export default function Uimaterial(){

    let handleClick =() => {
        console.log("button clicked");
    }
    return(
        <>
        <h3> Material Ui </h3>
        <Button variant="outlined" onClick={handleClick}>Outlined Button</Button>
        <Button variant="contained" onClick={handleClick}>Contained Button</Button>
        <Button variant="outlined" color="error">
  Error
</Button>
        </>
    )

}