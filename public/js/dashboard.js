//get data from the backend
async function loadDashboard(){
    try {
        const [tasksResponse, timeResponse, goalsResponse] = await Promise.all([
            fetch('/tasks'),
            fetch('/time-entries'),
            fetch('/goals'),
        ]);

        if(!tasksResponse.ok || !timeResponse.ok || !goalsResponse.ok){
            throw new Error('Could not load dashboard data');
        }

        const tasks = await tasksResponse.json();
        const timeEntries = await timeResponse.json();
        const goals = await goalsResponse.json();

        console.log('Tasks', tasks);
        console.log('Time entries', timeEntries);
        console.log('Goals', goals);

        //update summary cards
        document.getElementById('completed-task').textContent 
            = tasks.filter(task => task.completed).length;

        const today = new Date().toDateString();

        const minutesToday = timeEntries
            .filter(entry => new Date(entry.date).toDateString() === today)
            .reduce((total,entry) => total + entry.durationMinutes, 0);

        document.getElementById('time-today').textContent = 
            `${minutesToday} minutes`;

        const activeGoals = goals.filter(goal =>
            new Date(goal.startDate) <= new Date &&
            new Date(goal.endDate) >= new Date()
        );

        document.getElementById('active-goals').textContent =
            activeGoals.length;

        // display tasks
        const taskList = document.getElementById('task-list');
            taskList.replaceChildren();

        tasks.forEach(task => {
            const item = document.createElement('p');
            item.textContent = 
                `${task.title} - ${task.completed ? 'Completed' : 'Pending'}`;
            taskList.appendChild(item);
        });

        // display time entries
        const timeList = document.getElementById('time-entry-list');
        timeList.replaceChildren();

        timeEntries.forEach(entry => {
            const task = tasks.find(t => t._id === entry.task);
            const item = document.createElement('p');

            item.textContent = `${task ? task.title : 'Unknown task'} - ${entry.durationMinutes} minutes`;

            timeList.appendChild(item);
        });

        // display goals
        const goalList = document.getElementById('goal-list');
        goalList.replaceChildren();

        goals.forEach(goal => {
            const item = document.createElement('p');
            item.textContent = `${goal.title} - ${goal.targetMinutes} minutes (${goal.period})`;
            goalList.appendChild(item);
        })

    } catch (error) {
        console.error('Dashboard error:', error);
    }
}

//load dashboard when the page opens
loadDashboard();