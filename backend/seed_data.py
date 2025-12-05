from sqlalchemy.orm import Session
from app.database import SessionLocal, engine
from app import models, auth

models.Base.metadata.create_all(bind=engine)

def init_db():
    db = SessionLocal()
    
    # Check if data exists
    if db.query(models.User).first():
        print("Data already exists.")
        return

    # Create Users
    admin = models.User(
        email="admin@lms.com",
        hashed_password=auth.get_password_hash("admin123"),
        full_name="System Admin",
        role=models.UserRole.ADMIN,
        points=100
    )
    
    teacher = models.User(
        email="teacher@lms.com",
        hashed_password=auth.get_password_hash("teacher123"),
        full_name="John Keating",
        role=models.UserRole.TEACHER,
        points=50
    )
    
    student = models.User(
        email="student@lms.com",
        hashed_password=auth.get_password_hash("student123"),
        full_name="Todd Anderson",
        role=models.UserRole.STUDENT,
        points=10
    )
    
    db.add(admin)
    db.add(teacher)
    db.add(student)
    db.commit()
    
    # Refresh to get IDs
    db.refresh(teacher)
    db.refresh(student)

    # Create Course
    course = models.Course(
        title="Introduction to Poetry",
        description="Understanding and appreciating poetry.",
        teacher_id=teacher.id
    )
    db.add(course)
    db.commit()
    db.refresh(course)

    # Create Enrollment
    enrollment = models.Enrollment(
        user_id=student.id,
        course_id=course.id,
        progress=10
    )
    db.add(enrollment)

    # Create Assignment
    assignment = models.Assignment(
        title="Write a Poem",
        description="Write an original poem in any style.",
        course_id=course.id
    )
    db.add(assignment)
    
    db.commit()
    print("Sample data created successfully!")
    db.close()

if __name__ == "__main__":
    init_db()
