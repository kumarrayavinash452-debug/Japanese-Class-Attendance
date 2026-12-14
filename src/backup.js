
import { getAllAttendance } from "./database.js";
import { students } from "./main.js";

const backupButton = document.getElementById("backup-btn");

backupButton.addEventListener("click", async () => {
    try {
        backupButton.disabled = true;
        backupButton.textContent = "Preparing Backup...";

        // Get all saved attendance records
        const records = await getAllAttendance();

        // Preserve complete student details
        const studentBackup = students.map(student => ({
            id: student.id,
            name: student.name,
            branch: student.branch || "",
            section: student.section || "",
            active: student.active
        }));

        // Create complete backup data
        const backupData = {
            appName: "Japanese Class Attendance",
            formatVersion: 1,
            exportedAt: new Date().toISOString(),

            students: studentBackup,

            attendanceRecords: records
        };

        // Convert data into JSON
        const jsonData = JSON.stringify(
            backupData,
            null,
            4
        );

        // Create downloadable file
        const blob = new Blob(
            [jsonData],
            { type: "application/json" }
        );

        const url = URL.createObjectURL(blob);

        // Generate filename
        const today = new Date();
        const date = today.toISOString().split("T")[0];

        const link = document.createElement("a");

        link.href = url;
        link.download = `Japanese-Attendance-Backup-${date}.json`;

        document.body.appendChild(link);

        link.click();

        link.remove();

        URL.revokeObjectURL(url);

        alert(
            `Backup created successfully!\n${records.length} attendance records exported.`
        );

    } catch (error) {
        console.error("Backup error:", error);

        alert(
            "Backup could not be created. Please try again."
        );

    } finally {
        backupButton.disabled = false;
        backupButton.textContent = "Download Backup";
    }
});
