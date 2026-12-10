<!--
title: Complex Numbers
description: Complex Numbers
-->
<title>Complex Numbers</title>
<link rel=stylesheet href=docs.css />
<h1>Complex Number refresher</h1>


Complex numbers are those that consist of a real and an imaginary number like this:

_a_ + _b i_

_a_ is called the __real part__ and _bi_ is the __imaginary part__... although b is still a real number.  _i_ is the square root of -1, which is impossible to do using only real numbers.  There are no real numbers, for _i_, that make this true:

_i_ <sup>2</sup> = -1

because any real number is positive if you multiply it onto itself.
The negative signs, if any, appear on both numbers and cancel out.

## History

Real positive numbers are actual concepts everybody can get a sense of.
But there's so many more numbers, and kinds of numbers out there, depending on what you're using them for.
And each group took time for people to understand them, and use them.

Negative numbers were invented by the Chinese during the Han dynasty, 200bce through 200ce.  They then percolated through India by the 600s, and Arabia by the 800s.  They were first thought of, by believers, as __losses__ or __debts__.  And, by critics, as metaphysical, nonexistent, or just nonsense.

Zero also had trouble being understood.  Roman numerals had no concept of zero, or negative numbers.

During the Golden Age of Islam, Al-Khwarizmi invented algebra and introduced Arabic numerals, based on Indian numerals.  (His name eventually evolved into the word 'algorithm'.)  Others developed symbolic equation notation, the theory behind rational and irrational numbers, decimal fractions, and geometrical solutions to equations.

Meanwhile, in Europe, equations like _x_ + 1 = 0 were considered to have no solutions at all, even up to the 1700s.  Equations with minus terms had to have them moved to the other side of the equation to avoid the nasty negative concept.  Leonardo Fibonacci introduced Arabic numbers, zeroes and negatives to European intellectuals in the early 1200s.

Zero was a stretch to understand for a lot of European people before 1000ce.
It's nothing!  So, there's nothing to write down!
Roman Numerals have no way to say zero.
They tended to have spaces where a zero digit would be.
They took a while to be understood, people would write 201 as 2, space, 1, and then they would think it meant 21.

When they started using Arabic numerals (digits), they'd have trouble.
For instance, they'd write 207, as 2 nothing 7.
Which was misinterpreted as 27.
The people using numbers were accountants and  bookkeepers.
These numbers turned into amounts of money, so mistakes like this could be disastrous.

Negative numbers require stretching reality, sometimes, too.
And, people also had trouble understanding them, in the beginning.
The Chinese seemed to be using them first, and bookkeepers used them for
debts — money that you need to break even with the other person.

[Cardano](https://en.wikipedia.org/wiki/Gerolamo_Cardano) (car Dan oh) ,
in the 1500s, was the first one in Europe to use them for mathematics.
Back then, mathematicians were interested in polynomials, especially roots of polynomials.
For example, find $x$ where $x^2 - 2 x - 35 = 0$.
You can just plug them into the [quadratic equation](https://en.wikipedia.org/wiki/Quadratic_equation) for the two answers:
$x = {-b ± \sqrt {b^2 - 4 a c}}$
in this case,
$x = {2 ± \sqrt {2^2 + 140}}$

The Babylonians first figured this out, although they didn't have the notation we have today.
They used a series of steps.
Back then, equations were just sentences, often multiple ones.

That ± in the middle gives you the two different answers.
The square root, often, will have a negative number inside, and then, you're dealing with complex numbers.

Back then, people would turn inside out trying to make sense of it.
They weren't comfortable even with negative numbers.
Descartes (day Cart) in the 1500s called them 'imaginary' numbers, and used $i$ as $\sqrt{-1}$ .

Gerolamo Cardano, an Italian mathematician,
is really the European guy who started taking negative numbers seriously in the mid 1500s.
The Chinese, Indians, and near east were already using negative numbers, eg for money.
Cardano was trying to solve cubic and quartic equations, up to the third and fourth powers.
These always have three or four solutions, just like a quadratic always has two solutions.
But sometimes they're not visible, at least as real numbers.

But he couldn't get his hands around what was going on.
He finally realized that his numbers needed to go not just forward and backward,
but sideways.
This is when he invented complex numbers.

Imaginary and Complex numbers were first used by Cardano in the 1500s to solve quadradic (_a x_<sup>2</sup> + _b x_ + c = 0), cubic and quartic equations.  Still then, there were no other practical uses, and they seemed to break rules that were used at the time, so Descartes, in 1637, called them 'imaginary'.

In the 1700s, Euler (say 'oiler') wrote a book _Elements of Algebra_, where he immediately plunged beginning students into complex numbers.  But some mathematicians were still paranoid about them into the 1800s.  Gauss introduced the letter _i_ as we use it today, and coined the term 'complex numbers' in the early 1800s.

Complex numbers today are used for almost anything that has waves or vibrates.  For instance, if you have an alternating electrical current running through a device, the device has an _impedance_, which is a complex number.  The real part is the _resistance_ that absorbs energy, and the imaginary part is called the _reactance_, a sort of elastic pushback on the vibration.


## Complex vs Real

Many people think that _complex_ and _imaginary_ numbers are bogus, partly because of the names.
It sounds bad, like they don't exist. Especially compared to the __real__ numbers.
But really, they're just poorly chosen names from the 1500s, when people really thought they didn't exist.


## Domains

A Domain of a variable is the set of all numbers it can be.

Let's say you have a 5 gallon bucket.
How much water is in it?
It's a number between zero and the size of the bucket, 5 gallons.
The water can't go below zero.  It can't go over 5 gallons.
But it can be a fraction of any size, like 0.13 or 4.0001 gallons.
That's the domain of that particular number, the amount of water.
If you have a 10 gallon bucket, the water can go up to 10.
If you have an ocean for your bucket, the allowable number of gallons might seem infinite.
So the domain is real numbers (whole and fractional) from 0 through and including 5.

Let's say you have a classroom with several children in it.
How many children can you have?
In other words, what is the domain of the number of kids.
Well, you can only have integer (whole) kids.
You cannot have 4 3/8 of a kid.
You cannot have a negative number of children, but you can have zero.
What's the maximum number of kids?  That depends on your classroom size, maybe 30.
So the domain is integers (whole numbers only) from 0 to 30.


<h2>proper</h2>

If you want to make sure this is a 'field', you have to make sure the complex number system has addition, subtraction, multiplication and division.  So this is the way to do those:

(_a_ + _b i_) + (_c_ + _d i_)
= (a + c) + (b + d) i

(_a_ + _b i_) − (_c_ + _d i_)
= (a + c) + (b + d) i

(_a_ + _b i_) × (_c_ + _d i_)
= _a_ × _c_ + _a_ × _d i_ + _b i_ × _c_ + _b i_ × _d i_
= (_a c_ - _b d_) + (_a d_ + _b c_) i

(_a_ + _b i_) ÷ (_c_ + _d i_)
= yeesh kindof complicated

[Natural Waves](/doc/naturalWaves/naturalWaves.html)
