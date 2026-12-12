
const DB_NAME = "JapaneseAttendanceDB";
const ATTENDANCE_STORE = "attendance";
const STUDENT_STORE = "students";

const defaultStudents = [
    { id: 1, name: "Aarav Sharma", active: true },
    { id: 2, name: "Anjali Verma", active: true },
    { id: 3, name: "Avinash Ray", active: true },
    { id: 4, name: "Ishita Patel", active: true },
    { id: 5, name: "Karan Singh", active: true },
    { id: 6, name: "Kavya Gupta", active: true },
    { id: 7, name: "Rahul Kumar", active: true },
    { id: 8, name: "Riya Sharma", active: true },
    { id: 9, name: "Sakshi Verma", active: true },
    { id: 10, name: "Vikram Patel", active: true }
];

function openDatabase() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, 2);

        request.onupgradeneeded = (event) => {
            const db = event.target.result;

            if (!db.objectStoreNames.contains(ATTENDANCE_STORE)) {
                db.createObjectStore(ATTENDANCE_STORE, {
                    keyPath: "date"
                });
            }

            if (!db.objectStoreNames.contains(STUDENT_STORE)) {
                const studentStore = db.createObjectStore(STUDENT_STORE, {
                    keyPath: "id"
                });

                defaultStudents.forEach(student => {
                    studentStore.put(student);
                });
            }
        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

// Get all students
export async function getAllStudents() {
    const db = await openDatabase();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(STUDENT_STORE, "readonly");
        const request = transaction.objectStore(STUDENT_STORE).getAll();

        request.onsuccess = () => {
            const result = request.result;
            db.close();
            resolve(result);
        };

        request.onerror = () => {
            db.close();
            reject(request.error);
        };
    });
}

// Add a new student
export async function addStudent(name) {
    const db = await openDatabase();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(STUDENT_STORE, "readwrite");
        const store = transaction.objectStore(STUDENT_STORE);

        const getRequest = store.getAll();
        let newStudent;

        getRequest.onsuccess = () => {
            const existingStudents = getRequest.result;
            const cleanName = name.trim();

            const duplicate = existingStudents.some(student =>
                student.name.toLowerCase() === cleanName.toLowerCase()
            );

            if (duplicate) {
                transaction.abort();
                return;
            }

            const highestId = existingStudents.reduce(
                (max, student) => Math.max(max, student.id),
                0
            );

            newStudent = {
                id: highestId + 1,
                name: cleanName,
                active: true
            };

            store.add(newStudent);
        };

        getRequest.onerror = () => transaction.abort();

        transaction.oncomplete = () => {
            db.close();
            resolve(newStudent);
        };

        transaction.onerror = () => {
            db.close();
            reject(transaction.error || new Error("Could not add student."));
        };

        transaction.onabort = () => {
            db.close();
            reject(new Error("This student already exists or could not be added."));
        };
    });
}

// Save daily attendance
export async function saveAttendance(date, attendance, students = []) {
    const db = await openDatabase();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(ATTENDANCE_STORE, "readwrite");
        const store = transaction.objectStore(ATTENDANCE_STORE);

        store.put({
            date,
            attendance,
            students
        });

        transaction.oncomplete = () => {
            db.close();
            resolve();
        };

        transaction.onerror = () => {
            db.close();
            reject(transaction.error);
        };
    });
}

// Get attendance for one date
export async function getAttendance(date) {
    const db = await openDatabase();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(ATTENDANCE_STORE, "readonly");
        const request = transaction.objectStore(ATTENDANCE_STORE).get(date);

        request.onsuccess = () => {
            const record = request.result;
            db.close();
            resolve(record ? record.attendance : {});
        };

        request.onerror = () => {
            db.close();
            reject(request.error);
        };
    });
}

// Get all attendance records
export async function getAllAttendance() {
    const db = await openDatabase();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(ATTENDANCE_STORE, "readonly");
        const request = transaction.objectStore(ATTENDANCE_STORE).getAll();

        request.onsuccess = () => {
            const result = request.result;
            db.close();
            resolve(result);
        };

        request.onerror = () => {
            db.close();
            reject(request.error);
        };
    });
}

// Restore students and attendance without overwriting existing data
export async function restoreBackupData(backupStudents, records) {
    const db = await openDatabase();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(
            [STUDENT_STORE, ATTENDANCE_STORE],
            "readwrite"
        );

        const studentStore = transaction.objectStore(STUDENT_STORE);
        const attendanceStore = transaction.objectStore(ATTENDANCE_STORE);

        let studentsAdded = 0;
        let recordsAdded = 0;
        let recordsSkipped = 0;
        let failure = null;

        const studentsRequest = studentStore.getAll();
        const attendanceRequest = attendanceStore.getAll();

        let studentsLoaded = false;
        let attendanceLoaded = false;
        let processed = false;

        function processRestore() {
            if (!studentsLoaded || !attendanceLoaded || processed) return;

            processed = true;

            try {
                const existingStudents = studentsRequest.result;
                const existingRecords = attendanceRequest.result;

                const studentsById = new Map(
                    existingStudents.map(student => [
                        String(student.id),
                        student
                    ])
                );

                const studentsByName = new Map(
                    existingStudents.map(student => [
                        student.name.trim().toLowerCase(),
                        student
                    ])
                );

                // Add only missing students
                for (const student of backupStudents) {
                    const id = String(student.id);
                    const name = student.name.trim().toLowerCase();

                    const sameId = studentsById.get(id);
                    const sameName = studentsByName.get(name);

                    if (sameId) {
                        if (sameId.name.trim().toLowerCase() !== name) {
                            throw new Error(
                                `Student ID conflict: ${student.name}`
                            );
                        }

                        continue;
                    }

                    if (sameName) {
                        throw new Error(
                            `Student name conflict: ${student.name}`
                        );
                    }

                    const newStudent = {
                        id: student.id,
                        name: student.name.trim(),
                        active: student.active !== false
                    };

                    studentStore.add(newStudent);

                    studentsById.set(id, newStudent);
                    studentsByName.set(name, newStudent);
                    studentsAdded++;
                }

                // Add only new attendance dates
                const existingDates = new Set(
                    existingRecords.map(record => record.date)
                );

                for (const record of records) {
                    if (existingDates.has(record.date)) {
                        recordsSkipped++;
                        continue;
                    }

                    attendanceStore.add(record);
                    existingDates.add(record.date);
                    recordsAdded++;
                }

            } catch (error) {
                failure = error;
                transaction.abort();
            }
        }

        studentsRequest.onsuccess = () => {
            studentsLoaded = true;
            processRestore();
        };

        attendanceRequest.onsuccess = () => {
            attendanceLoaded = true;
            processRestore();
        };

        studentsRequest.onerror = () => {
            failure = studentsRequest.error;
            transaction.abort();
        };

        attendanceRequest.onerror = () => {
            failure = attendanceRequest.error;
            transaction.abort();
        };

        transaction.oncomplete = () => {
            db.close();

            resolve({
                studentsAdded,
                added: recordsAdded,
                skipped: recordsSkipped
            });
        };

        transaction.onerror = () => {
            db.close();
            reject(failure || transaction.error || new Error("Restore failed."));
        };

        transaction.onabort = () => {
            db.close();
            reject(failure || transaction.error || new Error("Restore was cancelled."));
        };
    });
}
