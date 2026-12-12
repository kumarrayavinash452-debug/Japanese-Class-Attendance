
import { restoreBackupData } from "./database.js";

const backupInput = document.getElementById("backup-file");
const restoreStatus = document.getElementById("restore-status");

function showStatus(message) {
    restoreStatus.textContent = message;
}

function validateBackup(data) {
    if (
        data.appName !== "Japanese Class Attendance" ||
        data.formatVersion !== 1 ||
        !Array.isArray(data.students) ||
        !Array.isArray(data.attendanceRecords)
    ) {
        throw new Error("This is not a valid attendance backup file.");
    }

    const studentIds = new Set();
    const studentNames = new Set();

    // Validate students
    for (const student of data.students) {
        if (
            !student ||
            !Number.isInteger(student.id) ||
            student.id < 1 ||
            typeof student.name !== "string" ||
            !student.name.trim()
        ) {
            throw new Error("Backup contains invalid student information.");
        }

        const id = String(student.id);
        const name = student.name.trim().toLowerCase();

        if (studentIds.has(id) || studentNames.has(name)) {
            throw new Error("Backup contains duplicate students.");
        }

        studentIds.add(id);
        studentNames.add(name);
    }

    const dates = new Set();

    // Validate attendance records
    for (const record of data.attendanceRecords) {
        if (
            !record ||
            typeof record.date !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(record.date) ||
            !record.attendance ||
            typeof record.attendance !== "object" ||
            Array.isArray(record.attendance)
        ) {
            throw new Error("Backup contains an invalid attendance record.");
        }

        const parsedDate = new Date(`${record.date}T00:00:00Z`);

        if (
            Number.isNaN(parsedDate.getTime()) ||
            parsedDate.toISOString().slice(0, 10) !== record.date
        ) {
            throw new Error("Backup contains an invalid date.");
        }

        if (dates.has(record.date)) {
            throw new Error("Backup contains duplicate dates.");
        }

        dates.add(record.date);

        for (const [studentId, status] of Object.entries(record.attendance)) {
            if (!studentIds.has(studentId) || !["P", "A"].includes(status)) {
                throw new Error("Backup contains invalid student attendance data.");
            }
        }
    }
}

backupInput.addEventListener("change", async () => {
    const file = backupInput.files[0];

    if (!file) return;

    try {
        showStatus("Checking backup file...");

        const fileText = await file.text();
        const backupData = JSON.parse(fileText);

        validateBackup(backupData);

        const message =
            `Backup contains ${backupData.students.length} students and ` +
            `${backupData.attendanceRecords.length} attendance dates.\n\n` +
            `Missing students will be added.\n` +
            `Existing students will be kept.\n` +
            `Existing attendance dates will be skipped.\n` +
            `Existing attendance will not be overwritten.\n\n` +
            `Continue?`;

        if (!window.confirm(message)) {
            showStatus("Restore cancelled. Your existing data is unchanged.");
            return;
        }

        showStatus("Restoring students and attendance...");

        const result = await restoreBackupData(
            backupData.students,
            backupData.attendanceRecords
        );

        showStatus(
            `Restore complete! Students added: ${result.studentsAdded}, ` +
            `dates added: ${result.added}, dates skipped: ${result.skipped}.`
        );

        alert(
            `Restore complete!\n\n` +
            `Students added: ${result.studentsAdded}\n` +
            `Attendance dates added: ${result.added}\n` +
            `Existing dates skipped: ${result.skipped}`
        );

        window.location.reload();

    } catch (error) {
        console.error("Restore error:", error);

        showStatus(error.message || "Could not restore this backup.");
        alert(error.message || "Could not restore this backup.");

    } finally {
        backupInput.value = "";
    }
});
