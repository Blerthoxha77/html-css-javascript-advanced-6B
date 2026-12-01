function blerti()
{
    console.log("hello world");
}
blerti()
blerti()
blerti()
blerti()
blerti()

function blerti2(name){
    console.log(name+"pershendetje");
}

blerti2("ardit")
blerti2("alban")
blerti2("arti")
blerti2("mali")

function mbledhidyNumra(numri1,numri2){
    return numri1+numri2;
}

function zbritidyNumra(numri1,numri2){
    return numri1-numri2;
}

console.log(mbledhidyNumra(5,10));
console.log(zbritidyNumra(10,5));

function toSeconds(minutes){
    return minutes * 60;
}

console.log(toSeconds(5));

var kerri ={
    car:"bmw",
    color:"red",
    year:2020,

}

console.log(kerri)

console.log(kerri.car)
console.log(kerri.color)
console.log(kerri.year)

var computer = new Object (
    computer.name="lenovo",
    computer.cpu="i7",
    computer.ram="16gb",
)

console.log(computer)
console.log(computer.name)