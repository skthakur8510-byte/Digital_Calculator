function pick(val)
{
    document.getElementById("inputBox").value+=val;

}

function del()
{
   document.getElementById("inputBox").value=document.getElementById("inputBox").value.slice(0,-1);

}

function clr()
{
    document.getElementById("inputBox").value="";
}

function solve()
{
    var x=document.getElementById("inputBox").value;
    var y=eval(x);
    document.getElementById("inputBox").value=y;

}