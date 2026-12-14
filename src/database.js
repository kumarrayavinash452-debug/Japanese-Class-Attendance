
const DB_NAME = "JapaneseAttendanceDB";
const ATTENDANCE_STORE = "attendance";
const STUDENT_STORE = "students";
const DB_VERSION = 5;

// Official student names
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

// Official Branch and Section mapping
const studentDetails = {
    "ASAWARI BANDU THAKRE": { branch: "CSE", section: "D" },
    "ASHLESHA SAGAR DHOPEKAR": { branch: "CSE", section: "A" },
    "AYUSH ANIL WAGHMARE": { branch: "AIML", section: "A" },
    "HIMANSHU PRAKASH GAVHALE": { branch: "IT", section: "A" },
    "JANVHI GEJRAJ MORASKAR": { branch: "CSE", section: "A" },
    "KANISHKA KAMALAKAR GANVIR": { branch: "AIML", section: "A" },
    "KARTIK SANTOSH NAGRE": { branch: "IT", section: "A" },
    "MANASVI TUKARAM ZADE": { branch: "CSE", section: "A" },
    "NIDHI BHASKAR DUDHALKAR": { branch: "AIML", section: "A" },
    "RATNAMALA SANJAY SHIROLE": { branch: "CSE", section: "A" },
    "SANIYA SHRINIWAS RANGU": { branch: "CSE", section: "A" },
    "ATHARVA PRAMODKUMAR JAMBHULKAR": { branch: "CSE", section: "B" },
    "CHANDANI DILIP MADAVI": { branch: "AIML", section: "B" },
    "HARSHADA VINOD SATOKAR": { branch: "IT", section: "B" },
    "HIMANSHU SUBHASH DHOTE": { branch: "CSE", section: "B" },
    "PALLAVI CHAKRADHAR DALVI": { branch: "CSE", section: "B" },
    "ANUSHRI RUKESH DABHEKAR": { branch: "DS", section: "C" },
    "AYUSH DILIP SURADKAR": { branch: "CSE", section: "C" },
    "DIPANSHU NANDKISHOR DERKAR": { branch: "CSE", section: "C" },
    "ESHVAR SADASHIV KOKARE": { branch: "CSE", section: "C" },
    "HIMANSHU SANJAY SAYAM": { branch: "CSE", section: "C" },
    "LOKESH KUMAR CHAVHAN": { branch: "CSE", section: "C" },
    "ONKAR KRISHNA INGLE": { branch: "CSE", section: "C" },
    "RAJ PRASHANT MATE": { branch: "CSE", section: "C" },
    "RUTIKA VIJAY FALKE": { branch: "CSE", section: "C" },
    "SAMYAK JITENDRA SUDAME": { branch: "CSE", section: "C" },
    "SANI MANOHARRAO ROHANE": { branch: "CSE", section: "C" },
    "TAMANNA RAVI RAKSEL": { branch: "CSE", section: "C" },
    "YAMINI RAHUL DEULKAR": { branch: "CSE", section: "C" },
    "ANIKET OMPRAKASH ZADE": { branch: "CSE", section: "D" },
    "ANSHUL YASHWANT KANDHARKAR": { branch: "IT", section: "D" },
    "ANUSHKA TEJRAM DATEY": { branch: "CSE", section: "D" },
    "ATHARVA VISHNU WALKATE": { branch: "IT", section: "D" },
    "DIYA SUDHAKAR MESHRAM": { branch: "IT", section: "D" },
    "JANAVI ANKUSH MADAVI": { branch: "CSE", section: "D" },
    "KRISHNA NANDKISHOR KALE": { branch: "CSE", section: "D" },
    "KRUTIKA CHANDU KATKADE": { branch: "CSE", section: "D" },
    "KRUTIKA SHIVSAJAN MOHARKAR": { branch: "CSE", section: "D" },
    "MANALI SANJAY KALPATE": { branch: "CSE", section: "D" },
    "NITTYA BHASKAR NANNAWAR": { branch: "CSE", section: "D" },
    "PRAJAKTA BALKRUSHNA GUJAR": { branch: "CSE", section: "D" },
    "PRASHIL NANDU CHICHMALKAR": { branch: "IT", section: "D" },
    "RUCHITA UMESH SAKHARKAR": { branch: "DS", section: "D" },
    "RUTUJA DHARMKIRTI SOGE": { branch: "CSE", section: "D" },
    "SAINATH MAROTRAO DESHMUKH": { branch: "CSE", section: "D" },
    "SHRAVASTI SHASHIKANT MATEY": { branch: "CSE", section: "D" },
    "UJWALA VINADHAR ASATKAR": { branch: "CSE", section: "D" },
    "UMANG SACHIN BHAVASAR": { branch: "IT", section: "D" },
    "YOGESH VINANATH KHADE": { branch: "CSE", section: "D" },
    "BHAVESH RAJU DAHIWALE": { branch: "DS", section: "E" },
    "BHAVESH SHARAD PATIL": { branch: "DS", section: "E" },
    "GUNJAN ANIL MHAISKAR": { branch: "DS", section: "E" },
    "HITESH DEVIDAS DEULKAR": { branch: "IT", section: "E" },
    "LAVANYA JAGAN MHASKE": { branch: "DS", section: "E" },
    "RIYA BHUSHAN WANKHEDE": { branch: "DS", section: "E" },
    "SARTHAK RAJENDRA GANGREDDIWAR": { branch: "CSE", section: "E" },
    "UTKARSH RAJU CHIDE": { branch: "CSE", section: "E" },
    "YASH SHRAVAN BELSARE": { branch: "CSE", section: "E" },
    "YOGINI RAGHUNATH KARPATE": { branch: "CSE", section: "E" },
    "BHAGYASHREE PRABHAKAR NAGPURE": { branch: "DS", section: "F" },
    "KRISH RAM SHENDE": { branch: "CSE", section: "F" },
    "AKANKASHA AMIT GEDAM": { branch: "DS", section: "G" },
    "AMAN SHANKAR BARDE": { branch: "IT", section: "G" },
    "CHANDANA SUNIL DONGARE": { branch: "DS", section: "G" },
    "DEVYANI AJAY PATIL": { branch: "CSE", section: "G" },
    "DEVYANI PRAKASH PORATE": { branch: "IT", section: "G" },
    "HARSHAL DEVANAND WANKHEDE": { branch: "IT", section: "G" },
    "HITESH SHAMRAO KOLHE": { branch: "DS", section: "G" },
    "MAHI VIRENDRA BAGDE": { branch: "CSE", section: "G" },
    "MANISHA KAILASH RATHOD": { branch: "IT", section: "G" },
    "MANTHAN NAGANAND WAGHMARE": { branch: "IT", section: "G" },
    "MONIKA BABLU RATHOD": { branch: "IT", section: "G" },
    "PAWAN SANJAY NERKAR": { branch: "IT", section: "G" },
    "PRIYANSHI PARSHURAM WAGHMARE": { branch: "IT", section: "G" },
    "RANU NARESH KADU": { branch: "IT", section: "G" },
    "SARTHAK DINESH CHUDE": { branch: "IT", section: "G" },
    "TANVI SANJU TAMBE": { branch: "CSE", section: "G" },
    "TAPASYA ZUNJARRAO DESHMUKH": { branch: "IT", section: "G" },
    "YAMINI SANJAY RAMTEKE": { branch: "CSE", section: "G" },
    "RAMESHWAR GANESH SHINDE": { branch: "IT", section: "H" },
    "SEJAL ANAND PATEL": { branch: "IT", section: "H" },
    "SHUBHAM SANJAY KHOBARWAR": { branch: "CSE", section: "H" },
    "NINAD SHASHIKANT NAGPURKAR": { branch: "ME", section: "I" },
    "PARTH ANAND MIRASHE": { branch: "AE", section: "I" },
    "SHEIKH MOHAMMAD KASHIF": { branch: "AE", section: "I" },
    "SHRUTI SACHIN RAJANKAR": { branch: "AE", section: "I" },
    "THARUP MORESHWAR KURVE": { branch: "AE", section: "I" },
    "VANCHITA SHILVARDHAN GANVIR": { branch: "AE", section: "I" },
    "GAYATRI PRAKASH WANKHADE": { branch: "ME", section: "J" },
    "MAITHILI MAHESH WARGANTIWAR": { branch: "ME", section: "J" },
    "MAYURI GOPICHAND RINAYAT": { branch: "ME", section: "J" },
    "MRUDUL SANJAYRAO PISE": { branch: "ME", section: "J" },
    "SHALINI DODKUJI THUSE": { branch: "ME", section: "J" },
    "VISARAM WALTHARE SHRAWAN": { branch: "ME", section: "J" },
    "BHAVANA SANJAY SATPUTE": { branch: "ME", section: "K" },
    "RUSHIKET KRISHNA HAJARE": { branch: "CE", section: "K" },
    "SAMIKSHA KISHOR TEKAM": { branch: "CE", section: "K" },
    "DHANESHWARI LAKSHMAN BUDHE": { branch: "AE", section: "L" },
    "SAMIKSHA LOKESH SARVE": { branch: "AE", section: "L" },
    "SAMTA SIDHARTH MENDHE": { branch: "ME", section: "L" },
    "SANSKRUTI RAJESH BHARAMBE": { branch: "AE", section: "L" },
    "SHWETA AJAY WAGHMARE": { branch: "ME", section: "L" },
    "UTKARSH JITENDRA DUBEY": { branch: "ME", section: "L" },
    "YASH PRAMOD CHAPEKAR": { branch: "ME", section: "L" },
    "YASH RAJESH BARDE": { branch: "ME", section: "L" },
    "OM RAJESH KATORE": { branch: "ECE", section: "M" },
    "ANSHUL AJAY RANGARI": { branch: "EE", section: "N" },
    "DARSHANA ANIL JADHAO": { branch: "EE", section: "N" },
    "SUBODH SUDHIR LOKHANDE": { branch: "EE", section: "N" },
    "DEVENDRA SUDHIR LANDE": { branch: "EE", section: "O" },
    "PARI GAJANAN CHAKKARWAR": { branch: "ECE", section: "O" },
    "PRATIKSHA RAJESHWAR PILLEWAN": { branch: "ECE", section: "O" },
    "SHRIKANT PAWADE MAYANK": { branch: "ECE", section: "O" },
    "VASHISHTH SHARAD KHODE": { branch: "EE", section: "O" },
    "GAURAV SHESHRAO PATIL": { branch: "ECE", section: "P" },
    "SAVIDHAN BABAN DHALE": { branch: "ECE", section: "P" },
    "SIDDHANT JAYPRAKASH GEDAM": { branch: "ECE", section: "P" },
    "SUMEDHA SHESHRAO KARDBHJANE": { branch: "ECE", section: "P" },
    "DIYA HITESH GOKULDAS": { branch: "BT", section: "Q" },
    "SAKSHI LILADHAR THAWARI": { branch: "BT", section: "Q" },
    "SHRAWANI VIJAY WATEKAR": { branch: "BT", section: "Q" },
    "SANGAM DNYANESHWAR JAYBHAYE": { branch: "CSE", section: "C" },
    "MANJUSHA VISHWANATH BENDE": { branch: "DS", section: "F" },
    "DIVYA PRAVIN JAYAJE": { branch: "BT", section: "Q" }
};

// Check official roster count
if (studentNames.length !== 124) {
    throw new Error(
        `Roster count error: Expected 124 students, found ${studentNames.length}`
    );
}

// Sort names alphabetically
const sortedStudentNames = [...studentNames].sort((a, b) =>
    a.localeCompare(b, "en", { sensitivity: "base" })
);

// Create official student objects
const defaultStudents = sortedStudentNames.map((name, index) => {
    const normalizedName = name.trim().replace(/\s+/g, " ");
    const details = studentDetails[normalizedName];

    if (!details) {
        throw new Error(`Branch/Section not found for: ${name}`);
    }

    return {
        id: index + 1,
        name,
        branch: details.branch,
        section: details.section,
        active: true
    };
});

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

            // Reset local data when database version changes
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
export async function addStudent(name, branch, section) {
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
                branch: String(branch || "").trim(),
                section: String(section || "").trim(),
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

                // Old backup ID -> current database ID
                const idMapping = new Map();

                let nextId = existingStudents.reduce(
                    (max, student) => Math.max(max, student.id),
                    0
                ) + 1;

                // Match students by name first
                for (const student of backupStudents) {
                    const oldId = String(student.id);
                    const cleanName = student.name.trim();
                    const normalizedName = cleanName.toLowerCase();

                    const existingByName = studentsByName.get(normalizedName);

                    // Student already exists by name
                    if (existingByName) {
                        idMapping.set(oldId, existingByName.id);

                        // Fill only missing official Branch/Section
                        const official = studentDetails[cleanName.toUpperCase()];

                        if (official) {
                            const updatedStudent = {
                                ...existingByName,
                                branch: existingByName.branch || official.branch,
                                section: existingByName.section || official.section
                            };

                            if (
                                updatedStudent.branch !== existingByName.branch ||
                                updatedStudent.section !== existingByName.section
                            ) {
                                studentStore.put(updatedStudent);

                                studentsById.set(
                                    String(updatedStudent.id),
                                    updatedStudent
                                );

                                studentsByName.set(
                                    normalizedName,
                                    updatedStudent
                                );
                            }
                        }

                        continue;
                    }

                    // Student does not exist by name.
                    // Use old ID if available, otherwise generate a new ID.
                    let newId = student.id;

                    if (studentsById.has(String(newId))) {
                        while (studentsById.has(String(nextId))) {
                            nextId++;
                        }

                        newId = nextId;
                        nextId++;
                    }

                    const official = studentDetails[cleanName.toUpperCase()];

                    const newStudent = {
                        id: newId,
                        name: cleanName,
                        branch: String(
                            student.branch || official?.branch || ""
                        ).trim(),
                        section: String(
                            student.section || official?.section || ""
                        ).trim(),
                        active: student.active !== false
                    };

                    studentStore.add(newStudent);

                    studentsById.set(String(newId), newStudent);
                    studentsByName.set(normalizedName, newStudent);

                    idMapping.set(oldId, newId);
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

                    // Remap attendance IDs
                    const restoredAttendance = {};

                    for (const [oldId, status] of Object.entries(
                        record.attendance
                    )) {
                        const newId = idMapping.get(String(oldId));

                        if (newId === undefined) {
                            throw new Error(
                                `Could not match attendance student ID: ${oldId}`
                            );
                        }

                        restoredAttendance[newId] = status;
                    }

                    // Restore student snapshots with correct IDs/details
                    const restoredStudents = Array.isArray(record.students)
                        ? record.students.map(snapshot => {
                            const normalizedName = snapshot.name
                                .trim()
                                .toLowerCase();

                            const matchedStudent =
                                studentsByName.get(normalizedName);

                            if (!matchedStudent) {
                                throw new Error(
                                    `Could not match student: ${snapshot.name}`
                                );
                            }

                            const official =
                                studentDetails[matchedStudent.name.toUpperCase()];

                            return {
                                ...snapshot,
                                id: matchedStudent.id,
                                name: matchedStudent.name,
                                branch: String(
                                    snapshot.branch ||
                                    matchedStudent.branch ||
                                    official?.branch ||
                                    ""
                                ).trim(),
                                section: String(
                                    snapshot.section ||
                                    matchedStudent.section ||
                                    official?.section ||
                                    ""
                                ).trim()
                            };
                        })
                        : [];

                    const restoredRecord = {
                        ...record,
                        attendance: restoredAttendance,
                        students: restoredStudents
                    };

                    attendanceStore.add(restoredRecord);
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
            reject(
                failure ||
                transaction.error ||
                new Error("Restore failed.")
            );
        };

        transaction.onabort = () => {
            db.close();
            reject(
                failure ||
                transaction.error ||
                new Error("Restore was cancelled.")
            );
        };
    });
}
