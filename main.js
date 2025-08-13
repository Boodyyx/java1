// 1)
// var num = Number(window.prompt("Enter number"));
// window.alert(num);

// 2 
// var num = window.prompt("Enter number");
// num = Number(num);
// if(num%3==0&&num%4==0){
//     window.alert("Yes");
// }
// else{
//     window.alert("No");
// }

// 3 
// var num1 = Number(window.prompt("Enter number"));
// var num2 = Number(window.prompt("Enter number"));
// if(num2>num1){
//     window.alert(num2)
// }
// else{
//     window.alert(num1)
// }

// 4 
// var num = Number(window.prompt("Enter number"));
// if(num>=0){
//     window.alert("posative")
// }
// else{
//     window.alert("Negative")
// }

// 5 
// var num1 = Number(window.prompt("Enter number"));
// var num2 = Number(window.prompt("Enter number"));
// var num3 = Number(window.prompt("Enter number"));
// if(num1>num2&&num1>num3){
//     window.alert("Max number is "+num1)
// }
// else if (num2>num1&&num2>num3){
//     window.alert("Max number is "+num2)
// }
// else if(num3>num1&&num3>num2){
//     window.alert("Max number is "+num3)
// }
// if(num1<num2&&num1<num3){
//     window.alert("min number is "+num1)
// }
// else if (num2<num1&&num2<num3){
//     window.alert("min number is "+num2)
// }
// else if(num3<num1&&num3<num2){
//     window.alert("min number is "+num3)
// }

// 6 
//  var x= Number(window.prompt("please enter number"));
//  if(x%2==0){
//     console.log("the number is even");
//  }
//  else{
//      console.log("the number is odd");
//  }


// 8
// var x= window.prompt("please enter character");
// if(x=="a" || x=="e" || x=="i" || x=="o" ||x=="u" ||x=="A" || x=="E" || x=="I" || x=="O" ||x=="U"){
//       console.log("the character vowel");
// }
// else{
//     console.log("is Consonant");
// }


// 9 
// var x= Number(window.prompt("please enter number"));
// var i;
// for(i=1 ; i<=x ; i++){
//     console.log(i);
// }


// 10
// var x= Number(window.prompt("please enter number"));
// var i;
// for(i=1 ; i<=12 ; i++){
//     console.log(i*x);
// }


// 11
// var x= Number(window.prompt("please enter number"));
// var i;
// for(i=1 ; i<x ; i++){
//     if(i%2==0){
//         console.log(i)
//     }
// }

// 12
// var num = Number(window.prompt("please enter number"));
// var power = Number(window.prompt("please enter power"));
// var result=1;
// for(var i = 0 ; i < power;i++){
//     result*=num;
// }
// console.log(result)

// 12 part 2 
// var a= Number(window.prompt("Enter Marks of first subjects:"));
// var b= Number(window.prompt("Enter Marks of socend subjects:")); 
// var c= Number(window.prompt("Enter Marks of third subjects:"));
// var d= Number(window.prompt("Enter Marks of four subjects:"));
// var e= Number(window.prompt("Enter Marks of five subjects:"));
// var total= a+b+c+d+e;
// var average= total/5;
// console.log("total of subject ="+ total);
// console.log("average of subject ="+ average);

// 13
// var x= Number(window.prompt("please enter the month:"));
// if(x ==1||x==3||x==5||x==7||x==8||x==10||x==12){
//     console.log("31");
// }
// else if(x==2){
//     console.log("28");
// }
// else{
//     console.log("30");
// }


// 14
// var x = Number(window.prompt('enter your grade in physics'))
// var y = Number(window.prompt('enter your grade in chemistry'))
// var z = Number(window.prompt('enter your grade in biology'))
// var e = Number(window.prompt('enter your grade in mathematics'))
// var f = Number(window.prompt('enter your grade in computer'))

// var sum = x+y+z+e+f
// var percentage = (sum)/500*100

// if (percentage>=90) {
//     console.log('Grad A')
// } else if (percentage>=80) {
//     console.log('Grad B')
// } else if (percentage>=70) {
//     console.log('Grad C')
// } else if (percentage>=60) {
//     console.log('Grad D')
// } else if (percentage>=40) {
//     console.log('Grad E')
// }



// 15
// var x= Number(window.prompt("please enter the month:"));
// switch(x) {
//     case 1:
//        console.log("Days in Month: "+31) ;
//        break;
//     case 2:
//         console.log("Days in Month: "+28) ;
//        break;
//     case 3:
//         console.log("Days in Month: "+31) ;
//        break;
//     case 4:
//         console.log("Days in Month: "+30) ;
//        break;
//     case 5:
//         console.log("Days in Month: "+31) ;
//        break;
//     case 6:
//         console.log("Days in Month: "+30) ;
//        break;
//     case 7:
//         console.log("Days in Month: "+31) ;
//        break;
//     case 8:
//         console.log("Days in Month: "+31) ;
//        break;
//     case 9:
//         console.log("Days in Month: "+30) ;
//        break;
//     case 10:
//         console.log("Days in Month: "+31) ;
//        break;
//     case 11:
//         console.log("Days in Month: "+30) ;
//        break;
//     case 12:
//         console.log("Days in Month: "+31) ;
//        break;
// }


// 16
// var char = window.prompt("please enter character");
// switch(char){
//     case 'a':
//         console.log("an alphabet is vowel");
//         break;
//     case 'e':
//         console.log("an alphabet is vowel");
//         break;
    
//     case 'i':
//         console.log("an alphabet is vowel");
//         break;
//     case 'o':
//         console.log("an alphabet is vowel");
//         break;
//     case 'u':
//         console.log("an alphabet is vowel");
//         break;
//     default:
//         console.log("consonant")
// }


// 17
//  var x= Number(window.prompt("please enter first number"));
//  var y= Number(window.prompt("please enter second number"));
//  switch(x>y){
//     case true:
//         console.log(x);
//         break;
//     case false:
//         console.log(y);
//  }


// 18
// var x= Number(window.prompt("please enter number"));
//  switch(x%2==0){
//     case true:
//         console.log("even");
//         break;
//     case false:
//         console.log("odd");
//  }


// 19
// var x= Number(window.prompt("Enter a number"));
// switch(x>0){
//     case true:
//         console.log("posative");
//         break;
//     case false:
//         if(x<0){
//             console.log("negative");
//         }
//         else{
//             console.log("zero");
//         }
// }


// 20
// var x= Number(window.prompt("please enter first number"));
// var y= Number(window.prompt("please enter socend number"));
// var sign=window.prompt("please enter operator");
// switch(sign){
//     case '+':
//         console.log(x+y);
//         break;
//     case '-':
//         console.log(x-y);
//         break;
//     case '*':
//         console.log(x*y);
//         break;
//     case '/':
//         console.log(x/y);
//         break;
//     default:
//         console.log("Use one of these signs(+ - / *)");
// }

