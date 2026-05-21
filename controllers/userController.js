let students = [
    { id: 1, name: "Arun", age: 20, course: "CSE" },
    { id: 2, name: "Priya", age: 21, course: "IT" }
];


const getStudents = (req, res) => {
    res.json(students);
};


const addStudent = (req, res) => {
    const newStudent = req.body;
    students.push(newStudent);
    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
};


const updateStudent = (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    student.name = req.body.name || student.name;
    student.age = req.body.age || student.age;
    student.course = req.body.course || student.course;

    res.json({
        message: "Student updated successfully",
        student
    });
};


const deleteStudent = (req, res) => {
    const id = parseInt(req.params.id);

    students = students.filter(s => s.id !== id);

    res.json({
        message: "Student deleted successfully"
    });
};

module.exports = {
    getStudents,
    addStudent,
    updateStudent,
    deleteStudent
};