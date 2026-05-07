//1
const filterEvenNumbers=(numbs: number[]):number[]=>{
   
    const myarray: number[] = []; 
   for(let i=0;i<numbs.length;i++){
    if(numbs[i]%2==0){

        myarray.push(numbs[i]);

    }

    
   }

   return myarray;
}




const reverseString=(str:string):string=>{

 let newstr="";

 for(let i=str.length-1;i>=0;i--){
    newstr = newstr+str[i];
 }

 return newstr;
}




type StringOrNumber = string | number;

const checkType=(value: StringOrNumber):string=>{

    if(typeof value==='string'){
        return "String";
    } else{
         return "Number";
    }

}




const getProperty=<T,K extends keyof T>(userobj:T,key:K):T[K]=>{
    return userobj[key];
}




interface Book{
    title: string;
    author:string;
    publishedYear: number;

}

const myBook:Book={
    title: "TypeScript Guide",
    author: "Jane Doe",
    publishedYear: 2024,
};

type Newbook = {
  title:string;
  author:string;
  publishedYear: number;
  isRead:boolean;
};

function toggleReadStatus(bookobj:Book):Newbook{
   const newbookobj:Newbook={
    ...bookobj,
    isRead: true,
   }

   return newbookobj;

}




class Person{
    name:string;
    age:number;

    constructor(name: string, age: number){
        this.name = name;
        this.age = age;
    }
}

class Student extends Person{
    grade: string;

    constructor(name:string,age:number,grade:string){
        super(name,age);
        this.grade= grade;
    }

    getDetails(){
        return `Name: ${this.name}, Age: ${this.age}, Grade:${this.grade}`;
    }
}




function getIntersection(arr:number[],arr2:number[]): number[]{
    const myArray = [];
    for(let i=0;i<arr.length;i++){
         for(let j=0;j<arr.length;j++){
            if(arr[i]==arr2[j]){
                myArray.push(arr[i]);
            }
         }
    }

    const uniqueintersection =[...new Set(myArray)]

    return uniqueintersection;
}