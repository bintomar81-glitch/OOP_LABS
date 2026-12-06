# Lab 2 - Encapsulation in Practice

## Part 1 - Prediction 1

All three attempts run and succeed when the fields are public.

1. `oop.capacity = -100` changes the capacity to a negative value.
2. `oop.enrolledStudents.push("Intruder")` adds a student without checking the rules.
3. `oop.registrationOpen = true` opens registration again.

## Part 2 - Question 1

The error for the first attempt is:

```text
Property 'capacity' is private and only accessible within class 'Course'.
```

Error code: `TS2341`.

## Part 3 - Prediction 2

The program still runs, and the three attempts still succeed.

## Part 3 - Question 2

Node removes the TypeScript type syntax before running the code. It does not check the types. TypeScript enforces `private` during type checking, so it does not stop these accesses at runtime.

The bypass lines are removed from the final file.

## Part 4 - Question 3

`getEnrollmentCount()` returns a number. The caller cannot use it to change the students inside the course.

Returning the actual array would expose the same array used by the class. The caller could use `push()` to add students without calling `enroll()`.

## Part 5 - Question 4

With ordinary getters, the shown block checks the three current rules correctly. However, `getStudents()` exposes the actual array. Any caller can then add duplicates, exceed capacity, or add students after registration closes.

If new rules are added, every caller would need to check them too. A caller that forgets a rule could break it.

The replacement is:

```typescript
course.enroll(student);
```

The course checks its own rules. It does not need the four getters from the original block.

## Part 6 - Book design

1. **Invariant:** A borrowed book cannot be borrowed again. A book that is not borrowed cannot be returned.
2. **Responsibility:** The `Book` object decides whether borrowing or returning is allowed.
3. **State:** The book owns its title and borrowed status. Both fields are private.
4. **Behaviour:** `borrow()` returns `true` when borrowing succeeds, otherwise `false`. `giveBack()` returns `true` when returning succeeds. It returns `false` if the book was not borrowed.
5. **Window:** `isBorrowed()` returns the status as a boolean. `getTitle()` returns the title as a string. Neither query lets the caller change the private fields.

## Part 6 - Prediction 3

```text
true
false
true
false
```

The first borrow succeeds. The second fails because the book is already borrowed. The first return succeeds. The second fails because the book has already been returned.

## Part 6 - Question 5

The bypass attempt is:

```typescript
book.borrowed = true;
```

The error is:

```text
Property 'borrowed' is private and only accessible within class 'Book'.
```

Error code: `TS2341`. This line is removed from the final file.

## Running the files

```bash
node course.ts
node book.ts
```
