1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

1.ans :
here is the between difference in get getElementById, getElementsByClassName, and querySelector / querySelectorAll

    getElementById: this element selects a single element its name "id"
    getElementsByClassName: this element selects all class in Specific name
    querySelector: this element take only first element which match on class,id, etc.
    querySelectorAll: take all element which math on css selector.

2.How do you create and insert a new element into the DOM?
Use document.createElement() to create the element
to enter into Dom = parent.appendChild() 3.

3.What is Event Bubbling and how does it work?
event Bubbling is a Element which is started to lowest element to upper element

    works-----------
        1.handel to child element -> চাইল্ড ইলিমেন্ট event হয় , তার পর পেরেন্ট -> তার পর ডকুমেন্ট ;


    অনেক child elements এ আলাদা listener attach করতে হয় না

What is Event Delegation in JavaScript? Why is it useful?
‍ ans: অনেক child elements এ আলাদা listener attach করতে হয় না,
নতুন child add হলেও listener কাজ করবে

5.What is the difference between preventDefault() and stopPropagation() methods?
preventDefault()-->কোনো element এর default কাজ বন্ধ করা।

        stopPropagation()child --> ক্লিক করলে parent click listener trigger না হওয়া
