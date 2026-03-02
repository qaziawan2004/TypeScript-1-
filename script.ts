//string
// let name :string = "Mudassir";
// console.log(name);

//number
// let num1 :number = 123;
// console.log(num1);

//boolean
// let isUser :boolean = true;

// Array in typescript
// let arr1 :string[] = [];


// arr1.push("Mudassir");
// arr1.push("SMIT")
// console.log(arr1);



// let arr1 :number[] = [];


// arr1.push(1232);
// arr1.push(13213)
// console.log(arr1);




//Union & Any Types
// let arr2 :(string | number | boolean)[] = [];


// arr2.push("SMIT");
// arr2.push(123);
// arr2.push(false)
// console.log(arr2);

// let arr2 :(any)[] = [];
// let marks : Array <number | string > = [10,20,30];
// console.log(marks);


// function
// function test(a:string , b:string) :void {
//     console.log(a,b);

// }

// test("Mudassir","Smit");

// function test(a:string , b:string)  {
//     console.log(a,b);

// }

// test("Mudassir","Smit");



// function test(a:number , b:number)  {
//     console.log(a + b);
//     return a + b;
// }

// test(12,10);


// function test2(a? :string, b? :string, c? :number) {
//     console.log(a, b, c);
    
// }

// test2()

// function test2(a :string, b? :string) {
//     console.log(a, b );
    
// }

// test2("Mudassir");


// Object & type Alias

// type UserObj = {
//     name: string;
//     email:string;
//     password: string;
//     isLoggedin? : boolean;
// }

// let user :UserObj = {
//     name: "SMIT",
//     email :"SMIT@gmail.com",
//     password : "12345",
//     isLoggedin: false
// }


// let user2 :UserObj = {
//     name: "JDC",
//     email :"JDC@gmail.com",
//     password : "544435",
// }

// console.log(user,user2);


type UserObj = {
    name: string;
    email:string;
    password: string;
    isLoggedin? : boolean;
}

// type UserObj = {

// }

let students : { name:string ; age:number } ={
    name :"Ali",
    age : 20
}