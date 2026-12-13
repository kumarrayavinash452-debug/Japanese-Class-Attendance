
const DB_NAME = "JapaneseAttendanceDB";
const ATTENDANCE_STORE = "attendance";
const STUDENT_STORE = "students";
const DB_VERSION = 4;

// Official student names from your shared list
const studentNames = [
    "ASAWARI BANDU THAKRE",
    "ASHLESHA SAGAR DHOPEKAR",
    "AYUSH ANIL WAGHMARE",
    "HIMANSHU PRAKASH GAVHALE",
    "JANVHI GEJRAJ MORASKAR",
    "KANISHKA KAMALAKAR GANVIR",
    "KARTIK SANTOSH NAGRE",
    "MANASVI TUKARAM ZADE",
    "NIDHI BHASKAR DUDHALKAR",
    "RATNAMALA SANJAY SHIROLE",
    "SANIYA SHRINIWAS RANGU",
    "ATHARVA PRAMODKUMAR JAMBHULKAR",
    "CHANDANI DILIP MADAVI",
    "HARSHADA VINOD SATOKAR",
    "HIMANSHU SUBHASH DHOTE",
    "PALLAVI CHAKRADHAR DALVI",
    "ANUSHRI RUKESH DABHEKAR",
    "AYUSH DILIP SURADKAR",
    "DIPANSHU NANDKISHOR DERKAR",
    "ESHVAR SADASHIV KOKARE",
    "HIMANSHU SANJAY SAYAM",
    "LOKESH KUMAR CHAVHAN",
    "ONKAR KRISHNA INGLE",
    "RAJ PRASHANT MATE",
    "RUTIKA VIJAY FALKE",
    "SAMYAK JITENDRA SUDAME",
    "SANI MANOHARRAO ROHANE",
    "TAMANNA RAVI RAKSEL",
    "YAMINI RAHUL DEULKAR",
    "ANIKET OMPRAKASH ZADE",
    "ANSHUL YASHWANT KANDHARKAR",
    "ANUSHKA TEJRAM DATEY",
    "ATHARVA VISHNU WALKATE",
    "DIYA SUDHAKAR MESHRAM",
    "JANAVI ANKUSH MADAVI",
    "KRISHNA NANDKISHOR KALE",
    "KRUTIKA CHANDU KATKADE",
    "KRUTIKA SHIVSAJAN MOHARKAR",
    "MANALI SANJAY KALPATE",
    "NITTYA BHASKAR NANNAWAR",
    "PRAJAKTA BALKRUSHNA GUJAR",
    "PRASHIL NANDU CHICHMALKAR",
    "RUCHITA UMESH SAKHARKAR",
    "RUTUJA DHARMKIRTI SOGE",
    "SAINATH MAROTRAO DESHMUKH",
    "SHRAVASTI SHASHIKANT MATEY",
    "UJWALA VINADHAR ASATKAR",
    "UMANG SACHIN BHAVASAR",
    "YOGESH VINANATH KHADE",
    "BHAVESH RAJU DAHIWALE",
    "BHAVESH SHARAD PATIL",
    "GUNJAN ANIL MHAISKAR",
    "HITESH DEVIDAS DEULKAR",
    "LAVANYA JAGAN MHASKE",
    "RIYA BHUSHAN WANKHEDE",
    "SARTHAK RAJENDRA GANGREDDIWAR",
    "UTKARSH RAJU CHIDE",
    "YASH SHRAVAN BELSARE",
    "YOGINI RAGHUNATH KARPATE",
    "BHAGYASHREE PRABHAKAR NAGPURE",
    "KRISH RAM SHENDE",
    "AKANKASHA AMIT GEDAM",
    "AMAN SHANKAR BARDE",
    "CHANDANA SUNIL DONGARE",
    "DEVYANI AJAY PATIL",
    "DEVYANI PRAKASH PORATE",
    "HARSHAL DEVANAND WANKHEDE",
    "HITESH SHAMRAO KOLHE",
    "MAHI VIRENDRA BAGDE",
    "MANISHA KAILASH RATHOD",
    "MANTHAN NAGANAND WAGHMARE",
    "MONIKA BABLU RATHOD",
    "PAWAN SANJAY NERKAR",
    "PRIYANSHI PARSHURAM WAGHMARE",
    "RANU NARESH KADU",
    "SARTHAK DINESH CHUDE",
    "TANVI SANJU TAMBE",
    "TAPASYA ZUNJARRAO DESHMUKH",
    "YAMINI SANJAY RAMTEKE",
    "RAMESHWAR GANESH SHINDE",
    "SEJAL ANAND PATEL",
    "SHUBHAM SANJAY KHOBARWAR",
    "NINAD SHASHIKANT NAGPURKAR",
    "PARTH ANAND MIRASHE",
    "SHEIKH MOHAMMAD KASHIF",
    "SHRUTI SACHIN RAJANKAR",
    "THARUP MORESHWAR KURVE",
    "VANCHITA SHILVARDHAN GANVIR",
    "GAYATRI PRAKASH WANKHADE",
    "MAITHILI MAHESH WARGANTIWAR",
    "MAYURI GOPICHAND RINAYAT",
    "MRUDUL SANJAYRAO PISE",
    "SHALINI DODKUJI THUSE",
    "VISARAM WALTHARE SHRAWAN",
    "BHAVANA SANJAY SATPUTE",
    "RUSHIKET KRISHNA HAJARE",
    "SAMIKSHA KISHOR TEKAM",
    "DHANESHWARI LAKSHMAN BUDHE",
    "SAMIKSHA LOKESH SARVE",
    "SAMTA SIDHARTH MENDHE",
    "SANSKRUTI RAJESH BHARAMBE",
    "SHWETA AJAY WAGHMARE",
    "UTKARSH JITENDRA DUBEY",
    "YASH PRAMOD CHAPEKAR",
    "YASH RAJESH BARDE",
    "OM RAJESH KATORE",
    "ANSHUL AJAY RANGARI",
    "DARSHANA ANIL JADHAO",
    "SUBODH SUDHIR LOKHANDE",
    "DEVENDRA SUDHIR LANDE",
    "PARI GAJANAN CHAKKARWAR",
    "PRATIKSHA RAJESHWAR PILLEWAN",
    "SHRIKANT PAWADE MAYANK",
    "VASHISHTH SHARAD KHODE",
    "GAURAV SHESHRAO PATIL",
    "SAVIDHAN BABAN DHALE",
    "SIDDHANT JAYPRAKASH GEDAM",
    "SUMEDHA SHESHRAO KARDBHJANE",
    "DIYA HITESH GOKULDAS",
    "SAKSHI LILADHAR THAWARI",
    "SHRAWANI VIJAY WATEKAR",
    "SANGAM DNYANESHWAR JAYBHAYE",
    "MANJUSHA VISHWANATH BENDE",
    "DIVYA PRAVIN JAYAJE"
];

// Verify the official roster count
if (studentNames.length !== 124) {
    throw new Error(
        `Roster count error: Expected 124 students, found ${studentNames.length}`
    );
}

// Automatically sort names alphabetically
const sortedStudentNames = [...studentNames].sort((a, b) =>
    a.localeCompare(b, "en", { sensitivity: "base" })
);

// Create student objects with IDs
const defaultStudents = sortedStudentNames.map((name, index) => ({
    id: index + 1,
    name,
    active: true
}));

function openDatabase() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = (event) => {
            const db = event.target.result;
            const transaction = event.target.transaction;

            let studentStore;
            let attendanceStore;

            if (!db.objectStoreNames.contains(STUDENT_STORE)) {
                studentStore = db.createObjectStore(STUDENT_STORE, {
                    keyPath: "id"
                });
            } else {
                studentStore = transaction.objectStore(STUDENT_STORE);
            }

            if (!db.objectStoreNames.contains(ATTENDANCE_STORE)) {
                attendanceStore = db.createObjectStore(ATTENDANCE_STORE, {
                    keyPath: "date"
                });
            } else {
                attendanceStore = transaction.objectStore(ATTENDANCE_STORE);
            }

            // Remove old testing students and attendance records
            // and insert the official 124-student roster.
            if (event.oldVersion < DB_VERSION) {
                studentStore.clear();
                attendanceStore.clear();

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
                            throw new Error(`Student ID conflict: ${student.name}`);
                        }

                        continue;
                    }

                    if (sameName) {
                        throw new Error(`Student name conflict: ${student.name}`);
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
