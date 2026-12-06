class Course {
  private capacity = 30;
  private enrolledStudents: string[] = [];
  private registrationOpen = true;

  enroll(student: string): boolean {
    if (!this.registrationOpen) {
      return false;
    }
    if (this.enrolledStudents.length >= this.capacity) {
      return false;
    }
    if (this.enrolledStudents.includes(student)) {
      return false;
    }

    this.enrolledStudents.push(student);
    return true;
  }

  closeRegistration(): void {
    this.registrationOpen = false;
  }

  withdraw(student: string): boolean {
    const index = this.enrolledStudents.indexOf(student);
    if (index === -1) {
      return false;
    }

    this.enrolledStudents.splice(index, 1);
    return true;
  }

  getEnrollmentCount(): number {
    return this.enrolledStudents.length;
  }
}

const oop = new Course();

console.log("First enrollment:", oop.enroll("Aissatou"));
console.log("Duplicate:", oop.enroll("Aissatou"));
console.log("Second student:", oop.enroll("Mareme"));
console.log("Count:", oop.getEnrollmentCount());
console.log("Withdraw:", oop.withdraw("Mareme"));
console.log("Withdraw again:", oop.withdraw("Mareme"));

oop.closeRegistration();
console.log("After closing:", oop.enroll("Arap"));
console.log("Final count:", oop.getEnrollmentCount());

const fullCourse = new Course();
for (let i = 1; i <= 30; i++) {
  fullCourse.enroll("Student " + i);
}
console.log("Extra student:", fullCourse.enroll("Extra"));
console.log("Full course count:", fullCourse.getEnrollmentCount());

// Part 5: Tell, Don't Ask
const course = new Course();
const student = "Arap";
course.enroll(student);
console.log("Part 5 count:", course.getEnrollmentCount());
