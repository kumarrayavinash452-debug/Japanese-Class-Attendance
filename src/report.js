
import ExcelJS from "exceljs";
import { getAllAttendance } from "./database.js";
import { students } from "./main.js";

const exportButton = document.getElementById("export-excel-btn");

const EXCEL_ROW_LIMIT = 1048576;

exportButton.addEventListener("click", async () => {
    try {
        exportButton.disabled = true;
        exportButton.textContent = "Preparing Excel...";

        const records = await getAllAttendance();

        if (records.length === 0) {
            alert("No attendance records available.");
            return;
        }

        // Oldest date first
        records.sort((a, b) => a.date.localeCompare(b.date));

        const workbook = new ExcelJS.Workbook();

        workbook.creator = "Japanese Class Attendance";
        workbook.created = new Date();

        let sheetNumber = 1;

        function createSheet() {
            const sheet = workbook.addWorksheet(
                `Attendance ${sheetNumber++}`
            );

            sheet.columns = [
                { width: 30 },
                { width: 22 },
                { width: 18 },
                { width: 15 }
            ];

            return sheet;
        }

        let sheet = createSheet();

        function addNewSheet() {
            sheet = createSheet();
        }

        function addDateBlock(record) {
            const attendance = record.attendance || {};

            // Use the student list saved with that date.
            // Fall back to current students if no snapshot exists.
            const roster =
                Array.isArray(record.students) && record.students.length > 0
                    ? record.students
                    : students;

            const dateParts = record.date.split("-");

            const formattedDate = new Date(
                Number(dateParts[0]),
                Number(dateParts[1]) - 1,
                Number(dateParts[2])
            ).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "long",
                year: "numeric"
            });

            // 1 date heading + 1 table heading + student rows + 1 blank row
            const requiredRows = roster.length + 3;

            // Move the complete date block to the next sheet
            // if it cannot fit on the current sheet.
            if (sheet.rowCount + requiredRows > EXCEL_ROW_LIMIT) {
                addNewSheet();
            }

            // Date heading
            const dateRow = sheet.addRow([
                `Attendance Date: ${formattedDate}`
            ]);

            dateRow.font = {
                bold: true,
                size: 13,
                color: { argb: "FFFFFFFF" }
            };

            dateRow.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FF263F59" }
            };

            dateRow.height = 28;

            sheet.mergeCells(
                dateRow.number,
                1,
                dateRow.number,
                4
            );

            dateRow.alignment = {
                horizontal: "center",
                vertical: "middle"
            };

            // Table headings
            const headerRow = sheet.addRow([
                "Student Name",
                "Attendance",
                "Branch",
                "Section"
            ]);

            headerRow.font = {
                bold: true,
                color: { argb: "FFFFFFFF" }
            };

            headerRow.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FF4472C4" }
            };

            headerRow.alignment = {
                horizontal: "center",
                vertical: "middle"
            };

            // Student attendance
            roster.forEach(student => {
                const status = attendance[student.id];

                const row = sheet.addRow([
                    student.name,
                    status === "P"
                        ? "Present"
                        : status === "A"
                            ? "Absent"
                            : "Not Marked",
                    student.branch || "",
                    student.section || ""
                ]);

                row.alignment = {
                    horizontal: "center",
                    vertical: "middle"
                };

                row.getCell(2).font = {
                    bold: true,
                    color: {
                        argb:
                            status === "P"
                                ? "FF15803D"
                                : status === "A"
                                    ? "FFDC2626"
                                    : "FF666666"
                    }
                };

                row.eachCell(cell => {
                    cell.border = {
                        bottom: {
                            style: "thin",
                            color: { argb: "FFE1E5E9" }
                        }
                    };
                });
            });

            // Empty row between dates
            sheet.addRow([]);
        }

        // Add every saved date separately
        records.forEach(record => {
            addDateBlock(record);
        });

        // Freeze top row
        // No filters because this sheet contains separate date blocks.
        workbook.eachSheet(currentSheet => {
            currentSheet.views = [
                { state: "frozen", ySplit: 0 }
            ];
        });

        // Generate Excel
        const buffer = await workbook.xlsx.writeBuffer();

        const blob = new Blob([buffer], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        });

        const url = URL.createObjectURL(blob);

        const today = new Date();

        const fileDate = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, "0"),
            String(today.getDate()).padStart(2, "0")
        ].join("-");

        const link = document.createElement("a");

        link.href = url;
        link.download =
            `Japanese-Attendance-Report-${fileDate}.xlsx`;

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => {
            URL.revokeObjectURL(url);
        }, 1000);

        alert(
            `Excel report downloaded successfully!\n\n` +
            `Total attendance days: ${records.length}\n` +
            `Total Excel sheets: ${sheetNumber - 1}`
        );

    } catch (error) {
        console.error("Excel export error:", error);

        alert(
            "Excel report could not be generated. Please try again."
        );

    } finally {
        exportButton.disabled = false;
        exportButton.textContent = "Export Excel Report";
    }
});
