/**
 * LearnLoop — C & C++ Programming Question Bank (100 Questions)
 */
(function (global) {
  "use strict";

  global.LEARNLOOP_C_CPP_QUESTIONS = [
    // Part 1: C Programming (1-50)
    // Basic Concepts
    {
      category: "C Programming",
      question: "What is C?",
      answer: "C is a general-purpose, procedural programming language.",
    },
    {
      category: "C Programming",
      question: "Who developed C language?",
      answer: "Dennis Ritchie.",
    },
    {
      category: "C Programming",
      question: "When was C developed?",
      answer: "1972.",
    },
    {
      category: "C Programming",
      question: "Where was C developed?",
      answer: "Bell Laboratories.",
    },
    {
      category: "C Programming",
      question: "What is the extension of a C file?",
      answer: ".c",
    },
    {
      category: "C Programming",
      question: "What is the main function in C?",
      answer: "main() is the starting point of a C program.",
    },
    {
      category: "C Programming",
      question: "What is a compiler?",
      answer: "A compiler converts source code into machine code.",
    },
    {
      category: "C Programming",
      question: "What is a variable?",
      answer: "A variable is a named memory location used to store data.",
    },
    {
      category: "C Programming",
      question: "What is a constant?",
      answer: "A constant is a value that cannot be changed during program execution.",
    },
    {
      category: "C Programming",
      question: "What are keywords in C?",
      answer: "Keywords are reserved words with predefined meanings.",
    },

    // Data Types and Operators
    {
      category: "C Programming",
      question: "What are the basic data types in C?",
      answer: "int, char, float, and double.",
    },
    {
      category: "C Programming",
      question: "What is int?",
      answer: "It is used to store integer values.",
    },
    {
      category: "C Programming",
      question: "What is char?",
      answer: "It is used to store a single character.",
    },
    {
      category: "C Programming",
      question: "What is float?",
      answer: "It is used to store decimal values.",
    },
    {
      category: "C Programming",
      question: "What is double?",
      answer: "It is used to store decimal values with higher precision than float.",
    },
    {
      category: "C Programming",
      question: "What is an operator?",
      answer: "An operator performs operations on values or variables.",
    },
    {
      category: "C Programming",
      question: "What is an arithmetic operator?",
      answer: "Operators like +, -, *, /, %.",
    },
    {
      category: "C Programming",
      question: "What is a relational operator?",
      answer: "Operators used to compare two values.",
    },
    {
      category: "C Programming",
      question: "What is a logical operator?",
      answer: "&&, ||, and !.",
    },
    {
      category: "C Programming",
      question: "What is the modulus operator?",
      answer: "% returns the remainder of division.",
    },

    // Control Statements
    {
      category: "C Programming",
      question: "What is an if statement?",
      answer: "It executes code when a condition is true.",
    },
    {
      category: "C Programming",
      question: "What is an if-else statement?",
      answer: "It selects between two blocks of code.",
    },
    {
      category: "C Programming",
      question: "What is a switch statement?",
      answer: "It selects one block from multiple cases.",
    },
    {
      category: "C Programming",
      question: "What is a loop?",
      answer: "A loop repeatedly executes a block of code.",
    },
    {
      category: "C Programming",
      question: "What are the types of loops in C?",
      answer: "for, while, and do-while.",
    },
    {
      category: "C Programming",
      question: "What is a for loop?",
      answer: "A loop that uses initialization, condition, and update expressions.",
    },
    {
      category: "C Programming",
      question: "What is a while loop?",
      answer: "A loop that checks the condition before execution.",
    },
    {
      category: "C Programming",
      question: "What is a do-while loop?",
      answer: "A loop that executes at least once before checking the condition.",
    },
    {
      category: "C Programming",
      question: "What is break?",
      answer: "It terminates a loop or switch statement.",
    },
    {
      category: "C Programming",
      question: "What is continue?",
      answer: "It skips the current iteration and continues with the next iteration.",
    },

    // Functions and Arrays
    {
      category: "C Programming",
      question: "What is a function?",
      answer: "A function is a reusable block of code.",
    },
    {
      category: "C Programming",
      question: "What are the types of functions in C?",
      answer: "Library functions and user-defined functions.",
    },
    {
      category: "C Programming",
      question: "What is recursion?",
      answer: "Recursion is a process in which a function calls itself.",
    },
    {
      category: "C Programming",
      question: "What is an array?",
      answer: "An array stores multiple elements of the same data type.",
    },
    {
      category: "C Programming",
      question: "What is the index of the first array element?",
      answer: "0.",
    },
    {
      category: "C Programming",
      question: "What is a string in C?",
      answer: "A string is a sequence of characters ending with \\0.",
    },
    {
      category: "C Programming",
      question: "Which function is used to find string length?",
      answer: "strlen().",
    },
    {
      category: "C Programming",
      question: "Which function is used to compare strings?",
      answer: "strcmp().",
    },
    {
      category: "C Programming",
      question: "Which function is used to copy strings?",
      answer: "strcpy().",
    },
    {
      category: "C Programming",
      question: "Which function is used to join strings?",
      answer: "strcat().",
    },

    // Pointers, Structures and Files
    {
      category: "C Programming",
      question: "What is a pointer?",
      answer: "A pointer is a variable that stores a memory address.",
    },
    {
      category: "C Programming",
      question: "Which symbol is used to declare a pointer?",
      answer: "*",
    },
    {
      category: "C Programming",
      question: "What is the address operator?",
      answer: "&",
    },
    {
      category: "C Programming",
      question: "What is a NULL pointer?",
      answer: "A pointer that does not point to a valid object or memory location.",
    },
    {
      category: "C Programming",
      question: "What is a structure?",
      answer: "A structure groups different data types under one name.",
    },
    {
      category: "C Programming",
      question: "What is a union?",
      answer: "A union allows different members to share the same memory location.",
    },
    {
      category: "C Programming",
      question: "What is the difference between structure and union?",
      answer: "Structure members have separate storage, while union members share storage.",
    },
    {
      category: "C Programming",
      question: "What is file handling?",
      answer: "File handling is used to create, read, write, and manage files.",
    },
    {
      category: "C Programming",
      question: "Which function opens a file in C?",
      answer: "fopen().",
    },
    {
      category: "C Programming",
      question: "Which function closes a file in C?",
      answer: "fclose().",
    },

    // Part 2: C++ Programming (51-100)
    // Basic Concepts
    {
      category: "C++ Programming",
      question: "What is C++?",
      answer: "C++ is a general-purpose programming language that supports procedural and object-oriented programming.",
    },
    {
      category: "C++ Programming",
      question: "Who developed C++?",
      answer: "Bjarne Stroustrup.",
    },
    {
      category: "C++ Programming",
      question: "When was C++ developed?",
      answer: "1979 (initially developed as C with Classes).",
    },
    {
      category: "C++ Programming",
      question: "What is the extension of a C++ file?",
      answer: ".cpp",
    },
    {
      category: "C++ Programming",
      question: "What is OOP?",
      answer: "OOP stands for Object-Oriented Programming.",
    },
    {
      category: "C++ Programming",
      question: "What are the main features of OOP?",
      answer: "Encapsulation, inheritance, polymorphism, and abstraction.",
    },
    {
      category: "C++ Programming",
      question: "What is a class?",
      answer: "A class is a blueprint for creating objects.",
    },
    {
      category: "C++ Programming",
      question: "What is an object?",
      answer: "An object is an instance of a class.",
    },
    {
      category: "C++ Programming",
      question: "What is a constructor?",
      answer: "A constructor is a special member function called automatically when an object is created.",
    },
    {
      category: "C++ Programming",
      question: "What is a destructor?",
      answer: "A destructor is a special member function called when an object is destroyed.",
    },

    // OOP Concepts
    {
      category: "C++ Programming",
      question: "What is inheritance?",
      answer: "Inheritance allows one class to acquire properties of another class.",
    },
    {
      category: "C++ Programming",
      question: "What are the types of inheritance?",
      answer: "Single, multiple, multilevel, hierarchical, and hybrid.",
    },
    {
      category: "C++ Programming",
      question: "What is polymorphism?",
      answer: "Polymorphism means one interface can have multiple forms.",
    },
    {
      category: "C++ Programming",
      question: "What are the types of polymorphism?",
      answer: "Compile-time and runtime polymorphism.",
    },
    {
      category: "C++ Programming",
      question: "What is encapsulation?",
      answer: "Encapsulation combines data and functions into a single unit.",
    },
    {
      category: "C++ Programming",
      question: "What is abstraction?",
      answer: "Abstraction hides implementation details and shows essential features.",
    },
    {
      category: "C++ Programming",
      question: "What is function overloading?",
      answer: "Defining multiple functions with the same name but different parameter lists.",
    },
    {
      category: "C++ Programming",
      question: "What is operator overloading?",
      answer: "Giving special meanings to operators for user-defined types.",
    },
    {
      category: "C++ Programming",
      question: "What is function overriding?",
      answer: "Redefining a base class virtual function in a derived class.",
    },
    {
      category: "C++ Programming",
      question: "What is a virtual function?",
      answer: "A virtual function supports runtime polymorphism.",
    },

    // C++ Keywords and Features
    {
      category: "C++ Programming",
      question: "What is the use of cout?",
      answer: "It displays output on the screen.",
    },
    {
      category: "C++ Programming",
      question: "What is the use of cin?",
      answer: "It accepts input from the user.",
    },
    {
      category: "C++ Programming",
      question: "Which header file is used for cout and cin?",
      answer: "#include <iostream>",
    },
    {
      category: "C++ Programming",
      question: "What is namespace?",
      answer: "A namespace is used to organize code and avoid naming conflicts.",
    },
    {
      category: "C++ Programming",
      question: "What is using namespace std;?",
      answer: "It allows standard library names to be used without writing std:: each time.",
    },
    {
      category: "C++ Programming",
      question: "What is the scope resolution operator?",
      answer: "::",
    },
    {
      category: "C++ Programming",
      question: "What is the this pointer?",
      answer: "It points to the current object.",
    },
    {
      category: "C++ Programming",
      question: "What is a friend function?",
      answer: "A non-member function that can access a class's private and protected members.",
    },
    {
      category: "C++ Programming",
      question: "What is a static variable?",
      answer: "A variable that retains its value throughout its lifetime.",
    },
    {
      category: "C++ Programming",
      question: "What is an inline function?",
      answer: "A function declared with inline, suggesting that the compiler may expand it at the call site.",
    },

    // Advanced Basics
    {
      category: "C++ Programming",
      question: "What is a template in C++?",
      answer: "A template allows generic programming.",
    },
    {
      category: "C++ Programming",
      question: "What are the types of templates?",
      answer: "Function templates and class templates.",
    },
    {
      category: "C++ Programming",
      question: "What is exception handling?",
      answer: "It handles runtime errors using try, catch, and throw.",
    },
    {
      category: "C++ Programming",
      question: "What is the use of try?",
      answer: "It contains code that may generate an exception.",
    },
    {
      category: "C++ Programming",
      question: "What is the use of catch?",
      answer: "It handles an exception.",
    },
    {
      category: "C++ Programming",
      question: "What is the use of throw?",
      answer: "It is used to raise an exception.",
    },
    {
      category: "C++ Programming",
      question: "What is a reference variable?",
      answer: "A reference is another name for an existing variable.",
    },
    {
      category: "C++ Programming",
      question: "What is dynamic memory allocation?",
      answer: "Allocating memory during program execution.",
    },
    {
      category: "C++ Programming",
      question: "Which operator allocates memory dynamically in C++?",
      answer: "new.",
    },
    {
      category: "C++ Programming",
      question: "Which operator releases dynamically allocated memory?",
      answer: "delete.",
    },

    // STL and Important Differences
    {
      category: "C++ Programming",
      question: "What is STL?",
      answer: "STL stands for Standard Template Library.",
    },
    {
      category: "C++ Programming",
      question: "What are the main components of STL?",
      answer: "Containers, algorithms, iterators, and function objects.",
    },
    {
      category: "C++ Programming",
      question: "What is a vector?",
      answer: "A vector is a dynamic array in C++.",
    },
    {
      category: "C++ Programming",
      question: "What is a stack?",
      answer: "A stack follows LIFO (Last In, First Out).",
    },
    {
      category: "C++ Programming",
      question: "What is a queue?",
      answer: "A queue follows FIFO (First In, First Out).",
    },
    {
      category: "C++ Programming",
      question: "What is the difference between C and C++?",
      answer: "C is mainly procedural, while C++ supports both procedural and object-oriented programming.",
    },
    {
      category: "C++ Programming",
      question: "Does C++ support multiple inheritance?",
      answer: "Yes.",
    },
    {
      category: "C++ Programming",
      question: "Does C support classes and objects?",
      answer: "No, C does not have built-in class and object features.",
    },
    {
      category: "C++ Programming",
      question: "What is the default access specifier in a C++ class?",
      answer: "Private.",
    },
    {
      category: "C++ Programming",
      question: "What is the default access specifier in a C++ structure?",
      answer: "Public.",
    },
  ];
})(window);
