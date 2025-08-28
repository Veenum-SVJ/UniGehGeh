
import { NextResponse } from "next/server";
import { collection, getDocs, writeBatch, doc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { initialCourses } from "@/lib/courses";

export async function GET() {
  try {
    const coursesCollection = collection(db, "courses");
    const querySnapshot = await getDocs(coursesCollection);
    let fetchedCourses = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

    if (fetchedCourses.length === 0) {
      console.log("No courses found, seeding initial data from API route...");
      const batch = writeBatch(db);
      initialCourses.forEach(course => {
        const courseRef = doc(db, "courses", course.id);
        batch.set(courseRef, course);
      });
      await batch.commit();
      console.log("Initial data seeded.");
      fetchedCourses = initialCourses;
    }

    return NextResponse.json(fetchedCourses);

  } catch (error) {
    console.error("Failed to fetch courses:", error);
    // In case of an error, return the initial courses as a fallback
    // but with an error status code.
    return NextResponse.json(initialCourses, { status: 500, statusText: "Failed to load courses from database" });
  }
}
