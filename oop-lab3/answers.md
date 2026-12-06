# Lab 3 - Inheritance in Practice

## Part 1

### Question 1

I changed `addCredits()` in two places: `Student` and the copied `GraduateStudent`. With exchange and doctoral students too, I would need four changes.

## Part 2

### Prediction 1

```text
true true true
Awa (S-001): 18 credits
Fatou (G-001): 15 credits
```

`GraduateStudent` inherits the 21-credit limit and the description without an advisor.

### Question 2

```text
'super' must be called before accessing 'this' in the constructor of a derived class.
```

Error code: `TS17009`.

### Prediction 2

The program stops with a `ReferenceError`. JavaScript does not allow `this` before `super()` in a derived constructor.

### Question 3

`super()` runs the parent constructor and initializes `this`. The child cannot use the object before that initialization.

### Question 4

The error is:

```text
Property 'name' is private and only accessible within class 'Student'.
```

The object has a name, but only code inside `Student` can access that private field. The child can use `super.describe()` instead.

## Part 3

### Question 5

```text
This member cannot have an 'override' modifier because it is not declared in the base class 'Student'. Did you mean 'describe'?
```

The compiler suggests `describe` instead of `describ`.

### Prediction 3

```text
Fatou (G-001): 15 credits
```

The typo creates a separate method. `fatou.describe()` still calls the inherited method.

### Question 6

`override` catches mistakes such as misspelling the name of a parent method that I intended to replace.

### Prediction 4

The first line is `true true false`. The last line is `false false`.

The graduate limit is 12, and both classes reject fractional credits.

### Question 7

It calls `GraduateStudent.getCreditLimit()`, which returns 12. `this` refers to Fatou, so the overridden method is used even inside the inherited `addCredits()`.

### Question 8

The whole-number rule is now written once, in `Student.addCredits()`. In Question 1 it was copied into two places, or four with the extra student classes.

### Prediction 5

Yes, Fatou's advisor is included:

```text
Awa (S-001): 18 credits
Fatou (G-001): 9 credits, advisor: Dr. Diop
```

Each object runs its own version of `describe()`, even in a `Student[]` array.

## Part 4

### Prediction 6

There are no red underlines. The counts are `5`, then `0`.

### Question 9

Adding Awa again breaks the no-duplicate rule and exceeds capacity. Adding Intruder also bypasses the capacity check. `clear()` removes all students directly.

The compiler accepts this because `add()` and `clear()` are public methods inherited from `StudentList`.

### Question 10

```text
Property 'add' does not exist on type 'Course'.
```

Error code: `TS2339`.

### Prediction 7

The program stops at the first `oop.add(...)` call:

```text
TypeError: oop.add is not a function
```

### Question 11

With composition, `Course` does not inherit `add()` or `clear()`. These methods belong to its internal list. Calling `oop.add()` fails because that method does not exist on the course.

The list is still protected by TypeScript `private`, which is checked only during type checking.

## Part 5

### Prediction 8

```text
false
true
```

The normal course closes. `AlwaysOpenCourse` ignores the closing request.

### Question 12

`AlwaysOpenCourse` is at fault: a subclass must keep the promises of its parent, including refusing enrollment after registration closes.

### Question 13

1. `super.enroll()` keeps the closed-registration, duplicate and capacity checks in one place.
2. The student list is private to `Course`, so the subclass should ask the parent to manage it.

### Question 14

In this lab, `enroll()` already allows failure through a `false` result. `LabCourse` adds another reason to refuse enrollment and keeps all the parent's checks when accepting a student. `AlwaysOpenCourse` breaks the explicit promise that closing registration prevents later enrollment.

If the parent instead guaranteed acceptance whenever its three checks pass, adding a training requirement would break that stronger promise.

## Part 6

| Design | Is-a? | Substitutable? | Stable? | Verdict |
|---|---|---|---|---|
| `GraduateStudent extends Student` | Yes | Yes, with its own credit limit | Yes | Use inheritance |
| `Course extends StudentList` | No: a course has a list | List operations can break course rules | No: it depends on the list implementation | Use composition |
| `AlwaysOpenCourse extends Course` | Yes in name | No: it ignores closing registration | Yes as a course type | Reject this override |
| `LabCourse extends Course` | Yes | Yes, under the lab's boolean-result contract | Yes | Use inheritance and call `super.enroll()` |

### Question 15

The stable-relationship test fails. Mamadou is a teaching assistant for only one year, so this is a temporary role. I would keep him as a `Student` and use composition to assign and later remove a teaching-assistant role.
