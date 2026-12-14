import "./style.css";

import {
    saveAttendance,
    getAttendance,
    getAllAttendance,
    getAllStudents,
    addStudent
} from "./database.js";

// =====================================
// STUDENT AND ATTENDANCE DATA
// =====================================

export let students = [];

let attendance = {};

const studentList = document.getElementById("student-list");
const historyList = document.getElementById("history-list");

// =====================================
// DATE FUNCTIONS
// =====================================

function getTodayDate() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

const todayDate = getTodayDate();

document.getElementById("today-date").textContent =
    new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });

function formatHistoryDate(dateString) {
    const date = new Date(dateString + "T00:00:00");

    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });
}

function formatHistoryMonth(dateString) {
    const date = new Date(dateString + "T00:00:00");

    return date.toLocaleDateString("en-GB", {
        month: "long",
        year: "numeric"
    });
}

// =====================================
// SOFT MECHANICAL TICK SOUND
// =====================================

let audioContext;

function playTapSound() {
    try {
        if (!audioContext) {
            const AudioContextClass =
                window.AudioContext || window.webkitAudioContext;

            audioContext = new AudioContextClass();
        }

        if (audioContext.state === "suspended") {
            audioContext.resume();
        }

        const now = audioContext.currentTime;

        const bufferSize =
            Math.floor(audioContext.sampleRate * 0.035);

        const buffer = audioContext.createBuffer(
            1,
            bufferSize,
            audioContext.sampleRate
        );

        const data = buffer.getChannelData(0);

        for (let i = 0; i < bufferSize; i++) {
            const fade = 1 - i / bufferSize;

            data[i] =
                (Math.random() * 2 - 1) *
                Math.pow(fade, 3);
        }

        const source = audioContext.createBufferSource();
        const gain = audioContext.createGain();

        source.buffer = buffer;

        gain.gain.setValueAtTime(0.22, now);

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            now + 0.035
        );

        source.connect(gain);
        gain.connect(audioContext.destination);

        source.start(now);

    } catch (error) {
        console.error("Sound error:", error);
    }
}

// =====================================
// ADD STUDENT INTERFACE
// =====================================

function createStudentManagement() {

    const attendanceSection =
        document.querySelector(".attendance-section");

    const sectionHeader =
        attendanceSection.querySelector(".section-header");

    const panel = document.createElement("div");

    panel.className = "student-management";

    panel.innerHTML = `
        <h3>Add New Student</h3>

        <form id="add-student-form" class="student-add-form">

            <input
                type="text"
                id="new-student-name"
                placeholder="Enter student name"
                maxlength="60"
                required
            >

            <select id="new-student-branch" required>
                <option value="">Select Branch</option>
                <option value="CSE">CSE</option>
                <option value="AIML">AIML</option>
                <option value="IT">IT</option>
                <option value="DS">DS</option>
                <option value="ME">ME</option>
                <option value="AE">AE</option>
                <option value="CE">CE</option>
                <option value="ECE">ECE</option>
                <option value="EE">EE</option>
                <option value="BT">BT</option>
            </select>

            <select id="new-student-section" required>
                <option value="">Select Section</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
                <option value="E">E</option>
                <option value="F">F</option>
                <option value="G">G</option>
                <option value="H">H</option>
                <option value="I">I</option>
                <option value="J">J</option>
                <option value="K">K</option>
                <option value="L">L</option>
                <option value="M">M</option>
                <option value="N">N</option>
                <option value="O">O</option>
                <option value="P">P</option>
                <option value="Q">Q</option>
            </select>

            <button type="submit" id="add-student-btn">
                Add Student
            </button>

        </form>

        <p id="add-student-status" role="status"></p>
    `;

    sectionHeader.insertAdjacentElement("afterend", panel);

    const form = document.getElementById("add-student-form");

    const nameInput =
        document.getElementById("new-student-name");

    const branchInput =
        document.getElementById("new-student-branch");

    const sectionInput =
        document.getElementById("new-student-section");

    const addButton =
        document.getElementById("add-student-btn");

    const status =
        document.getElementById("add-student-status");

    form.addEventListener("submit", async (event) => {

        event.preventDefault();

        const name = nameInput.value.trim();
        const branch = branchInput.value;
        const section = sectionInput.value;

        if (!name || !branch || !section) {
            status.textContent =
                "Please enter name, branch and section.";

            return;
        }

        addButton.disabled = true;
        addButton.textContent = "Adding...";

        try {

            const newStudent =
                await addStudent(name, branch, section);

            students.push(newStudent);

            students.sort((a, b) =>
                a.name.localeCompare(b.name)
            );

            renderStudents();
            updateCounts();

            nameInput.value = "";
            branchInput.value = "";
            sectionInput.value = "";

            status.textContent =
                `${newStudent.name} added successfully!`;

        } catch (error) {

            status.textContent =
                error.message || "Could not add student.";

        } finally {

            addButton.disabled = false;
            addButton.textContent = "Add Student";
        }
    });
}

// =====================================
// RENDER STUDENT LIST
// =====================================

function renderStudents() {

    studentList.innerHTML = "";

    const sortedStudents = [...students].sort((a, b) =>
        a.name.localeCompare(b.name)
    );

    sortedStudents.forEach((student) => {

        const row = document.createElement("div");

        row.className = "student-row";

        row.innerHTML = `
            <div class="student-info">
                <span class="student-number"></span>
                <span class="student-name"></span>
            </div>

            <div class="attendance-buttons">
                <button
                    type="button"
                    class="present-btn"
                    data-id="${student.id}">
                    P
                </button>

                <button
                    type="button"
                    class="absent-btn"
                    data-id="${student.id}">
                    A
                </button>
            </div>
        `;

        row.querySelector(".student-number").textContent =
            student.id;

        row.querySelector(".student-name").textContent =
            student.name;

        studentList.appendChild(row);

        updateButtonStyles(student.id);
    });
}

// =====================================
// UPDATE ATTENDANCE COUNTS
// =====================================

function updateCounts() {

    const presentCount = Object.values(attendance)
        .filter(status => status === "P").length;

    const absentCount = Object.values(attendance)
        .filter(status => status === "A").length;

    document.getElementById("total-students").textContent =
        students.length;

    document.getElementById("present-count").textContent =
        presentCount;

    document.getElementById("absent-count").textContent =
        absentCount;
}

// =====================================
// UPDATE P/A BUTTON STYLES
// =====================================

function updateButtonStyles(studentId) {

    const presentButton = studentList.querySelector(
        `.present-btn[data-id="${studentId}"]`
    );

    const absentButton = studentList.querySelector(
        `.absent-btn[data-id="${studentId}"]`
    );

    if (!presentButton || !absentButton) return;

    presentButton.classList.toggle(
        "selected",
        attendance[studentId] === "P"
    );

    absentButton.classList.toggle(
        "selected",
        attendance[studentId] === "A"
    );
}

// =====================================
// ATTENDANCE HISTORY
// =====================================

async function renderHistory() {

    historyList.innerHTML = "";

    try {

        const records = await getAllAttendance();

        if (records.length === 0) {

            historyList.className = "history-empty";

            historyList.textContent =
                "No attendance records available yet.";

            return;
        }

        historyList.className = "";

        records.sort((a, b) =>
            b.date.localeCompare(a.date)
        );

        const monthlyRecords = {};

        records.forEach(record => {

            const monthKey = record.date.substring(0, 7);

            if (!monthlyRecords[monthKey]) {
                monthlyRecords[monthKey] = [];
            }

            monthlyRecords[monthKey].push(record);
        });

        Object.entries(monthlyRecords).forEach(
            ([monthKey, monthRecords]) => {

                const monthSection =
                    document.createElement("div");

                monthSection.className = "history-month";

                const monthHeading =
                    document.createElement("div");

                monthHeading.className = "month-heading";

                const monthTitle =
                    document.createElement("h3");

                monthTitle.textContent =
                    formatHistoryMonth(monthKey + "-01");

                const recordBadge =
                    document.createElement("span");

                recordBadge.className = "record-badge";

                recordBadge.textContent =
                    `${monthRecords.length} Records`;

                monthHeading.append(monthTitle, recordBadge);

                monthSection.appendChild(monthHeading);

                monthRecords.forEach(record => {

                    const recordAttendance =
                        record.attendance || {};

                    const recordStudents =
                        record.students || [];

                    const presentCount =
                        Object.values(recordAttendance)
                            .filter(status => status === "P").length;

                    const absentCount =
                        Object.values(recordAttendance)
                            .filter(status => status === "A").length;

                    const markedCount =
                        presentCount + absentCount;

                    const total = recordStudents.length;

                    const presentWidth = total > 0
                        ? (presentCount / total) * 100
                        : 0;

                    const absentWidth = total > 0
                        ? (absentCount / total) * 100
                        : 0;

                    const card =
                        document.createElement("div");

                    card.className = "history-card";

                    const dateHeading =
                        document.createElement("h3");

                    dateHeading.className = "history-date";

                    dateHeading.textContent =
                        formatHistoryDate(record.date);

                    const counts =
                        document.createElement("div");

                    counts.className = "history-counts";

                    const presentText =
                        document.createElement("span");

                    presentText.className = "history-present";

                    presentText.textContent =
                        `${presentCount} Present`;

                    const absentText =
                        document.createElement("span");

                    absentText.className = "history-absent";

                    absentText.textContent =
                        `${absentCount} Absent`;

                    counts.append(presentText, absentText);

                    const progress =
                        document.createElement("div");

                    progress.className = "history-progress";

                    const presentBar =
                        document.createElement("div");

                    presentBar.className =
                        "history-progress-present";

                    presentBar.style.width =
                        `${presentWidth}%`;

                    const absentBar =
                        document.createElement("div");

                    absentBar.className =
                        "history-progress-absent";

                    absentBar.style.width =
                        `${absentWidth}%`;

                    progress.append(presentBar, absentBar);

                    const totalText =
                        document.createElement("p");

                    totalText.className = "history-total";

                    totalText.textContent =
                        `${markedCount} marked out of ${total} students`;

                    const toggleButton =
                        document.createElement("button");

                    toggleButton.type = "button";
                    toggleButton.className = "history-toggle";

                    toggleButton.textContent =
                        "View Student Details ↓";

                    const details =
                        document.createElement("div");

                    details.className = "history-details";

                    details.hidden = true;

                    toggleButton.addEventListener("click", () => {

                        details.hidden = !details.hidden;

                        toggleButton.textContent = details.hidden
                            ? "View Student Details ↓"
                            : "Hide Student Details ↑";

                        if (!details.dataset.loaded) {

                            recordStudents.forEach(student => {

                                const studentRow =
                                    document.createElement("div");

                                studentRow.className =
                                    "history-student-row";

                                const name =
                                    document.createElement("span");

                                name.textContent = student.name;

                                const result =
                                    document.createElement("strong");

                                const status =
                                    recordAttendance[student.id];

                                result.textContent =
                                    status === "P"
                                        ? "Present"
                                        : status === "A"
                                            ? "Absent"
                                            : "Not marked";

                                result.className =
                                    status === "P"
                                        ? "history-present"
                                        : status === "A"
                                            ? "history-absent"
                                            : "";

                                studentRow.append(name, result);

                                details.appendChild(studentRow);
                            });

                            details.dataset.loaded = "true";
                        }
                    });

                    card.append(
                        dateHeading,
                        counts,
                        progress,
                        totalText,
                        toggleButton,
                        details
                    );

                    monthSection.appendChild(card);
                });

                historyList.appendChild(monthSection);
            }
        );

    } catch (error) {

        console.error("History loading error:", error);

        historyList.className = "history-empty";

        historyList.textContent =
            "Unable to load attendance history.";
    }
}

// =====================================
// FAST ATTENDANCE SAVING
// =====================================

let saveQueue = Promise.resolve();

let historyRefreshTimer;

// =====================================
// HANDLE ATTENDANCE BUTTON CLICKS
// =====================================

studentList.addEventListener("click", (event) => {

    const button = event.target.closest("button");

    if (!button) return;

    const studentId = Number(button.dataset.id);

    if (!students.some(student => student.id === studentId)) {
        return;
    }

    let newStatus;

    if (button.classList.contains("present-btn")) {

        newStatus = "P";

    } else if (button.classList.contains("absent-btn")) {

        newStatus = "A";

    } else {

        return;
    }

    // Update UI immediately
    attendance[studentId] = newStatus;

    updateButtonStyles(studentId);
    updateCounts();

    // Play soft tick sound
    playTapSound();

    // Take separate snapshots
    const attendanceSnapshot = { ...attendance };

    const rosterSnapshot = students.map(student => ({
        id: student.id,
        name: student.name,
        branch: student.branch || "",
        section: student.section || ""
    }));

    // Save in background, in sequence
    saveQueue = saveQueue
        .then(() => {

            return saveAttendance(
                todayDate,
                attendanceSnapshot,
                rosterSnapshot
            );

        })
        .catch(error => {

            console.error(
                "Could not save attendance:",
                error
            );

            alert(
                "Attendance could not be saved. Please try again."
            );
        });

    // Refresh history after clicks settle
    clearTimeout(historyRefreshTimer);

    historyRefreshTimer = setTimeout(async () => {

        await saveQueue;
        await renderHistory();

    }, 350);
});

// =====================================
// SUBMIT ATTENDANCE
// =====================================

document.getElementById("submit-btn").addEventListener(
    "click",
    () => {

        const markedCount = Object.keys(attendance).length;

        if (markedCount !== students.length) {

            alert(
                "Please mark attendance for every student."
            );

            return;
        }

        alert("Today's attendance is complete!");
    }
);

// =====================================
// START APPLICATION
// =====================================

async function startApp() {

    try {

        const databaseStudents = await getAllStudents();

        students = databaseStudents.filter(
            student => student.active !== false
        );

        students.sort((a, b) =>
            a.name.localeCompare(b.name)
        );

        attendance = await getAttendance(todayDate);

        createStudentManagement();

        renderStudents();

        updateCounts();

        await renderHistory();

    } catch (error) {

        console.error("Database error:", error);

        alert(
            "Unable to load attendance data. Please check the database."
        );
    }
}

// Start application
startApp();

// =====================================
// REGISTER SERVICE WORKER
// =====================================

if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker
            .register("./service-worker.js")

            .then(() => {

                console.log(
                    "Service Worker registered successfully!"
                );

            })

            .catch((error) => {

                console.error(
                    "Service Worker registration failed:",
                    error
                );
            });
    });
}