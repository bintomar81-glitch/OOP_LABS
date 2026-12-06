# Lab 6 - UML Sequence Diagrams

## Exercise 1

**(a)** The returns are messages **3, 5 and 7**.

**(b)** `Course` must have `removeStudent(student)` (message 2) and `getCredits()` (message 4). `UndergraduateStudent` must have `removeCredits(6)` (message 6).

**(c)** As drawn, the service still removes 6 credits, even when the student was not enrolled. I would add an `alt` fragment after message 3. The `removed is true` branch contains messages 4, 5, 6 and 7. The `removed is false` branch returns `"not enrolled"` to the user without changing the credits.

## Exercise 2

```mermaid
sequenceDiagram
    participant S as service: EnrollmentService
    participant P as printer: Printer
    create participant E as enrollment: Enrollment
    S->>E: new Enrollment(student, course)
    S-)P: printConfirmation(enrollment)
```

**(a)** The enrollment box appears lower because the object is created during the interaction.

**(b)** Message 2 is asynchronous: it uses a solid line with an open arrowhead.

## Exercise 3

```mermaid
sequenceDiagram
    participant S as service: EnrollmentService
    participant C as course: Course
    participant L as lab: LabSession
    S->>C: hasLab()
    C-->>S: has lab?
    opt course has a lab
        S->>L: reserveBench(student)
    end
```

## Exercise 4

```mermaid
sequenceDiagram
    actor User
    participant S as service: EnrollmentService
    participant C as course: Course
    participant W as waitlist: Waitlist
    User->>S: enroll(student, course)
    S->>C: hasSeatLeft()
    C-->>S: seat left?
    alt a seat is left
        S->>C: addStudent(student)
        S-->>User: "enrolled"
    else no seat is left
        S->>W: add(student)
        S-->>User: "waitlisted"
    end
```

## Exercise 5

```mermaid
sequenceDiagram
    participant T as transcript: Transcript
    participant E as enrollment: Enrollment
    loop for each enrollment
        T->>E: getGrade()
        E-->>T: grade
        T->>E: getCredits()
        E-->>T: credits
    end
```

## Exercise 6

```mermaid
sequenceDiagram
    actor User
    participant S as service: EnrollmentService
    participant C as course: Course
    participant St as student: UndergraduateStudent
    User->>S: enroll(student, course)
    S->>C: getPrerequisite()
    C-->>S: prereq
    S->>St: hasPassed(prereq)
    St-->>S: passed?
    break student has not passed prereq
        S-->>User: "missing prerequisite"
    end
    S->>C: isOpen()
    C-->>S: open?
```

## Exercise 7

```mermaid
sequenceDiagram
    participant G as grades: GradeService
    participant S as student: Student
    participant A as advisor: Advisor
    par notify the student
        G-)S: notify(grade)
    and notify the advisor
        G-)A: notify(grade)
    end
```

## Exercise 8

| Sentence from the requirements | Fragment |
|---|---|
| "For each course in the student's list, ..." | `loop` |
| "If the student asked for a printed timetable, also print it." | `opt` |
| "The student pays the fees either by card or by bank transfer." | `alt` |
| "If registration is closed, refuse and stop." | `break` |
| "Email the student and the advisor at the same time." | `par` |

## Exercise 9

```mermaid
sequenceDiagram
    actor Registrar
    participant S as service: WaitlistService
    participant C as course: Course
    participant W as waitlist: Waitlist
    Registrar->>S: promote(course, waitlist)
    S->>C: hasSeatLeft()
    C-->>S: seat left?
    alt no seat is left
        S-->>Registrar: undefined
    else a seat is left
        S->>W: next()
        W-->>S: next
        alt next is undefined
            S-->>Registrar: undefined
        else next is a student
            S->>C: addStudent(next)
            S-->>Registrar: next
        end
    end
```

## Exercise 10

```typescript
enrollAll(student: Student, courses: Course[]): number {
  let accepted = 0;

  for (const course of courses) {
    if (course.isOpen()) {
      const credits = course.getCredits();
      if (student.addCredits(credits)) {
        accepted++;
      }
    }
  }

  return accepted;
}
```

## Exercise 11

| # | Line of the diagram | What is wrong | Correction |
|---|---|---|---|
| 1 | `S->>E: new Enrollment(student, course)` | The enrollment is created before checking whether the course is open. | Move the creation declaration and message into the open-course branch, after the check. |
| 2 | `C->>S: true` | A return uses a solid arrow. | Use the dashed return `C-->>S: open?` to cover either result. |
| 3 | `S->>C: seats = seats - 1` | An internal assignment is shown as a message to another object. | Call `addStudent(student)` instead. |

```mermaid
sequenceDiagram
    actor User
    participant S as service: EnrollmentService
    participant C as course: Course
    User->>S: enroll(student, course)
    S->>C: isOpen()
    C-->>S: open?
    alt course is open
        create participant E as enrollment: Enrollment
        S->>E: new Enrollment(student, course)
        S->>C: addStudent(student)
        S-->>User: enrollment
    else course is closed
        S-->>User: undefined
    end
```
