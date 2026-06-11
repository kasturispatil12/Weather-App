let getmoney = ()=>
{
    let numberbox = document.getElementById("usAmount");
    let n1 = numberbox.value ;
    try{
        n1 = Number(n1);
        if(!Number.isInteger(n1))
        {
            console.log("if")
            throw new Error("Not a number");
        }
        if(n1<=0)
        {
            alert("Invalid Number");
            return;
        }
    }
    catch(err)
    {console.log}
}