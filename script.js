
function FilterArray()
{
    arr.forEach((item, i, arr) => {
        
        item = document.getElementById("number"+(i+1)).value;
    }
    );

     
    let newArr = arr.filter(item=> !(item%3));

    newArr.length ? console.log(newArr) : console.log("The array is not divisible by 3") ;
    
}

function AnalyzeCharArray()
{
    // Put the string into array
    let chars = [...document.getElementById("myChras").value];

    let newChars = chars.map(item=>
    {
        if (item>='A' && item<='Z')
        {
            return 'U';
        }
        else  if (item>='a' && item<='z')
        {
            return 'L';
        }
    }
    )

    console.log(newChars);    
}
 
function ReplaceArrayInEvenIndex()
{
   
    let arr = ['a', 'b', 'c', 'd', 'e', 'f'];

    let newArr = arr.map((item, i)=> 
    {
       return (!(i%2) ? i : item);
    })

    console.log(newArr);

}


function FilterAgeArray()
{
    let arr = [10, 7, 26, 5, 18, 5, 77, 26, 0, 120];

    debugger;

    let newArr = arr.filter(item=> item>18 ? item : 0);
    console.log(newArr);
    
}

function FilterNoIndex3()
{
    let arr = [2,4,1,2,7,2,8];

    let newArr = arr.filter((item, i)=>i==3 ? 0 : item);
    console.log(newArr);

}

let names = ['moshe', 'david', 'yossi'];

function addName(newName)
{
    debugger;
    names = [...names ,newName];
    
    console.log(names);
}

function CombineNameArrays()
{
    
    let first = document.getElementById("firstArray").value;
    let second = document.getElementById("secondArray").value;

    let firstArr = first.split(',').map(item=>item.trim());
    let secondArr = second.split(',').map(item=>item.trim());

    let combinedArray = [...firstArr, ...secondArr];

    console.log(combinedArray);
}

