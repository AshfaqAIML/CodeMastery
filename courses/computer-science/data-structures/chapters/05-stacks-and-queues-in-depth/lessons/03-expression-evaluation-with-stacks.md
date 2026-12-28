---
lesson_id: DATA-STRUCTURES-CH05-L03
title: "Expression Evaluation with Stacks"
chapter_id: DATA-STRUCTURES-CH05
course_id: DATA-STRUCTURES
status: completed
difficulty: intermediate
estimated_minutes: 75
order: 3
---

# Expression Evaluation with Stacks

## Why a calculator needs structure

For 3 + 4 × 2, should addition or multiplication happen first? Correct evaluation depends on precedence, parentheses and associativity. A stack remembers operators until they can safely be applied.

An **operand** is a value; an **operator** is a symbol specifying an operation. **Precedence** describes which operator binds more strongly. **Associativity** describes grouping when operators share precedence.

## Learning objectives

- Distinguish infix, prefix and postfix notation.
- Evaluate postfix expressions using a stack.
- Convert a limited infix grammar to postfix.
- Apply precedence, parentheses and left associativity.
- Reject malformed input and preserve operand order.

## Three expression forms

- Infix: operator between operands — 3 + 4.
- Prefix: operator before operands — + 3 4.
- Postfix: operator after operands — 3 4 +.

Postfix is also called Reverse Polish notation. It does not need parentheses when tokens and operator arity are unambiguous.

![Infix places operators between values; postfix moves each operator after its operands.](./05-expression-notations.svg)

## Evaluate postfix

Read tokens left to right: push each number; when a binary operator arrives, pop the right operand first and then the left; apply left operator right and push the result. Exactly one value must remain at the end.

For 3 4 2 * +: push 3, 4, 2; multiply 4 × 2 = 8; add 3 + 8 = 11.

![Postfix evaluation pushes operands and reduces them when an operator arrives.](./06-postfix-stack-trace.svg)

~~~python
def evaluate_postfix(expression):
    stack = []
    operations = {
        "+": lambda a, b: a + b,
        "-": lambda a, b: a - b,
        "*": lambda a, b: a * b,
        "/": lambda a, b: a / b,
    }
    for token in expression.split():
        if token in operations:
            if len(stack) < 2:
                raise ValueError("not enough operands")
            right = stack.pop()
            left = stack.pop()
            if token == "/" and right == 0:
                raise ZeroDivisionError("division by zero")
            stack.append(operations[token](left, right))
        else:
            try:
                stack.append(float(token))
            except ValueError:
                raise ValueError("invalid token: " + token)
    if len(stack) != 1:
        raise ValueError("expression must leave exactly one value")
    return stack[0]

assert evaluate_postfix("3 4 2 * +") == 11
assert evaluate_postfix("8 2 / 3 -") == 1
~~~

Operand order matters: 8 2 - means 8 − 2, not 2 − 8.

## Convert infix to postfix

For this teaching example, accept whitespace-separated non-negative numbers, parentheses and four binary operators. Precedence is 1 for + and -, and 2 for * and /. All are left-associative. When an operator arrives, emit operators of higher or equal precedence first. A left parenthesis marks a boundary; a right parenthesis emits operators until the matching left parenthesis is removed.

![Operator stack holds operators until precedence and parentheses allow them into output.](./07-infix-to-postfix.svg)

~~~python
def infix_to_postfix(tokens):
    precedence = {"+": 1, "-": 1, "*": 2, "/": 2}
    output, operators = [], []
    expect_operand = True

    for token in tokens.split():
        if token.replace(".", "", 1).isdigit():
            if not expect_operand:
                raise ValueError("missing operator")
            output.append(token)
            expect_operand = False
        elif token == "(":
            if not expect_operand:
                raise ValueError("missing operator before parenthesis")
            operators.append(token)
            expect_operand = True
        elif token == ")":
            if expect_operand:
                raise ValueError("missing operand before closing parenthesis")
            while operators and operators[-1] != "(":
                output.append(operators.pop())
            if not operators:
                raise ValueError("unmatched closing parenthesis")
            operators.pop()
            expect_operand = False
        elif token in precedence:
            if expect_operand:
                raise ValueError("operator without left operand")
            while (operators and operators[-1] != "(" and
                   precedence[operators[-1]] >= precedence[token]):
                output.append(operators.pop())
            operators.append(token)
            expect_operand = True
        else:
            raise ValueError("unknown token: " + token)

    if expect_operand:
        raise ValueError("expression ends before an operand")
    while operators:
        op = operators.pop()
        if op == "(":
            raise ValueError("unmatched opening parenthesis")
        output.append(op)
    return " ".join(output)

assert infix_to_postfix("3 + 4 * 2") == "3 4 2 * +"
assert infix_to_postfix("( 3 + 4 ) * 2") == "3 4 + 2 *"
~~~

This sample is not a complete mathematical parser. It excludes unary minus, exponentiation, variables, implicit multiplication and locale-specific formats. Production parsers should define a tokenizer and grammar explicitly.

## Complexity

For n tokens, postfix evaluation is O(n) time and O(n) worst-case stack space. Infix conversion is O(n) time because each token/operator is pushed and popped a bounded number of times. Space is O(n).

## Exercises

1. Evaluate 5 1 2 + 4 * + 3 - by hand.
2. Convert 8 - 3 * 2 to postfix.
3. Convert ( 8 - 3 ) * 2 to postfix.
4. Explain why the right operand is popped first.
5. List malformed expressions the converter should reject.

**Answer guidance:** Exercise 1 equals 14. Exercise 2 is 8 3 2 * -. Exercise 3 is 8 3 - 2 *. The second value popped is the left operand, preserving subtraction and division order.

## Extended walkthrough: precedence and associativity

When converting an infix expression, the operator stack temporarily stores operators that cannot yet be emitted. An incoming operator is compared with the operator at the top of that stack. If the top operator has higher precedence, it must be emitted first. If both operators have equal precedence and the incoming operator is left-associative, the earlier operator is also emitted first. The incoming operator is then pushed.

For example, the expression 8 - 3 - 2 is normally grouped as (8 - 3) - 2 because subtraction is left-associative. A converter must therefore emit the first subtraction before pushing the second one. Exponentiation is often right-associative, so 2 ^ 3 ^ 2 is commonly grouped as 2 ^ (3 ^ 2). The comparison rule for equal-precedence operators must account for that difference; a single “always pop equal precedence” rule would mishandle right-associative operators.

Parentheses temporarily change the normal precedence order. An opening parenthesis is pushed to mark a boundary. Operators inside it are processed before the marker is removed. When a closing parenthesis arrives, pop operators until the matching opening marker is found. If no marker exists, the expression is malformed. At the end, any remaining opening parenthesis also indicates invalid input.

A parser should separate tokenisation from evaluation. Tokenisation identifies numbers, operators and parentheses. Evaluation then works with those tokens. This distinction matters for multi-digit numbers, decimal numbers and whitespace. A character-by-character parser that treats every digit as a separate operand cannot correctly read 125 as one number.

## Additional practice: trace before coding

1. Convert 8 - 3 - 2 into postfix and show when the first subtraction leaves the operator stack.
2. Convert 2 + 3 * 4 and explain why multiplication is emitted before addition.
3. Trace 2 * (3 + 4) and identify the role of the parenthesis marker.
4. Decide what your parser should do with an empty expression, an unmatched closing parenthesis, division by zero and a postfix expression that leaves two values.

The stack algorithms are reliable only when the supported grammar is explicit. Document the accepted operators, precedence, associativity, numeric format and error rules instead of describing a limited teaching parser as a complete calculator.

## Common mistakes

- Popping operands in the wrong order.
- Ignoring precedence or associativity.
- Failing to detect unmatched parentheses.
- Accepting postfix expressions that leave multiple values.
- Claiming the sample parser supports all mathematical syntax.

## Summary and terminology

Stacks support expression evaluation and conversion. Postfix evaluation reduces operands when operators arrive. Infix conversion delays operators until precedence and parentheses allow output. A parser must define its grammar and reject malformed input.

| Term | Meaning |
|---|---|
| Operand / operator | Value / symbol specifying an operation |
| Infix / prefix / postfix | Operator between / before / after operands |
| Precedence | Relative binding strength |
| Associativity | Grouping rule for equal-precedence operators |
| Parser | Program that recognises grammatical structure |
| Token | Smallest meaningful input unit |

## Knowledge check

1. Evaluate 6 2 3 * +.
2. Convert 2 + 3 * 4 to postfix.
3. Why are parentheses pushed onto the operator stack?
4. Why pop right before left?
5. How many values should remain after valid postfix evaluation?
6. Name two syntax features excluded from the converter.

## Further reading

- Shunting-yard algorithm: https://en.wikipedia.org/wiki/Shunting_yard_algorithm
- Python expressions: https://docs.python.org/3/reference/expressions.html
- Crafting Interpreters: https://craftinginterpreters.com/
