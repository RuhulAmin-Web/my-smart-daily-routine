const buttons = document.querySelectorAll(".days button");

const todayHeading = document.getElementById("todayHeading");
const taskList = document.getElementById("taskList");

// Get today's day in Bangladesh
const today = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: "Asia/Dhaka"
}).format(new Date());

// Special tasks for each day
const weeklyPlan = {
    Saturday: {
        extra: "Claude Basic & Prompt Engineering"
    },
    Sunday: {
        extra: "Facebook Client Acquisition"
    },
    Monday: {
        extra: "Claude Memory & Projects"
    },
    Tuesday: {
        extra: "Facebook Client Communication"
    },
    Wednesday: {
        extra: "Claude AI Skills Practice"
    },
    Thursday: {
        extra: "DALIM Weekly Review"
    }
};

/* STEP 07 - Get date for the selected day */

function getDateKey(day) {
    const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Dhaka",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(new Date());

    const getPart = (type) => Number(
        parts.find(part => part.type === type).value
    );

    const date = new Date(Date.UTC(
        getPart("year"),
        getPart("month") - 1,
        getPart("day")
    ));

    const weekdays = [
        "Saturday", "Sunday", "Monday", "Tuesday",
        "Wednesday", "Thursday", "Friday"
    ];

    date.setUTCDate(
        date.getUTCDate() +
        weekdays.indexOf(day) -
        weekdays.indexOf(today)
    );

    return date.toISOString().slice(0, 10);
}

   // STEP 09 - Update daily progress

function updateProgress() {

    const checkboxes =
        taskList.querySelectorAll(".task-checkbox");

    const total = checkboxes.length;

    const completed =
        taskList.querySelectorAll(".task-checkbox:checked").length;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    const progressText =
        document.getElementById("progressText");

    const progressFill =
        document.getElementById("progressFill");

    const progressBar =
        document.getElementById("progressBar");

    progressText.textContent = total === 0
    ? "Rest Day - No tasks"
    : completed + "/" + total + " Completed - " + percentage + "%";

    progressFill.style.width = percentage + "%";

    progressBar.setAttribute(
        "aria-valuenow",
        String(percentage)
    );
}     








    function showRoutine(day) {

    // Highlight the selected button
    buttons.forEach(function(button) {
        button.classList.toggle(
            "active",
            button.textContent.trim() === day
        );
    });

    // Update the heading
    if (day === today) {
        todayHeading.textContent =
            "Today's Routine - " + day;
    } else {
        todayHeading.textContent =
            day + "'s Routine";
    }

    // Clear previous tasks
    taskList.innerHTML = "";

    // Friday is the weekly rest day
   if (day === "Friday") {
    taskList.textContent =
        "Weekly Rest Day - Family time and relaxation.";

    updateProgress();

    return;
}

    const plan = weeklyPlan[day];

    // Daily learning schedule
    const tasks = [
        {
            time: "8:15 AM - 8:45 AM",
            title: "English Buyer Practice",
            details: "5 buyer Q&As and 1 English reply."
        },
        {
            time: "12:15 PM - 1:15 PM",
            title: "Web Development Course",
            details: "HTML, CSS, JavaScript, Bootstrap and jQuery."
        },
       {
            time: "2:05 PM - 2:25 PM",
            title: "Portfolio & GitHub Practice",
            details: "Improve one section, fix one issue, or review GitHub changes."
        },
        {
            time: "4:10 PM - 4:50 PM",
            title: "Web Development Revision",
            details: "Coding practice, debugging and revision."
        },
        {
            time: "5:30 PM - 6:30 PM",
            title: "Professional Portfolio",
            details: "jQuery Class 31, responsive design and GitHub."
        },
        {
            time: "8:30 PM - 8:40 PM",
            title: "Gemini AI Content Business",
            details: "Complete one small content task."
        },
        {
            time: "8:40 PM - 9:00 PM",
            title: plan.extra,
            details: "Complete today's assigned activity."
        }
    ];

    // Display all tasks
   // Display all tasks with checkboxes
    // STEP 07 - Display and save daily tasks
    const dateKey = getDateKey(day);

    tasks.forEach(function(task) {

        const item = document.createElement("p");
        const heading = document.createElement("strong");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";

        // Unique storage key for each date and task
        const storageKey =
            "myRoutine_" + dateKey + "_" + task.time;

        // Restore previously completed task
        checkbox.checked =
            localStorage.getItem(storageKey) === "true";

        item.classList.toggle(
            "completed",
            checkbox.checked
        );

        heading.textContent =
            task.time + " - " + task.title;

        // Automatically save checkbox status
        checkbox.addEventListener("change", function() {

            localStorage.setItem(
                storageKey,
                String(checkbox.checked)
            );

            item.classList.toggle(
                "completed",
                checkbox.checked
            );

            updateProgress();
        });

        item.appendChild(checkbox);
        item.appendChild(heading);
        item.appendChild(document.createElement("br"));

        item.appendChild(
            document.createTextNode(task.details)
        );

        taskList.appendChild(item);
    });

}

// Manual day selection
buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        showRoutine(button.textContent.trim());
    });
});

// Automatically show today's routine
showRoutine(today);